import {
  findComponentsForTask,
  getComponentGuide,
  getIntentCategory,
  getIntentOptions,
  getTargetCapabilities,
  listIntentCapabilities,
  listIntentCategories,
  listIntents,
  renderIntent,
  resolveIntent,
  validateComponent,
} from './domains/intent-policy.js';

export { clearMetadataStoreCache, createMetadataStore, getMetadataInfo } from './store.js';
export { generateSkillBundle } from './skills/index.js';
export { getSynergyLogo } from './branding.js';
export { createIconRecommendationLookup } from './icon-recommendations.js';
export type { SkillBundleOptions, SkillName } from './skills/index.js';
export { getAssetMetadata, listAssets, searchIcons } from './domains/assets.js';
export { getIntentPolicyDocument, getIntentPolicyDocuments } from './domains/intent-policy-document.js';
export { listComponentClusters, listComponentsByCluster } from './domains/clusters.js';
export {
  getComponentMetadata,
  getDataForComponent,
  getRulesForComponent,
  listComponents,
} from './domains/components.js';
export { getFontMetadata, listFonts } from './domains/fonts.js';
export { getExample, listExamples } from './domains/examples.js';
export { readLinksForEntity } from './links.js';
export type {
  ComponentRules, RelatedReference, StyleRules, TemplateRules,
} from '../config/types.js';
export { getMigrations } from './domains/migrations.js';
export { getDataForSetup } from './domains/setup.js';
export { getDataForStyle, getStyleMetadata, listStyles } from './domains/styles.js';
export { getTemplateMetadata, getDataForTemplate, listTemplates } from './domains/templates.js';
export { getDataForTokens, getTokens } from './domains/tokens.js';
export { collectLayerReferences, readLayerFilesForEntity } from './utils.js';

export type { AssetQueryOptions, IconSearchOptions } from './domains/assets.js';
export type {
  ClusterComponentQueryOptions,
  ClusterQueryOptions,
} from './domains/clusters.js';
export type {
  ComponentDataLayer,
  ComponentDataPayload,
  ComponentDataQueryOptions,
  ComponentFramework,
  ComponentFrameworkDetails,
  ComponentLayerContent,
  ComponentQueryOptions,
  ComponentRulesPayload,
  ComponentTextLayerContent,
} from './domains/components.js';
export type { FontQueryOptions } from './domains/fonts.js';
export type { ExampleContent, ExampleEntry, ExampleKind } from './domains/examples.js';
export type {
  IntentPolicyDocument,
  IntentPolicyDocumentOptions,
  IntentPolicyIntent,
  IntentPolicyPreview,
  IntentPolicyVariant,
} from './domains/intent-policy-document.js';
export type {
  ComponentGuideQuery,
  ComponentGuideResult,
  FindComponentsForTaskQuery,
  FindComponentsForTaskResult,
  IntentOptionsQuery,
  IntentOptionsResult,
  IntentCategoryQueryOptions,
  IntentListQueryOptions,
  IntentPhaseQueryOptions,
  IntentRenderQuery,
  IntentResolutionQuery,
  ValidateComponentQuery,
  ValidateComponentResult,
} from './domains/intent-policy.js';
export type { MigrationQueryOptions } from './domains/migrations.js';
export type {
  SetupDataPayload,
  SetupDataQueryOptions,
  SetupEntry,
  SetupPackage,
  SetupTextLayerContent,
} from './domains/setup.js';
export type {
  StyleDataLayer,
  StyleDataPayload,
  StyleDataQueryOptions,
  StyleQueryOptions,
  StyleTextLayerContent,
} from './domains/styles.js';
export type {
  TemplateDataLayer,
  TemplateDataPayload,
  TemplateDataQueryOptions,
  TemplateQueryOptions,
  TemplateTextLayerContent,
} from './domains/templates.js';
export type {
  TokenDataContent,
  TokenDataPayload,
  TokenDataQueryOptions,
  TokenFormat,
  TokenQueryOptions,
  TokenTheme,
} from './domains/tokens.js';

export type {
  AssetCustom,
  AssetEntity,
  AssetIconData,
  AssetIconSetCustom,
  AssetIconSetEntity,
  AssetLogoCustom,
  AssetLogoEntity,
  AssetSystemIconCustom,
  AssetSystemIconEntity,
  ComponentAngularCustom,
  ComponentCluster,
  ComponentCustom,
  ComponentEntity,
  ComponentInterfaceAttribute,
  ComponentInterfaceEvent,
  ComponentInterfaceMethod,
  ComponentInterfaceProperty,
  ComponentInterfaceSnapshot,
  ComponentNamedDescription,
  ComponentReactJsxCustom,
  ComponentReactWrapperCustom,
  ComponentVueCustom,
  FontCustom,
  FontEntity,
  FrameworkProfile,
  IconFilterMode,
  IconRecommendation,
  IconSearchQuery,
  IconSearchResult,
  LayerName,
  MetadataEntity,
  MetadataIndex,
  MetadataIndexEntry,
  MetadataLayerRef,
  MetadataLink,
  MetadataLinks,
  MetadataQuery,
  MetadataRelationRef,
  MetadataStore,
  MetadataStoreOptions,
  MigrationCustom,
  MigrationEntity,
  IntentCapability,
  IntentCategory,
  IntentContentRule,
  IntentContentSource,
  IntentDefinition,
  IntentPhase,
  IntentPreset,
  IntentPresetValue,
  IntentPropRule,
  IntentRequiredPropRule,
  IntentResolutionResult,
  IntentTargetKind,
  IntentTargetRef,
  IntentStructureNode,
  IntentUsagePattern,
  SetupCustom,
  SetupEntity,
  PublicError,
  PublicErrorCode,
  PublicRequestOptions,
  PublicResponse,
  PublicResponseMeta,
  StyleCustom,
  StyleEntity,
  TemplateCustom,
  TokenCustom,
  TokenEntity,
  Verbosity,
} from './types.js';

export {
  findComponentsForTask,
  getComponentGuide,
  getIntentCategory,
  getIntentOptions,
  getTargetCapabilities,
  listIntentCapabilities,
  listIntentCategories,
  listIntents,
  renderIntent,
  resolveIntent,
  validateComponent,
};
