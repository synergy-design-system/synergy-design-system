import React, { useEffect, useState } from 'react';
import { Markdown } from '@storybook/addon-docs/blocks';
import type { EntityRules } from '../../../metadata/src/config/types.js';
import type {
  ComponentCustom, MetadataEntity, MetadataLink, MetadataLinks,
} from '../../../metadata/src/public/types.js';
import { type ExampleEntry, parseExampleIndex } from '../../../metadata/src/internal/core/example-index.js';
import { isLinkRelation, resolveEntityLinks } from '../../../metadata/src/internal/core/links.js';
import {
  type Component as ComponentHelperType,
  generateStoryDescription,
} from './component.js';
import '../../../components/src/components/alert/alert.js';
import '../../../components/src/components/badge/badge.js';
import '../../../components/src/components/card/card.js';
import '../../../components/src/components/divider/divider.js';
import '../../../components/src/components/icon-button/icon-button.js';
import '../../../components/src/components/spinner/spinner.js';
import '../../../components/src/components/tooltip/tooltip.js';

type CoreMetadata = MetadataEntity<Pick<ComponentCustom, 'override'>>;

function indexModules<T>(modules: Record<string, () => Promise<T>>) {
  return new Map(Object.entries(modules).map(([fullPath, loader]): [string, () => Promise<T>] => {
    const segments = fullPath.split('/');
    const fileName = segments.pop();
    const itemKey = fileName === 'index.json' ? segments.pop() : fileName?.replace(/\.(js|json)$/, '');
    if (!itemKey) throw new Error(`Invalid metadata module path "${fullPath}".`);
    return [itemKey, loader];
  }));
}

const ruleModulesByItem = indexModules(import.meta.glob<EntityRules>(
  '../../../metadata/config/rules/*.js',
  { import: 'default' },
));
const coreModulesByItem = indexModules(import.meta.glob<CoreMetadata>(
  '../../../metadata/data/core/{component,style,template}/*.json',
  { import: 'default' },
));
const exampleModules = import.meta.glob<string>(
  '../../../metadata/data/layers/examples/{component,style,template}/*/index.json',
  { import: 'default', query: '?raw' },
);
const exampleModulesByItem = indexModules(Object.fromEntries(
  Object.entries(exampleModules).map(([fullPath, loader]) => [
    fullPath,
    async () => parseExampleIndex(
      await loader(),
      fullPath.replace('../../../metadata/data/', '').replace('/index.json', ''),
    ),
  ]),
));

type RulesState = {
  content: EntityRules | null;
  coreMetadata: CoreMetadata | null;
  entities: Map<string, CoreMetadata>;
  error?: string;
  examples: Map<string, ExampleEntry[]>;
  links: MetadataLinks;
  status: 'loading' | 'loaded' | 'error';
};

type RulesHelperProps = {
  children?: React.ReactNode;
  description?: string;
  forItem: string;
  title?: string;
};

const emptyState: RulesState = {
  content: null,
  coreMetadata: null,
  entities: new Map(),
  examples: new Map(),
  links: { components: [], styles: [], templates: [] },
  status: 'loading',
};

const loadOverview = async (forItem: string): Promise<RulesState> => {
  if (!/^(component|style|template):[a-z0-9][a-z0-9-]*$/.test(forItem)) {
    throw new Error(`Invalid overview entity ID "${forItem}".`);
  }
  const moduleId = forItem.replace(':', '__');
  const loadRule = ruleModulesByItem.get(moduleId);
  const loadCore = coreModulesByItem.get(moduleId);
  if (!loadRule && forItem.startsWith('component:')) {
    throw new Error(`No authored rules available for "${forItem}".`);
  }
  const [content, coreMetadata] = await Promise.all([
    loadRule ? loadRule() : null,
    loadCore ? loadCore() : null,
  ]);
  if (!coreMetadata) return { ...emptyState, content, status: 'loaded' };

  const relations = coreMetadata.relations.filter(isLinkRelation);
  const targetIds = [...new Set(relations.map(relation => relation.id))];
  const targets = await Promise.all(targetIds.map(async (id) => {
    const loader = coreModulesByItem.get(id.replace(':', '__'));
    if (!loader) throw new Error(`Unresolved related entity "${id}" on "${forItem}".`);
    return loader();
  }));
  const entities = new Map([coreMetadata, ...targets].map(entity => [entity.id, entity]));
  const exampleIds = new Set(relations.filter(relation => relation.exampleId).map(relation => relation.id));
  if (coreMetadata.kind === 'template') exampleIds.add(coreMetadata.id);
  const examples = new Map(await Promise.all([...exampleIds].map(async (id): Promise<[string, ExampleEntry[]]> => {
    const loader = exampleModulesByItem.get(id.replace(':', '__'));
    return [id, loader ? await loader() : []];
  })));
  return {
    content,
    coreMetadata,
    entities,
    examples,
    links: resolveEntityLinks(coreMetadata, entities, examples),
    status: 'loaded',
  };
};

