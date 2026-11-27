import '../../../components/src/components/select/select.js';
import '../../../components/src/components/option/option.js';
import '../../../components/src/components/optgroup/optgroup.js';
import '../../../components/src/components/icon/icon.js';
import '../../../components/src/components/button/button.js';
import '../../../components/src/components/spinner/spinner.js';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { SynSelect } from '@synergy-design-system/components';
import { html } from 'lit';
import { userEvent } from 'storybook/test';
import {
  generateScreenshotStory,
  generateStoryDescription,
  storybookDefaults,
  storybookHelpers,
  storybookTemplate,
} from '../../src/helpers/component.js';
import { FormSubmitDecorator } from '../../src/decorators/index.js';
import { paddingDecorator } from '../../src/decorators/PaddingDecorator.js';
import { Chromatic_Modes_All } from '../../.storybook/modes.js';

const { args, argTypes } = storybookDefaults('syn-select');
const { overrideArgs } = storybookHelpers('syn-select');
const { generateTemplate } = storybookTemplate('syn-select');

const openSelect = (selector: string, withOptgroup: boolean = true) => html`
  <script>
    const promises = [
      customElements.whenDefined('syn-select'),
      ${withOptgroup} ? customElements.whenDefined('syn-optgroup') : Promise.resolve(),
      customElements.whenDefined('syn-option')
    ];

    Promise.all(promises).then(async () => {
      const elm = document.querySelector('${selector}');
      await elm?.show();
    });
  </script>
`;

const meta: Meta = {
  args,
  argTypes,
  component: 'syn-select',
  parameters: {
    chromatic: {
      modes: Chromatic_Modes_All,
    },
    docs: {
      description: {
        component: generateStoryDescription('select', 'default'),
      },
      story: {
        height: '250px',
      },
    },
  },
  tags: ['Form'],
  title: 'Components/syn-select',
};
export default meta;

type Story = StoryObj;

export const Default: Story = {
  parameters: {
    args: overrideArgs({
      name: 'default',
      type: 'slot',
      value: `
        <syn-option value="Option_1">Option 1</syn-option>
        <syn-option value="Option_2">Option 2</syn-option>
        <syn-option value="Option_3">Option 3</syn-option>
      `,
    }, args),
    controls: {
      disable: false,
    },
    docs: {
      description: {
        story: generateStoryDescription('select', 'default'),
      },
    },
  },
  render: renderArgs => generateTemplate({ args: renderArgs }),
};

export const Labels: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'labels'),
      },
    },
  },
  render: () => html`
    <syn-select label="Select one">
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>
  `,
};

export const HelpText: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'help-text'),
      },
    },
  },
  render: () => html`
    <syn-select label="Experience" help-text="Please tell us your skill level.">
      <syn-option value="1">Novice</syn-option>
      <syn-option value="2">Intermediate</syn-option>
      <syn-option value="3">Advanced</syn-option>
    </syn-select>
  `,
};

export const Placeholder: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'placeholder'),
      },
    },
  },
  render: () => html`
    <syn-select placeholder="Select one">
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>
  `,
};

export const Clearable: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'clearable'),
      },
    },
  },
  render: () => html`
    <syn-select clearable value="option-1">
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>
  `,
};

export const Focus: Story = {
  decorators: [paddingDecorator()],
  parameters: {
    chromatic: {
      disableSnapshot: false,
    },
    docs: {
      description: {
        story: generateStoryDescription('select', 'focus'),
      },
    },
  },
  play: ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const elm = canvasElement.querySelector<SynSelect>('syn-select');
    elm?.focus();
  },
  render: () => html`
    <syn-select label="Select one">
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>
  `,
};

export const Disabled: Story = {
  parameters: {
    chromatic: {
      disableSnapshot: false,
    },
    docs: {
      description: {
        story: generateStoryDescription('select', 'disabled'),
      },
    },
  },
  render: () => html`
    <syn-select placeholder="Disabled" disabled>
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>
  `,
};

