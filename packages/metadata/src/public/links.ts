import type { ExampleEntry } from '../internal/core/example-index.js';
import { isLinkRelation, resolveEntityLinks } from '../internal/core/links.js';
import type {
  MetadataEntity, MetadataLinks, MetadataStore,
} from './types.js';
import { getAggregateExampleRef, readExampleIndex } from './utils.js';

/** Read compact related references, optionally scoped to one source example. */
export const readLinksForEntity = async (
  store: MetadataStore,
  entity: MetadataEntity<unknown>,
  exampleId?: string,
): Promise<MetadataLinks> => {
  const relations = entity.relations.filter(isLinkRelation);
  const targets = await Promise.all([...new Set(relations.map(relation => relation.id))]
    .map(id => store.getEntity(id)));
  const entities = new Map(targets
    .filter((target): target is MetadataEntity => target !== null)
    .map(target => [target.id, target]));
  const examples = new Map<string, ExampleEntry[]>();
  await Promise.all(targets.map(async (target) => {
    if (!target || !relations.some(relation => relation.id === target.id && relation.exampleId)) return;
    const aggregate = getAggregateExampleRef(target);
    if (aggregate) {
      const index = await readExampleIndex(store, aggregate);
      if (index) examples.set(target.id, index);
    }
  }));
  if (exampleId !== undefined) {
    const aggregate = getAggregateExampleRef(entity);
    const index = aggregate ? await readExampleIndex(store, aggregate) : undefined;
    if (!index?.some(example => example.id === exampleId)) {
      throw new Error(`Unknown source example "${exampleId}" on "${entity.id}".`);
    }
  }
  return resolveEntityLinks(entity, entities, examples, exampleId);
};