const storybookPath = (id: string, overview = false): string => {
  const page = id === 'component:syn-chart'
    ? `charts${overview ? '' : '-syn-chart'}`
    : id.replace(':', 's-');
  return `/?path=/docs/${page}${overview ? '-overview' : ''}--docs`;
};

const exampleTitle = (example: ExampleEntry, examples: ExampleEntry[]): string => (
  examples.some(entry => entry.id !== example.id && entry.title === example.title)
    ? `${example.title} (${example.id})`
    : example.title
);

const LinksBlock: React.FC<{
  heading: string;
  headlineType?: 'h2' | 'h4';
  links: MetadataLink[];
}> = ({ heading, headlineType = 'h2', links }) => (
  links.length > 0 && (
    <section className="rules-helper-section">
      {headlineType === 'h2' ? (
        <Markdown>{`## ${heading}`}</Markdown>
      ) : (
        <h4 id={`${links[0].sourceExampleId}-${heading.toLowerCase().replace(/\s+/g, '-')}`}>{heading}</h4>
      )}
      <ul>
        {links.map(link => (
          <li key={`${link.id}:${link.exampleId ?? ''}:${link.sourceExampleId ?? ''}:${link.type}`}>
            <a
              className="syn-link"
              href={link.exampleId ? `/?path=/story/${link.exampleId}` : storybookPath(link.id, true)}
            >{link.title}</a>
          </li>
        ))}
      </ul>
    </section>
  )
);

type RulesBlockProps = {
  heading: string;
  headlineType?: 'h2' | 'h3';
  rules: string[];
};

/**
 * Helper css for the rules helper component. This is kept separate from the component itself for easier maintenance and to avoid issues with dynamic content rendering.
 */
const styles = `
.rules-helper {
  width: 100%;
  max-width: 100%; /* Needed for custom overrides in stories like syn-card -> footer */
}

.rules-helper-content {
  font: var(--syn-font-sans);
  font-size: var(--syn-font-size-medium);

  h2 {
    border: none;
    font: var(--syn-heading-2x-large);
    padding: 0;
  }

  h3 {
    border: none;
    font: var(--syn-heading-x-large);
    margin: 0 0 var(--syn-spacing-medium) 0;
    padding: 0;
  }

  h4 {
    border: none;
    font: var(--syn-heading-large);
    margin: 0 0 var(--syn-spacing-medium) 0;
    padding: 0;
  }

  ul {
    margin: 0 0 var(--syn-spacing-medium) !important;
  }

  li {
    margin-bottom: var(--syn-spacing-2x-small) !important;
  }
}

.rules-helper-header {
  align-items: center;
  display: flex;
  justify-content: space-between;

  h1 {
    margin: 0 !important;
  }

  nav {
    align-items: center;
    display: flex;
    gap: var(--syn-spacing-small);
    justify-content: center;
  }
}
`;

const RulesBlock: React.FC<RulesBlockProps> = ({
  heading,
  headlineType = 'h2',
  rules,
}) => (
  <section className="rules-helper-section">
    {headlineType === 'h2' ? (
      <Markdown>{`## ${heading}`}</Markdown>
    ) : (
      <Markdown>{`### ${heading}`}</Markdown>
    )}
    <Markdown>{`${rules.map(rule => `- ${rule}`).join('\n')}`}</Markdown>
    {headlineType === 'h2' && <syn-divider />}
  </section>
);

