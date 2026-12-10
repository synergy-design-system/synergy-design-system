import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { decodeEntityIdFromPath } from '../internal/core/entity-paths.js';
import {
  type Cluster,
  ClusterSchema,
  ComponentOverrideSchema,
  ComponentRulesSchema,
  type ConfigContext,
  type EnrichedOverride,
  type EntityRules,
  type StorybookArtifact,
  StorybookArtifactSchema,
  StyleRulesSchema,
  TemplateRulesSchema,
} from './types.js';

const parseJsonUnknown = (content: string): unknown => JSON.parse(content) as unknown;

/**
 * Load component, template and style rules from package config/rules.
 */
async function loadRules(configDir: string): Promise<Map<string, EntityRules>> {
  const rules = new Map<string, EntityRules>();
  const rulesDir = resolve(configDir, 'rules');
  let files: string[];
  try {
    files = await readdir(rulesDir);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return rules;
    throw error;
  }
  for (const file of files.toSorted()) {
    if (!file.endsWith('.js')) continue;
    const entityId = decodeEntityIdFromPath(file.replace('.js', ''));
    const fileUrl = pathToFileURL(join(rulesDir, file)).href;
    const mod = await import(fileUrl) as { default: unknown };
    let parsed: EntityRules;
    let declaredId: string;
    if (entityId.startsWith('component:')) {
      parsed = ComponentRulesSchema.parse(mod.default);
      declaredId = `component:${parsed.component}`;
    } else if (entityId.startsWith('template:')) {
      parsed = TemplateRulesSchema.parse(mod.default);
      declaredId = `template:${parsed.template}`;
    } else if (entityId.startsWith('style:')) {
      parsed = StyleRulesSchema.parse(mod.default);
      declaredId = `style:${parsed.style}`;
    } else {
      throw new Error(`Unsupported rules entity "${entityId}" in file "${file}".`);
    }
    if (declaredId !== entityId) {
      throw new Error(`Rules file "${file}" declares "${declaredId}" instead of "${entityId}".`);
    }
    rules.set(entityId, parsed);
  }
  return rules;
}

/**
 * Get rules for an entity.
 */
export function getRules(
  context: ConfigContext,
  entityId: string,
) {
  return context.rules.get(entityId) ?? null;
}

/**
 * Load configuration from metadata package config directory
 */
export async function loadConfig(configDir: string): Promise<ConfigContext> {
  const context: ConfigContext = {
    artifacts: {},
    clustering: new Map(),
    overrides: new Map(),
    rules: new Map(),
  };

  // Load rules
  context.rules = await loadRules(configDir);

  // Load artifacts
  const artifactsDir = resolve(configDir, '..', 'external-data');
  try {
    const storybookPath = join(artifactsDir, 'storybook', '_docs.json');
    const storybookContent = await readFile(storybookPath, 'utf-8');
    const storybookData = parseJsonUnknown(storybookContent);
    context.artifacts.storybook = StorybookArtifactSchema.parse(storybookData);
  } catch {
    // Storybook artifact is optional
  }

  // Load overrides
  const overridesDir = resolve(configDir, 'overrides');
  try {
    const overrideFiles = await readdir(overridesDir);
    for (const file of overrideFiles) {
      if (!file.endsWith('.json')) continue;
      const filePath = join(overridesDir, file);
      const content = await readFile(filePath, 'utf-8');
      const data = parseJsonUnknown(content);
      const parsed = ComponentOverrideSchema.parse(data);
      const entityId = decodeEntityIdFromPath(file.replace('.json', ''));
      context.overrides.set(entityId, parsed);
    }
  } catch {
    // Overrides directory is optional
  }

  // Load clustering
  const clusteringDir = resolve(configDir, 'clustering');
  try {
    const entries = await readdir(clusteringDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const categoryDir = join(clusteringDir, entry.name);
      const clusterFiles = await readdir(categoryDir);
      for (const file of clusterFiles) {
        if (!file.endsWith('.json')) continue;
        const filePath = join(categoryDir, file);
        const content = await readFile(filePath, 'utf-8');
        const data = parseJsonUnknown(content);
        const parsed = ClusterSchema.parse(data);
        const clusterId = `${entry.name}/${file.replace('.json', '')}`;
        context.clustering.set(clusterId, parsed);
      }
    }
  } catch {
    // Clustering directory is optional
  }

  return context;
}

/**
 * Get story structure from storybook artifact by path
 * Example: "components.accordion" -> stories from _docs.json
 */
function getStorybookStructure(
  artifact: StorybookArtifact,
  path: string,
): Record<string, unknown> | null {
  const parts = path.split('.');
  let current: unknown = artifact;
  for (const part of parts) {
    if (typeof current !== 'object' || current === null || !(part in current)) {
      return null;
    }
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === 'object' && current !== null ? (current as Record<string, unknown>) : null;
}

/**
 * Enrich override with story data from artifacts
 */
export function enrichOverride(
  override: Omit<EnrichedOverride, 'stories'>,
  context: ConfigContext,
): EnrichedOverride {
  const enriched: EnrichedOverride = { ...override };

  if (override.storySourcePath && context.artifacts.storybook) {
    const storyStructure = getStorybookStructure(context.artifacts.storybook, override.storySourcePath);
    if (storyStructure) {
      enriched.stories = [];
      for (const [key, value] of Object.entries(storyStructure)) {
        // Filter out metadata fields (title, description at component level)
        if (key === 'title' || key === 'description') continue;

        const storyData = value as Record<string, unknown>;
        enriched.stories.push({
          description: (storyData.description as string) || undefined,
          name: key,
          title: (storyData.title as string) || undefined,
        });
      }
    }
  }

  return enriched;
}

/**
 * Get override for an entity, optionally enriched
 */
export function getOverride(
  context: ConfigContext,
  entityId: string,
  enrich = true,
): EnrichedOverride | null {
  const override = context.overrides.get(entityId);
  if (!override) return null;
  return enrich ? enrichOverride(override, context) : override;
}

/**
 * Get all clustering groups that reference an entity
 */
export function getClustersForEntity(context: ConfigContext, entityId: string): Cluster[] {
  const clusters: Cluster[] = [];
  for (const cluster of context.clustering.values()) {
    if (cluster.entities.includes(entityId)) {
      clusters.push(cluster);
    }
  }
  return clusters;
}
