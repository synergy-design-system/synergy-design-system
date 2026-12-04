import type {
  MetadataEntity, MetadataLink, MetadataLinks, MetadataRelationRef,
} from '../../public/types.js';
import type { ExampleEntry } from './example-index.js';

export const isLinkRelation = (
  relation: MetadataRelationRef,
): relation is MetadataRelationRef & { type: MetadataLink['type'] } => relation.type === 'relates'
  || relation.type === 'uses'
  || relation.type === 'usedIn';

export const resolveEntityLinks = (
  entity: MetadataEntity<unknown>,
  entities: ReadonlyMap<string, MetadataEntity<unknown>>,
  examples: ReadonlyMap<string, ExampleEntry[]>,
  sourceExampleId?: string,
): MetadataLinks => {
  const links: MetadataLinks = { components: [], styles: [], templates: [] };
  const seen = new Set<string>();

  for (const relation of entity.relations) {
    if (!isLinkRelation(relation)
      || (sourceExampleId && relation.sourceExampleId && relation.sourceExampleId !== sourceExampleId)) continue;
    const target = entities.get(relation.id);
    if (!target || (target.kind !== 'component' && target.kind !== 'template' && target.kind !== 'style')) {
      throw new Error(`Unresolved related entity "${relation.id}" on "${entity.id}".`);
    }
    const example = relation.exampleId
      ? examples.get(target.id)?.find(entry => entry.id === relation.exampleId)
      : undefined;
    if (relation.exampleId && !example) {
      throw new Error(`Unknown example "${relation.exampleId}" on related entity "${target.id}". Regenerate Storybook metadata if stories changed.`);
    }
    const key = JSON.stringify([relation.type, target.id, relation.exampleId, relation.sourceExampleId]);
    if (seen.has(key)) continue;
    seen.add(key);

    const storybookId = example?.id
      ?? `${target.id === 'component:syn-chart' ? 'charts' : `${target.kind}s`}-${target.id.split(':')[1]}--docs`;
    const link: MetadataLink = {
      ...(relation.exampleId ? { exampleId: relation.exampleId } : {}),
      id: target.id,
      ...(relation.sourceExampleId ? { sourceExampleId: relation.sourceExampleId } : {}),
      title: example ? `${target.name}: ${example.title}` : target.name,
      type: relation.type,
      url: `https://synergy-design-system.github.io/?path=/${example ? 'story' : 'docs'}/${storybookId}`,
    };
    if (target.kind === 'component') links.components.push(link);
    else if (target.kind === 'style') links.styles.push(link);
    else links.templates.push(link);
  }

  const sortKey = (link: MetadataLink) => `${link.id}:${link.exampleId ?? ''}:${link.sourceExampleId ?? ''}:${link.type}`;
  links.components.sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  links.styles.sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  links.templates.sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  return links;
};
