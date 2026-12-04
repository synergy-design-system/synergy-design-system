// eslint-disable-next-line import/no-extraneous-dependencies
import { z } from 'zod';

/**
 * Config artifact types
 */
export type ArtifactType = 'storybook';

/**
 * Storybook artifact schema - flexible record of any values
 */
export const StorybookArtifactSchema = z.record(z.string(), z.any());
export type StorybookArtifact = z.infer<typeof StorybookArtifactSchema>;

/**
 * Component override schema
 */
export const ComponentOverrideSchema = z.object({
  customSections: z.record(
    z.string(),
    z.object({
      content: z.string(),
      title: z.string(),
    }),
  ).optional(),
  figmaComponentId: z.string().optional(),
  figmaDocsId: z.string().optional(),
  storySourcePath: z.string().optional(),
  storyTags: z.array(z.string()).optional(),
}).strict();

export type ComponentOverride = z.infer<typeof ComponentOverrideSchema>;

/**
 * Usage guideline schema — structured guidance with id, name, and content
 */
export const UsageGuidelineSchema = z
  .object({
    content: z.array(z.string()),
    id: z.string(),
    name: z.string(),
  })
  .strict();

export type UsageGuideline = z.infer<typeof UsageGuidelineSchema>;

export const RelatedReferenceSchema = z.union([
  z.string().min(1),
  z.object({
    exampleId: z.string().min(1).optional(),
    id: z.string().min(1),
  }).strict(),
]);

export const RelatedEntitiesSchema = z.object({
  components: z.array(RelatedReferenceSchema).optional(),
  styles: z.array(RelatedReferenceSchema).optional(),
  templates: z.array(RelatedReferenceSchema).optional(),
}).strict();

export type RelatedReference = z.infer<typeof RelatedReferenceSchema>;

/**
 * Component rules schema — authored design guidance per component.
 */
export const ComponentRulesSchema = z
  .object({
    accessibility: z.array(z.string()).optional(),
    component: z.string(),
    knownIssues: z
      .array(
        z.object({
          browser: z.string(),
          description: z.string(),
        }),
      )
      .optional(),
    related: RelatedEntitiesSchema.optional(),
    usageGuidelines: z.array(UsageGuidelineSchema).optional(),
    useCases: z.array(z.string()).optional(),
  })
  .strict();

export type ComponentRules = z.infer<typeof ComponentRulesSchema>;

export const TemplateRulesSchema = ComponentRulesSchema.omit({ component: true }).extend({
  examples: z.record(z.string().min(1), z.object({
    related: RelatedEntitiesSchema,
  }).strict()).optional(),
  template: z.string().min(1),
}).strict();

export type TemplateRules = z.infer<typeof TemplateRulesSchema>;

export const StyleRulesSchema = ComponentRulesSchema.omit({ component: true }).extend({
  style: z.string().min(1),
}).strict();

export type StyleRules = z.infer<typeof StyleRulesSchema>;
export type EntityRules = ComponentRules | TemplateRules | StyleRules;

/**
 * Clustering schema
 */
export const ClusterSchema = z
  .object({
    description: z.string().optional(),
    entities: z.array(z.string()),
    name: z.string(),
  })
  .strict();

export type Cluster = z.infer<typeof ClusterSchema>;

/**
 * Container for all config
 */
export interface ConfigContext {
  artifacts: {
    storybook?: StorybookArtifact;
  };
  clustering: Map<string, Cluster>;
  overrides: Map<string, ComponentOverride>;
  rules: Map<string, EntityRules>;
}

/**
 * Enriched override with story structure from artifact
 */
export interface EnrichedOverride extends ComponentOverride {
  stories?: Array<{
    name: string;
    title?: string;
    description?: string;
  }>;
}
