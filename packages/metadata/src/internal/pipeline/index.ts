/**
 * Pipeline orchestration exports.
 */

export { runSourcePipeline } from './run-source-pipeline.js';
export { aggregateEntities } from './aggregate.js';
export { buildIndex, type IndexEntry } from './build-index.js';
export { validateEntities, validateManifestData } from './validate.js';
export { enrichEntitiesWithConfig, type EnrichedEntity } from './enrich-config.js';
export { linkEntities } from './link-entities.js';