export const Readonly: Story = {
  parameters: {
    chromatic: {
      disableSnapshot: false,
    },
    docs: {
      description: {
        story: generateStoryDescription('select', 'readonly'),
      },
    },
  },
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--syn-spacing-large);">
      <syn-select placeholder="Readonly" value="option-1" readonly>
        <syn-icon name="wallpaper" slot="prefix"></syn-icon>
        <syn-option value="option-1">Option 1</syn-option>
        <syn-option value="option-2">Option 2</syn-option>
        <syn-option value="option-3">Option 3</syn-option>
      </syn-select>
      <syn-select max-options-visible="2" multiple placeholder="Readonly" value="option-1 option-2 option-3" readonly>
        <syn-option value="option-1">Option 1</syn-option>
        <syn-option value="option-2">Option 2</syn-option>
        <syn-option value="option-3">Option 3</syn-option>
      </syn-select>
    </div>
  `,
};

export const Multiple: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'multiple'),
      },
    },
  },
  render: () => html`
    <syn-select label="Select a Few" value="Option_1 Option_2 Option_3" multiple clearable>
      <syn-option value="Option_1">Option 1</syn-option>
      <syn-option value="Option_2">Option 2</syn-option>
      <syn-option value="Option_3">Option 3</syn-option>
      <syn-option value="Option_4">Option 4</syn-option>
      <syn-option value="Option_5">Option 5</syn-option>
      <syn-option value="Option_6">Option 6</syn-option>
    </syn-select>
  `,
};

export const SettingInitialValues: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'initialvalue'),
      },
    },
  },
  render: () => html`
    <syn-select value="option-1 option-2 option-3 option-4" multiple clearable class="custom-tag">
      <syn-option value="option-1">Option</syn-option>
      <syn-option value="option-2">Option 1</syn-option>
      <syn-option value="option-3">Option 2</syn-option>
      <syn-option value="option-4">Option 3</syn-option>
    </syn-select>
    <script type="module">
      const select = document.querySelector('.custom-tag');

      select.getTag = (option, index) => {
        // Use the same icon used in the <syn-option>
        const optionElement = option.querySelector('syn-icon[slot="prefix"]');
        
        if (!optionElement) {
          return \`
          <syn-tag removable>
          \${option.getTextLabel()}
          </syn-tag>
          \`;
        }
        
        const { name } = optionElement;

        // You can return a string, a Lit Template, or an HTMLElement here
        return \`
          <syn-tag removable>
            <syn-icon name="\${name}"></syn-icon>
            \${option.getTextLabel()}
          </syn-tag>
        \`;
      };
    </script>
  `,
};

export const GroupingOptions: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'group'),
      },
    },
  },
  render: () => html`
    <syn-select placeholder="This is a value">
      <syn-optgroup label="Section 1">
        <syn-option value="1">Option</syn-option>
        <syn-option value="2">Option</syn-option>
      </syn-optgroup>
      <syn-optgroup label="Section 2">
        <syn-option value="3">Option</syn-option>
        <syn-option value="4">Option</syn-option>
      </syn-optgroup>
    </syn-select>
  `,
};

export const Sizes: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'size'),
      },
    },
  },
  render: () => html`
    <syn-select placeholder="Small" size="small">
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>

    <br />

    <syn-select placeholder="Medium" size="medium">
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>

    <br />

    <syn-select placeholder="Large" size="large">
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>
  `,
};

export const Invalid: Story = {
  decorators: [FormSubmitDecorator],
  parameters: {
    chromatic: {
      disableSnapshot: false,
    },
    docs: {
      description: {
        story: generateStoryDescription('select', 'invalid'),
      },
    },
  },
  play: async ({ canvasElement }) => {
    const form = canvasElement.querySelector('form')!;
    const select = form.querySelector('syn-select');
    const button = form.querySelector('syn-button');

    if (button && select) {
      // make sure to always fire both events:
      // 1. userEvent.click is needed for storybooks play function to register
      // 2. button.click is needed to really click the button
      // userEvent.click works on native elements only
      await userEvent.click(button);
      button.click();
      (document.activeElement as HTMLElement)?.blur();
    }
  },
  render: () => html`
    <syn-select label="Select one" required>
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>
  `,
};

