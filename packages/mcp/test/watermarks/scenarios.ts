/**
 * Defines the scenarios for watermark testing
 */
export type WatermarkBudget = {
  /**
   * The maximum absolute regression in token count allowed compared to the baseline.
   * If the current token count exceeds the baseline by more than this amount, the test should be considered a failure.
   */
  maxRegressionAbs: number;

  /**
   * The maximum percentage regression in token count allowed compared to the baseline.
   * This is calculated as (currentTokens - baselineTokens) / baselineTokens * 100.
   * If the current token count exceeds the baseline by more than this percentage, the test should be considered a failure.
   */
  maxRegressionPct: number;

  /**
   * The maximum total token count allowed for the scenario.
   * If the current token count exceeds this amount, the test should be considered a failure regardless of the baseline.
   */
  maxTokens: number;
};

/**
 * Defines a single scenario for watermark testing, including the arguments to be passed to the tool and the budget constraints for token counts.
 */
export type WatermarkScenario = {
  /**
   * The arguments to be passed to the tool when executing this scenario.
   * This is a generic record that can contain any key-value pairs relevant to the specific tool being tested.
   */
  args: Record<string, unknown>;

  /**
   * The budget constraints for this scenario, defining the acceptable limits for token counts and regressions compared to a baseline.
   */
  budget: WatermarkBudget;

  /**
   * A unique identifier for this scenario, used for reporting and comparison against baseline results.
   * It should be descriptive enough to indicate the purpose of the scenario and the tool being tested.
   */
  id: string;

  /**
   * Determines which MCP API should be used for this scenario.
   */
  kind: 'tool' | 'prompt' | 'tools-list' | 'resources-list';

  /**
   * The name of the tool to be tested in this scenario.
   * This should correspond to a valid tool name that the MCP server recognizes and can execute with the provided arguments.
   */
  toolName?: string;
  promptName?: string;
};

