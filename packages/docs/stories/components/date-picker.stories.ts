import type { Meta, StoryObj } from '@storybook/web-components-vite';
import isChromatic from 'chromatic/isChromatic';
import { html } from 'lit';
import type SynDatePicker from '../../../components/src/components/date-picker/date-picker.component.js';
import '../../../components/src/components/date-picker/date-picker.js';
import '../../../components/src/components/calendar/calendar.js';
import '../../../components/src/translations/ja.js';
import { FormSubmitDecorator } from '../../src/decorators/index.js';
import {
  generateStoryDescription,
  storybookDefaults,
  storybookHelpers,
  storybookTemplate,
} from '../../src/helpers/component.js';
import { Chromatic_Modes_All } from '../../.storybook/modes.js';

const { args: defaultArgs, argTypes } = storybookDefaults('syn-date-picker');
const { overrideArgs } = storybookHelpers('syn-date-picker');
const { generateTemplate } = storybookTemplate('syn-date-picker');

const meta: Meta = {
  args: overrideArgs([], defaultArgs),
  argTypes,
  component: 'syn-date-picker',
  decorators: [
    story => (isChromatic() ? html`
      <div class="date-picker-screenshot">
        <style>
          .date-picker-screenshot,
          .date-picker-screenshot-item {
            min-height: 700px;
          }
        </style>
        ${story()}
      </div>
    ` : story()),
  ],
  parameters: {
    chromatic: {
      disableSnapshot: false,
      modes: Chromatic_Modes_All,
    },
    docs: {
      description: {
        component: generateStoryDescription('date-picker', 'default'),
      },
    },
  },
  play: async ({ canvasElement }) => {
    if (!isChromatic()) {
      return;
    }
    const pickers = canvasElement.querySelectorAll<SynDatePicker>('syn-date-picker');
    await Promise.all(Array.from(pickers, picker => {
      if (!picker.parentElement?.classList.contains('date-picker-screenshot-item')) {
        const wrapper = picker.ownerDocument.createElement('div');
        wrapper.className = 'date-picker-screenshot-item';
        picker.before(wrapper);
        wrapper.append(picker);
      }
      return picker.show();
    }));
  },
  tags: ['Forms'],
  title: 'Components/syn-date-picker',
};
export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    label: 'Appointment',
    lang: 'de',
    value: '2026-10-15',
  },
  parameters: {
    controls: {
      disable: false,
    },
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'default'),
      },
    },
  },
  render: args => generateTemplate({ args }),
};

export const SingleDate: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'single-date'),
      },
    },
  },
  render: () => html`
    <syn-date-picker
      label="Appointment"
      lang="de"
      value="2026-10-15"
    ></syn-date-picker>
  `,
};

export const DateRange: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'date-range'),
      },
    },
  },
  render: () => html`
    <syn-date-picker
      clearable
      label="Travel period"
      lang="de"
      mode="range"
      value="2026-10-15 2026-10-20"
    ></syn-date-picker>
  `,
};

export const MultipleDates: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'multiple-dates'),
      },
    },
  },
  render: () => html`
    <syn-date-picker
      clearable
      label="Selected days"
      lang="de"
      mode="multiple"
      value="2026-10-15 2026-10-20 2026-10-22 2026-10-27 2026-10-26 2026-11-03"
    ></syn-date-picker>
  `,
};

export const UnavailableDates: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'unavailable-dates')
      },
    },
  },
  render: () => html`
    <syn-date-picker
      disabled-dates="2026-10-14 2026-10-16"
      disabled-weekdays="sat sun"
      help-text="Weekends are not available."
      label="Appointment"
      lang="de"
      value="2026-10-15"
    ></syn-date-picker>
  `,
};

export const Labels: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'labels'),
      },
    },
  },
  render: () => html`
    <syn-date-picker
      label="Appointment"
      lang="de"
      value="2026-10-15"
    ></syn-date-picker>
  `,
};

export const HelpText: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'help-text'),
      },
    },
  },
  render: () => html`
    <syn-date-picker
      help-text="Bookings are possible up to 90 days in advance."
      lang="de"
      label="Appointment"
      value="2026-10-15"
    ></syn-date-picker>
  `,
};