export const PrefixSuffixIcons: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'prefix-suffix'),
      },
    },
  },
  render: () => html`
    <syn-select placeholder="Small" size="small" clearable>
      <syn-icon name="wallpaper" slot="prefix"></syn-icon>
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
      <syn-icon name="wallpaper" slot="suffix"></syn-icon>
    </syn-select>
    <br />
    <syn-select placeholder="Medium" size="medium" clearable>
      <syn-icon name="wallpaper" slot="prefix"></syn-icon>
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
      <syn-icon name="wallpaper" slot="suffix"></syn-icon>
    </syn-select>
    <br />
    <syn-select placeholder="Large" size="large" clearable>
      <syn-icon name="wallpaper" slot="prefix"></syn-icon>
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
      <syn-icon name="wallpaper" slot="suffix"></syn-icon>
    </syn-select>
  `,
};

export const CustomTags: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'gettag'),
      },
    },
  },
  render: () => html`
    <syn-select
      clearable
      id="custom-tags-story"
      multiple
      placeholder="Select one"
      value="phone email"
    >
      <syn-option value="email">
        <syn-icon slot="prefix" name="mail_outline"></syn-icon>
        Email
      </syn-option>
      <syn-option value="phone">
        <syn-icon slot="prefix" name="phone"></syn-icon>
        Phone
      </syn-option>
      <syn-option value="chat">
        <syn-icon slot="prefix" name="chat_bubble_outline"></syn-icon>
        Chat
      </syn-option>
    </syn-select>

    <script type="module">
      const select = document.querySelector('#custom-tags-story');

      select.getTag = (option, index) => {
        // Use the same icon used in the <syn-option>
        const optionElement = option.querySelector('syn-icon[slot="prefix"]');
        
        if (!optionElement) {
          return \`
          <syn-tag removable>
          \${option.getTextLabel()}
          </syn-tag>
          \`;
        }
        
        const { name } = optionElement;

        // You can return a string, a Lit Template, or an HTMLElement here
        return \`
          <syn-tag removable>
            <syn-icon name="\${name}"></syn-icon>
            \${option.getTextLabel()}
          </syn-tag>
        \`;
      };
    </script>
  `,
};

export const EndlessScrolling: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('select', 'endless-scrolling'),
      },
      story: {
        inline: false,
      },
    },
  },
  render: () => html`
    <syn-select label="Option" class="endless-scrolling-select">
      <syn-spinner slot="prefix" style="display: none;"></syn-spinner>
      <syn-option value="option-1">Option 1</syn-option>
      <syn-option value="option-2">Option 2</syn-option>
      <syn-option value="option-3">Option 3</syn-option>
    </syn-select>

    <script type="module">
      const selects = document.querySelectorAll('.endless-scrolling-select');
      selects.forEach((select) => {
        const loadingIndicator = select.querySelector('syn-spinner');
        let nextOption = 4;
        const maxOptions = 40;
        const pageSize = 10;

        // Replace the delay and generated data with your API request. Return each page as
        // { value, label } items, using whatever page or cursor parameter your API expects.
        const fetchNextPage = async (startIndex) => {
          await new Promise(resolve => setTimeout(resolve, 600));
          const endIndex = Math.min(startIndex + pageSize, maxOptions + 1);

          return Array.from({ length: endIndex - startIndex }, (_, offset) => {
            const index = startIndex + offset;
            return {
              label: 'Option ' + index,
              value: 'option-' + index,
            };
          });
        };

        // This handler runs for each syn-end-reached event. Adapt the end-of-data check and
        // request parameters to your API, then map its results to options and append the page.
        const loadNextPage = async () => {
          if (nextOption > maxOptions) {
            return;
          }

          loadingIndicator.style.display = 'inline-block';
          const options = await fetchNextPage(nextOption);
          const fragment = document.createDocumentFragment();

          options.forEach(({ value, label }) => {
            const option = document.createElement('syn-option');
            option.value = value;
            option.textContent = label;
            fragment.appendChild(option);
          });

          select.appendChild(fragment);
          nextOption += options.length;
          loadingIndicator.style.display = 'none';
        };

        // The select re-arms the sentinel after the new options are added.
        select.addEventListener('syn-end-reached', loadNextPage);
      });
    </script>
  `,
};