export const WATERMARK_SCENARIOS: WatermarkScenario[] = [
  {
    args: {},
    budget: {
      // Three example discovery tools and their conditional input schema add catalog metadata.
      maxRegressionAbs: 600,
      maxRegressionPct: 16,
      maxTokens: 6000,
    },
    id: 'catalog:tools-list',
    kind: 'tools-list',
  },
  {
    args: {
      component: 'syn-chart',
      exampleId: 'charts-syn-chart--default',
      layer: 'examples',
    },
    budget: {
      maxRegressionAbs: 100,
      maxRegressionPct: 20,
      maxTokens: 1200,
    },
    id: 'component-info:example:syn-chart-default',
    kind: 'tool',
    toolName: 'component-info',
  },
  {
    args: {},
    budget: {
      maxRegressionAbs: 60,
      maxRegressionPct: 15,
      maxTokens: 600,
    },
    id: 'catalog:resources-list',
    kind: 'resources-list',
  },
  {
    args: {
      includePhases: ['experimental'],
    },
    budget: {
      maxRegressionAbs: 300,
      maxRegressionPct: 20,
      maxTokens: 2500,
    },
    id: 'intent-categories-list:experimental',
    kind: 'tool',
    toolName: 'intent-categories-list',
  },
  {
    args: {
      component: 'syn-button',
      framework: 'react-web-components',
      includePhases: ['experimental'],
    },
    budget: {
      maxRegressionAbs: 700,
      maxRegressionPct: 20,
      maxTokens: 8500,
    },
    id: 'intent-component-guide:syn-button',
    kind: 'tool',
    toolName: 'intent-component-guide',
  },
  {
    args: {
      component: 'syn-button',
      framework: 'react-web-components',
      includePhases: ['experimental'],
      intent: 'action.submit',
      markup: '<syn-button disabled type="submit" variant="filled">Send</syn-button>',
    },
    budget: {
      maxRegressionAbs: 500,
      maxRegressionPct: 20,
      maxTokens: 5000,
    },
    id: 'intent-component-validate:action.submit',
    kind: 'tool',
    toolName: 'intent-component-validate',
  },
  {
    args: {
      framework: 'react-web-components',
      includePhases: ['experimental'],
      taskId: 'action.submit',
    },
    budget: {
      maxRegressionAbs: 600,
      maxRegressionPct: 20,
      maxTokens: 6000,
    },
    id: 'intent-task-recommendations:action.submit',
    kind: 'tool',
    toolName: 'intent-task-recommendations',
  },
  {
    args: {
      framework: 'react-web-components',
      includePhases: ['experimental'],
      intentId: 'navigation.link-list.grouped',
    },
    budget: {
      maxRegressionAbs: 500,
      maxRegressionPct: 20,
      maxTokens: 5000,
    },
    id: 'intent-options:navigation.link-list.grouped',
    kind: 'tool',
    toolName: 'intent-options',
  },
  {
    args: {
      component: 'syn-button',
      framework: 'vanilla',
      layer: 'interface',
    },
    budget: {
      maxRegressionAbs: 400,
      maxRegressionPct: 20,
      maxTokens: 3200,
    },
    id: 'component-info:interface:syn-button',
    kind: 'tool',
    toolName: 'component-info',
  },
  {
    args: {
      component: 'syn-button',
      framework: 'vanilla',
      layer: 'examples',
    },
    budget: {
      maxRegressionAbs: 500,
      maxRegressionPct: 20,
      maxTokens: 4200,
    },
    id: 'component-info:examples:syn-button',
    kind: 'tool',
    toolName: 'component-info',
  },
  {
    args: {
      component: 'syn-button',
      framework: 'vanilla',
      layer: 'full',
    },
    budget: {
      maxRegressionAbs: 800,
      maxRegressionPct: 25,
      maxTokens: 10000,
    },
    id: 'component-info:full:syn-button',
    kind: 'tool',
    toolName: 'component-info',
  },
  {
    args: {
      component: 'syn-divider',
      framework: 'vanilla',
      layer: 'interface',
    },
    budget: {
      maxRegressionAbs: 250,
      maxRegressionPct: 20,
      maxTokens: 1800,
    },
    id: 'component-info:interface:syn-divider',
    kind: 'tool',
    toolName: 'component-info',
  },
  {
    args: {
      component: 'syn-input',
      framework: 'vanilla',
      layer: 'interface',
    },
    budget: {
      maxRegressionAbs: 450,
      maxRegressionPct: 20,
      maxTokens: 5200,
    },
    id: 'component-info:interface:syn-input',
    kind: 'tool',
    toolName: 'component-info',
  },
  {
    args: {
      component: 'syn-combobox',
      framework: 'vanilla',
      layer: 'interface',
    },
    budget: {
      maxRegressionAbs: 600,
      maxRegressionPct: 20,
      maxTokens: 7000,
    },
    id: 'component-info:interface:syn-combobox',
    kind: 'tool',
    toolName: 'component-info',
  },
  {
    args: {
      style: 'syn-body',
    },
    budget: {
      maxRegressionAbs: 250,
      maxRegressionPct: 20,
      maxTokens: 2200,
    },
    id: 'styles-info:syn-body',
    kind: 'tool',
    toolName: 'styles-info',
  },
  {
    args: {
      template: 'Appshell',
    },
    budget: {
      // AppShell includes usage rules and per-example component and style references.
      maxRegressionAbs: 800,
      maxRegressionPct: 20,
      maxTokens: 18000,
    },
    id: 'template-info:appshell',
    kind: 'tool',
    toolName: 'template-info',
  },
  {
    args: {
      filename: 'index.md',
      synergyPackage: 'components',
    },
    budget: {
      maxRegressionAbs: 350,
      maxRegressionPct: 20,
      maxTokens: 3000,
    },
    id: 'migration-info:components:index.md',
    kind: 'tool',
    toolName: 'migration-info',
  },
  {
    args: {
      filter: 'home',
      iconset: 'current',
      limit: 20,
    },
    budget: {
      maxRegressionAbs: 180,
      maxRegressionPct: 20,
      maxTokens: 1700,
    },
    id: 'asset-info:current:home',
    kind: 'tool',
    toolName: 'asset-info',
  },
  {
    args: {
      theme: 'sick2025-light',
      type: 'css',
    },
    budget: {
      maxRegressionAbs: 700,
      maxRegressionPct: 20,
      maxTokens: 12000,
    },
    id: 'token-info:css:sick2025-light',
    kind: 'tool',
    toolName: 'token-info',
  },
  {
    args: {
      component: 'syn-accordion',
    },
    budget: {
      maxRegressionAbs: 350,
      maxRegressionPct: 20,
      maxTokens: 2600,
    },
    id: 'prompt:explain-component-rules:syn-accordion',
    kind: 'prompt',
    promptName: 'explain-component-rules',
    toolName: 'prompt:explain-component-rules',
  },
];