export const Clearable: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'clearable'),
      },
    },
  },
  render: () => html`
    <syn-date-picker
      clearable
      lang="de"
      label="Appointment"
      value="2026-10-15"
    ></syn-date-picker>
  `,
};

export const Focus: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'focus'),
      },
    },
  },
  play: async ({ canvasElement }) => {
    const datePicker = canvasElement.querySelector('syn-date-picker');
    if (datePicker) {
      await customElements.whenDefined('syn-date-picker');
      datePicker.focus();
    }
  },
  render: () => html`
    <syn-date-picker
      lang="de"
      label="Appointment"
      value="2026-10-15"
    ></syn-date-picker>
  `,
};

export const Disabled: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'disabled'),
      },
    },
  },
  render: () => html`
    <syn-date-picker
      disabled
      lang="de"
      label="Appointment"
      value="2026-10-15"
    ></syn-date-picker>
  `,
};

export const Readonly: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'readonly'),
      },
    },
  },
  render: () => html`
    <syn-date-picker
      lang="de"
      label="Appointment"
      readonly
      value="2026-10-15"
    ></syn-date-picker>
  `,
};

export const Invalid: Story = {
  decorators: [FormSubmitDecorator],
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'invalid'),
      },
    },
  },
  play: async ({ canvasElement }) => {
    const datePicker = canvasElement.querySelector('syn-date-picker');
    if (datePicker) {
      await customElements.whenDefined('syn-date-picker');
      datePicker.closest('form')?.reportValidity();
    }
  },
  render: () => html`
    <syn-date-picker
      lang="de"
      label="Appointment"
      name="start-date"
      required
    ></syn-date-picker>
  `,
};

export const PrefixAndSuffix: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'prefix-and-suffix'),
      },
    },
  },
  render: () => html`
    <syn-date-picker
      lang="de"
      label="Appointment"
      value="2026-10-15"
    >
      <syn-icon name="wallpaper" slot="prefix"></syn-icon>
      <syn-icon name="wallpaper" slot="suffix"></syn-icon>
    </syn-date-picker>
  `,
};

export const Localization: Story = {
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('date-picker', 'localization'),
      },
    },
  },
  render: () => html`
    <div style="display: grid; gap: var(--syn-spacing-large); grid-template-columns: 1fr 1fr;">
      <syn-date-picker label="de-DE" lang="de-DE" value="2026-10-15"></syn-date-picker>
      <syn-date-picker label="en-GB" lang="en-GB" value="2026-10-15"></syn-date-picker>
      <syn-date-picker label="en-US" lang="en-US" value="2026-10-15"></syn-date-picker>
      <syn-date-picker label="ja-JP" lang="ja-JP" value="2026-10-15"></syn-date-picker>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'sizes') } },
  },
  render: () => html`
    <div style="display: grid; gap: var(--syn-spacing-large); max-width: 420px;">
      <syn-date-picker lang="de" label="small" size="small" value="2026-10-15" clearable></syn-date-picker>
      <syn-date-picker lang="de" label="medium" size="medium" value="2026-10-15" clearable></syn-date-picker>
      <syn-date-picker lang="de" label="large" size="large" value="2026-10-15" clearable></syn-date-picker>
    </div>
  `,
};

export const Constraints: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'constraints') } },
  },
  render: () => html`
    <syn-date-picker
      class="date-picker-constraints"
      label="Available travel dates"
      lang="de"
      mode="range"
      min="2026-10-01"
      max="2026-12-31"
      min-range="3"
      max-range="14"
      disabled-weekdays="sat sun"
      disabled-dates="2026-12-25"
      value="2026-10-15 2026-10-20"
    ></syn-date-picker>
    <script type="module">
      document.querySelectorAll('.date-picker-constraints').forEach(datePicker => {
        // Disable Friday the 13th globally
        datePicker.isDateDisabled = date => date.getUTCDay() === 5 && date.getUTCDate() === 13;
      });
    </script>
  `,
};