const ScreenshotStoryDefault: Story = {
  render: () => html`
    <syn-select
      clearable
      help-text="Help-Text"
      label="Label"
      placeholder="Placeholder"
    >
      <syn-icon name="wallpaper" slot="prefix"></syn-icon>
      <syn-option value="Option_1">Option 1</syn-option>
      <syn-option value="Option_2">Option 2</syn-option>
      <syn-option value="Option_3">Option 3</syn-option>
      <syn-icon name="wallpaper" slot="suffix"></syn-icon>
    </syn-select>
  `,
};

const ScreenshotStoryMultiple: Story = {
  render: () => html`
    <syn-select
      class="custom-tag"
      clearable
      help-text="Help-Text"
      label="Label"
      multiple
      placeholder="Placeholder"
      value="Option_1 Option_2 Option_3 Option_7"
    >
      <syn-option value="Option_1">
        <syn-icon slot="prefix" name="wallpaper"></syn-icon>
        Option 1
      </syn-option>
      <syn-option value="Option_2">Option 2</syn-option>
      <syn-option value="Option_3">Option 3</syn-option>
      <syn-option value="Option_4">Option 4</syn-option>
      <syn-option value="Option_5">Option 5</syn-option>
      <syn-option value="Option_6">Option 6</syn-option>
      
      <syn-optgroup label="Section 1">
        <syn-option value="Option_7">Option 7</syn-option>
        <syn-option value="Option_8">Option 8</syn-option>
      </syn-optgroup>
      <syn-optgroup label="Section 2">
        <syn-option value="Option_9">Option 9</syn-option>
      </syn-optgroup>

    </syn-select>
    <script type="module">
      const select = document.querySelector('.custom-tag');

      select.getTag = (option, index) => {
        // Use the same icon used in the <syn-option>
        const optionElement = option.querySelector('syn-icon[slot="prefix"]');
        
        if (!optionElement) {
          return \`
          <syn-tag removable>
          \${option.getTextLabel()}
          </syn-tag>
          \`;
        }
        
        const { name } = optionElement;

        // You can return a string, a Lit Template, or an HTMLElement here
        return \`
          <syn-tag removable>
            <syn-icon name="\${name}"></syn-icon>
            \${option.getTextLabel()}
          </syn-tag>
        \`;
      };
    </script>
  `,
};

const GroupingOptionsWithIcons: Story = {
  render: () => html`
    <syn-select placeholder="Small" size="small">
      <syn-optgroup label="Section 1">
        <syn-icon name="wallpaper" slot="prefix"></syn-icon>
        <syn-icon name="wallpaper" slot="suffix"></syn-icon>
        <syn-option value="option-1">Option 1</syn-option>
        <syn-option value="option-2">Option 2</syn-option>
      </syn-optgroup>
      <syn-optgroup label="Section 2">
        <syn-option value="option-3">Option 3</syn-option>
        <syn-option value="option-4">Option 4</syn-option>
      </syn-optgroup>
    </syn-select>
  `,
};

// Bundled screenshot story
// Note we are not able to screenshot more than the Screenshot story
// because of the reasons outlined above!
export const ScreenshotDefault: Story = generateScreenshotStory({
  ScreenshotStoryDefault,
}, {
  afterRender: openSelect('syn-select', false),
  heightPx: 400,
});

// Bundled screenshot story
// Note we are not able to screenshot more than the Screenshot story
// because of the reasons outlined above!
export const ScreenshotMultiple: Story = generateScreenshotStory({
  ScreenshotStoryMultiple,
}, {
  afterRender: openSelect('syn-select'),
  heightPx: 400,
});

// Bundled screenshot story
// Note we are not able to screenshot more than the Screenshot story
// because of the reasons outlined above!
export const ScreenshotGroupingOptionsWithIcons: Story = generateScreenshotStory({
  GroupingOptionsWithIcons,
}, {
  afterRender: openSelect('syn-select'),
  heightPx: 400,
});
