import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import type { RelatedReference } from '../../config/types.js';
import type { MetadataLinks } from '../../public/types.js';
import { discoverExampleReferences } from '../collectors/storybook/references.js';
import type { Context } from '../core/context.js';
import { type ExampleEntry, parseExampleIndex } from '../core/example-index.js';
import { resolveEntityLinks } from '../core/links.js';
import type { CoreEntity, RelationRef } from '../schemas/core-entity.js';

const normalize = (value: string): string => value.trim().toLowerCase().replace(/\s+/g, '-');
const relationKey = (relation: RelationRef): string => JSON.stringify([
  relation.type, relation.id, relation.exampleId, relation.sourceExampleId,
]);

/** Resolve available authored relationships, optionally requiring all Storybook references. */
export const linkEntities = async (
  entities: CoreEntity[],
  outputDir: string,
  ctx: Context,
  options: { strictStorybook?: boolean } = {},
): Promise<{ entities: CoreEntity[]; links: Map<string, MetadataLinks> }> => {
  const strictStorybook = options.strictStorybook ?? true;
  const omitted = new Set<string>();
  const byId = new Map(entities.map(entity => [entity.id, entity]));
  const examples = new Map<string, ExampleEntry[]>();
  const relations = new Map(entities.map(entity => [
    entity.id,
    new Map(entity.relations.map(relation => [relationKey(relation), relation])),
  ]));

  await Promise.all(entities
    .filter(entity => entity.kind === 'component' || entity.kind === 'template' || entity.kind === 'style')
    .map(async (entity) => {
      const refs = await discoverExampleReferences(outputDir, entity.kind, entity.id);
      const index = refs.find(ref => ref.path.endsWith('/index.json'));
      if (index) {
        examples.set(entity.id, parseExampleIndex(
          await readFile(join(outputDir, index.path), 'utf8'),
          dirname(index.path).replaceAll('\\', '/'),
        ));
      }
    }));

  const unavailableStorybookReference = (message: string): false => {
    if (strictStorybook) throw new Error(message);
    omitted.add(message);
    return false;
  };

  const validateExample = (entityId: string, exampleId: string): boolean => {
    if (examples.get(entityId)?.some(example => example.id === exampleId)) return true;
    return unavailableStorybookReference(`Unknown example "${exampleId}" on "${entityId}". Regenerate Storybook metadata if stories changed.`);
  };

  const findTarget = (kind: 'component' | 'template' | 'style', reference: RelatedReference) => {
    const nameOrId = typeof reference === 'string' ? reference : reference.id;
    return entities.find(entity => entity.kind === kind && [
      entity.id, entity.name, entity.id.slice(kind.length + 1),
    ].some(candidate => normalize(candidate) === normalize(nameOrId)));
  };

  const recordRelation = (sourceId: string, relation: RelationRef) => {
    const sourceRelations = relations.get(sourceId)!;
    // Keep verified use rather than a generic recommendation for identical endpoints.
    if (relation.type === 'uses' || relation.type === 'usedIn') {
      sourceRelations.delete(relationKey({ ...relation, type: 'relates' }));
    } else if (relation.type === 'relates' && (['uses', 'usedIn'] as const)
      .some(type => sourceRelations.has(relationKey({ ...relation, type })))) {
      return;
    }
    sourceRelations.set(relationKey(relation), relation);
  };

  const addReference = (
    source: CoreEntity,
    kind: 'component' | 'template' | 'style',
    reference: RelatedReference,
    sourceExampleId?: string,
  ) => {
    const nameOrId = typeof reference === 'string' ? reference : reference.id;
    const exampleId = typeof reference === 'string' ? undefined : reference.exampleId;
    const target = findTarget(kind, reference);
    if (!target) {
      const message = `Unknown related ${kind} "${nameOrId}" in rules for "${source.id}".`;
      if (kind !== 'template') throw new Error(message);
      unavailableStorybookReference(message);
      return;
    }
    if (exampleId && !validateExample(target.id, exampleId)) return;
    let type: RelationRef['type'] = 'relates';
    let reverseType: RelationRef['type'] = 'relates';
    if (source.kind === 'template' && (kind === 'component' || kind === 'style')) {
      type = 'uses';
      reverseType = 'usedIn';
    } else if ((source.kind === 'component' || source.kind === 'style') && kind === 'template') {
      type = 'usedIn';
      reverseType = 'uses';
    }
    const relation: RelationRef = {
      ...(exampleId ? { exampleId } : {}),
      id: target.id,
      ...(sourceExampleId ? { sourceExampleId } : {}),
      type,
    };
    const reverse: RelationRef = {
      ...(sourceExampleId ? { exampleId: sourceExampleId } : {}),
      id: source.id,
      ...(exampleId ? { sourceExampleId: exampleId } : {}),
      type: reverseType,
    };
    recordRelation(source.id, relation);
    recordRelation(target.id, reverse);
  };

  for (const [id, rules] of ctx.config?.rules ?? []) {
    const relatedGroups = [
      rules.related,
      ...('template' in rules ? Object.values(rules.examples ?? {}).map(example => example.related) : []),
    ];
    for (const related of relatedGroups) {
      for (const kind of ['component', 'style'] as const) {
        for (const reference of related?.[kind === 'component' ? 'components' : 'styles'] ?? []) {
          if (!findTarget(kind, reference)) {
            const nameOrId = typeof reference === 'string' ? reference : reference.id;
            throw new Error(`Unknown related ${kind} "${nameOrId}" in rules for "${id}".`);
          }
        }
      }
    }
    const entity = byId.get(id);
    if (!entity) {
      const message = `Rules reference missing entity "${id}".`;
      if (!('template' in rules)) throw new Error(message);
      unavailableStorybookReference(message);
      continue;
    }
    for (const reference of rules.related?.components ?? []) addReference(entity, 'component', reference);
    for (const reference of rules.related?.styles ?? []) addReference(entity, 'style', reference);
    for (const reference of rules.related?.templates ?? []) addReference(entity, 'template', reference);
    if ('template' in rules) {
      for (const [exampleId, exampleRules] of Object.entries(rules.examples ?? {})) {
        if (!validateExample(entity.id, exampleId)) continue;
        for (const reference of exampleRules.related.components ?? []) addReference(entity, 'component', reference, exampleId);
        for (const reference of exampleRules.related.styles ?? []) addReference(entity, 'style', reference, exampleId);
        for (const reference of exampleRules.related.templates ?? []) addReference(entity, 'template', reference, exampleId);
      }
    }
  }

  const linked = entities.map(entity => ({
    ...entity,
    relations: [...relations.get(entity.id)!.values()]
      .sort((a, b) => relationKey(a).localeCompare(relationKey(b))),
  }));
  const links = new Map(linked
    .filter(entity => entity.kind === 'component' || entity.kind === 'template' || entity.kind === 'style')
    .map(entity => [entity.id, resolveEntityLinks(entity, byId, examples)]));
  if (omitted.size > 0) {
    ctx.logger?.warn(
      'Omitted unavailable Storybook relationships. Run `pnpm --filter @synergy-design-system/metadata run build:all` to regenerate and strictly validate them.',
      { issues: [...omitted].sort() },
    );
  }
  return { entities: linked, links };
};