/**
 * Renders authored guidance and resolved metadata relationships for an entity.
 */
export const RulesHelper: React.FC<RulesHelperProps> = ({
  children, description: suppliedDescription, forItem, title,
// eslint-disable-next-line complexity
}) => {
  const [{
    content,
    coreMetadata,
    entities,
    error,
    examples,
    links,
    status,
  }, setRuleData] = useState<RulesState>(emptyState);

  useEffect(() => {
    let active = true;
    setRuleData(emptyState);
    loadOverview(forItem)
      .then((data) => {
        if (active) setRuleData(data);
      })
      .catch((cause: unknown) => {
        if (active) {
          setRuleData({
            ...emptyState,
            error: cause instanceof Error ? cause.message : String(cause),
            status: 'error',
          });
        }
      });
    return () => { active = false; };
  }, [forItem]);

  if (status === 'loading') {
    return (
      <syn-spinner style={{ fontSize: 'var(--syn-spacing-large)' }} />
    );
  }

  if (status === 'error') {
    return (
      <syn-alert variant="danger" open>Error loading overview for "{forItem}": {error}</syn-alert>
    );
  }

  const component = content && 'component' in content ? content.component : null;
  const description = suppliedDescription ?? (component
    ? generateStoryDescription(component.replace('syn-', '') as ComponentHelperType<'components'>, 'default')
    : undefined);
  const heading = title ?? component ?? coreMetadata?.name ?? forItem.split(':')[1];
  const figmaDocsId = coreMetadata?.custom?.override?.figmaDocsId;
  // Check if it is a full URL (starts with http or https), otherwise treat it as a node id
  const figmaDocsUrl = figmaDocsId && (figmaDocsId.startsWith('http') ? figmaDocsId : `https://www.figma.com/design/bZFqk9urD3NlghGUKrkKCR/Synergy-Digital-Design-System?node-id=${figmaDocsId}`);

  const usedInTemplates = [...entities.values()]
    .filter(entity => entity.kind === 'template')
    .map(entity => ({
      entity,
      links: links.templates.filter(link => link.id === entity.id && link.type === 'usedIn'),
    }))
    .filter(group => group.links.length > 0);
  const templateExamples = coreMetadata?.kind === 'template' ? examples.get(coreMetadata.id) ?? [] : [];

  // Final output
  return (
    <>
      <syn-card
        className="rules-helper sbdocs syn-sick2025-light"
        shadow
        sharp
      >
        <div className="rules-helper-header" slot="header">
          <Markdown>{`# ${heading}`}</Markdown>

          <nav>
            {component && coreMetadata?.status && (
              <syn-tooltip>
                <div slot="content">
                  <strong>Current development status.</strong>
                  <ul>
                    <li style={{ color: 'var(--syn-color-neutral-0)' }}><strong>Stable:</strong> fully released and ready for production use.</li>
                    <li style={{ color: 'var(--syn-color-neutral-0)' }}><strong>Deprecated:</strong> use with caution as this component will be removed in the future.</li>
                    <li style={{ color: 'var(--syn-color-neutral-0)' }}><strong>Experimental:</strong> use with caution as it is in early access and potentially gets changes in the future.</li>
                  </ul>
                </div>
                <syn-badge variant={coreMetadata.status === 'stable' ? 'success' : 'warning'}>
                  {coreMetadata.status}
                </syn-badge>
              </syn-tooltip>
            )}
            {component && coreMetadata?.since && (
              <syn-tooltip content={`Available since version ${coreMetadata.since}.`}>
                <syn-badge variant="neutral">
                  {coreMetadata.since}
                </syn-badge>
              </syn-tooltip>
            )}
            <syn-tooltip content="View Storybook documentation">
              <syn-icon-button
                href={storybookPath(forItem)}
                label="Storybook Documentation"
                size="large"
                src="/storybook-logo.svg"
              />
            </syn-tooltip>

            {figmaDocsUrl && (
              <syn-tooltip content="View Figma documentation">
                <syn-icon-button
                  href={figmaDocsUrl}
                  label="Figma"
                  size="large"
                  src="/figma-logo.svg"
                  target="_blank"
                />
              </syn-tooltip>
            )}
          </nav>
        </div>

        <div className="rules-helper-content">
          {description && (
            <>
              <Markdown>## Description</Markdown>
              <Markdown>{description}</Markdown>
              <syn-divider />
            </>
          )}

          {children && (
            <>
              <Markdown>## Demo</Markdown>
              {children}
              <syn-divider />
            </>
          )}

          {!coreMetadata && (
            <syn-alert variant="neutral" open>
              Related usage data is unavailable. Build the metadata package to populate these relationships.
            </syn-alert>
          )}

          <LinksBlock heading="Related components" links={links.components.filter(link => link.type === 'relates')} />
          <LinksBlock heading="Related styles" links={links.styles.filter(link => link.type === 'relates')} />
          <LinksBlock heading="Related templates" links={links.templates.filter(link => link.type === 'relates')} />
          <LinksBlock heading="Directly used components" links={links.components.filter(link => link.type === 'uses' && !link.sourceExampleId)} />
          <LinksBlock heading="Directly used styles" links={links.styles.filter(link => link.type === 'uses' && !link.sourceExampleId)} />

          {usedInTemplates.length > 0 && (
            <>
              <Markdown>## Used in templates</Markdown>
              {usedInTemplates.map(({ entity, links: templateLinks }) => (
                <section key={entity.id}>
                  <h3 id={`used-in-${entity.id.replace(':', '-')}`}>
                    <a className="syn-link" href={storybookPath(entity.id, true)}>{entity.name}</a>
                  </h3>
                  <ul>
                    {templateLinks.map((link) => {
                      const entries = examples.get(entity.id) ?? [];
                      const entry = entries.find(item => item.id === link.exampleId);
                      return (
                        <li key={`${link.exampleId ?? ''}:${link.sourceExampleId ?? ''}`}>
                          <a
                            className="syn-link"
                            href={link.exampleId ? `/?path=/story/${link.exampleId}` : storybookPath(entity.id)}
                          >{entry ? exampleTitle(entry, entries) : entity.name}</a>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
              <syn-divider />
            </>
          )}

          {coreMetadata && templateExamples.length > 0 && (
            <>
              <Markdown>## Template examples</Markdown>
              {templateExamples.map((example) => {
                const scoped = resolveEntityLinks(coreMetadata, entities, examples, example.id);
                const directlyUsed = (link: MetadataLink) => link.type === 'uses' && link.sourceExampleId === example.id;
                return (
                  <section key={example.id}>
                    <h3 id={example.id}>
                      <a className="syn-link" href={`/?path=/story/${example.id}`}>{exampleTitle(example, templateExamples)}</a>
                    </h3>
                    <LinksBlock heading="Directly used components" headlineType="h4" links={scoped.components.filter(directlyUsed)} />
                    <LinksBlock heading="Directly used styles" headlineType="h4" links={scoped.styles.filter(directlyUsed)} />
                  </section>
                );
              })}
              <syn-divider />
            </>
          )}

          {content?.useCases && content.useCases.length > 0 && (
            <RulesBlock
              heading="Common use cases"
              rules={content.useCases}
            />
          )}

          {content?.usageGuidelines && content.usageGuidelines.length > 0 && (
            <Markdown>## Usage guidelines</Markdown>
          )}

          {(content?.usageGuidelines ?? []).map(({
            content: rules,
            id,
            name,
          }) => (
            <RulesBlock
              key={id}
              heading={name}
              headlineType='h3'
              rules={rules}
            />
          ))}

          {content?.accessibility && content.accessibility.length > 0 && (
            <>
              <syn-divider />
              <RulesBlock
                heading="Accessibility"
                rules={content.accessibility}
              />
            </>
          )}
          {content?.knownIssues && content.knownIssues.length > 0 && (
            <RulesBlock
              heading="Known issues"
              rules={content.knownIssues.map(issue => `${issue.browser}: ${issue.description}`)}
            />
          )}
        </div>
      </syn-card>
      <style>{styles}</style>
    </>
  );
};
