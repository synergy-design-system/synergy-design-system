import type { Meta, StoryObj } from '@storybook/web-components-vite';
import isChromatic from 'chromatic/isChromatic';
import { html } from 'lit';
import type SynDatePicker from '../../../components/src/components/date-picker/date-picker.component.js';
import '../../../components/src/components/date-picker/date-picker.js';
import '../../../components/src/components/calendar/calendar.js';
import '../../../components/src/translations/ja.js';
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
    docs: { description: { story: generateStoryDescription('date-picker', 'single-date') } },
  },
  render: () => html`
    <syn-date-picker label="Appointment" value="2026-10-15" clearable></syn-date-picker>
  `,
};

export const DateRange: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'date-range') } },
  },
  render: () => html`
    <syn-date-picker label="Travel period" mode="range" value="2026-10-15 2026-10-20" clearable></syn-date-picker>
  `,
};

export const MultipleDates: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'multiple-dates') } },
  },
  render: () => html`
    <syn-date-picker
      label="Selected days"
      mode="multiple"
      value="2026-10-15 2026-10-20 2026-10-22 2026-10-27 2026-10-29 2026-11-03"
      clearable
    ></syn-date-picker>
  `,
};

export const CurrentDate: Story = {
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
    docs: { description: { story: generateStoryDescription('date-picker', 'current-date') } },
  },
  render: () => html`TODO: MOVE TO syn-calendar STORIES!<syn-calendar></syn-calendar>`,
};

export const SelectionOfMonthAndYear: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'month-and-year') } },
  },
  render: () => html`TODO: MOVE TO syn-calendar STories!<syn-calendar value="2026-10-15"></syn-calendar>`,
};

export const UnavailableDates: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'unavailable-dates') } },
  },
  render: () => html`
    <syn-date-picker
      label="Appointment"
      help-text="Weekends are not available."
      disabled-weekdays="sat sun"
      disabled-dates="2026-10-15"
      value="2026-10-14"
    ></syn-date-picker>
  `,
};

export const InteractionStates: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'states') } },
  },
  render: () => html`
    <div style="display: grid; gap: var(--syn-spacing-medium); max-width: 420px;">
      <syn-date-picker label="Readonly date" readonly value="2026-10-15" clearable></syn-date-picker>
      <syn-date-picker label="Disabled date" disabled value="2026-10-15" clearable></syn-date-picker>
      <syn-date-picker label="Required date" value="2026-10-15" required clearable></syn-date-picker>
    </div>
  `,
};

export const Localization: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'localization') } },
  },
  render: () => html`
    <div style="display: grid; gap: var(--syn-spacing-medium); max-width: 420px;">
      <syn-date-picker label="en-US" lang="en-US" value="2026-10-15"></syn-date-picker>
      <syn-date-picker label="en-GB" lang="en-GB" value="2026-10-15"></syn-date-picker>
      <syn-date-picker label="de-DE" lang="de-DE" value="2026-10-15"></syn-date-picker>
      <syn-date-picker label="ja-JP" lang="ja-JP" value="2026-10-15"></syn-date-picker>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'sizes') } },
  },
  render: () => html`
    <div style="display: grid; gap: var(--syn-spacing-medium); max-width: 420px;">
      <syn-date-picker label="small" size="small" value="2026-10-15" clearable></syn-date-picker>
      <syn-date-picker label="medium" size="medium" value="2026-10-15" clearable></syn-date-picker>
      <syn-date-picker label="large" size="large" value="2026-10-15" clearable></syn-date-picker>
    </div>
  `,
};

export const Clearable: Story = {
  parameters: {
    docs: { description: { story: generateStoryDescription('date-picker', 'clearable') } },
  },
  render: () => html`
    <syn-date-picker label="Appointment" clearable value="2026-10-15"></syn-date-picker>
  `,
};

export const Constraints: Story = {
  render: () => html`
    <syn-date-picker
      class="date-picker-constraints"
      label="Available travel dates"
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
        datePicker.isDateDisabled = date => date.getUTCDay() === 5 && date.getUTCDate() === 13;
      });
    </script>
  `,
};

export const RightToLeft: Story = {
  render: () => html`
    <syn-date-picker label="Date" lang="ar" dir="rtl" value="2026-10-15" clearable></syn-date-picker>
  `,
};

export const CancelableChanges: Story = {
  render: () => html`
    <syn-date-picker
      class="date-picker-cancelable-changes"
      label="Locked approval date"
      value="2026-10-15"
      clearable
    ></syn-date-picker>
    <script type="module">
      document.querySelectorAll('.date-picker-cancelable-changes').forEach(datePicker => {
        datePicker.addEventListener('syn-before-change', event => event.preventDefault());
      });
    </script>
  `,
};

export const FormReset: Story = {
  render: () => html`
    <form class="date-picker-form-reset">
      <syn-date-picker label="Appointment" name="appointment" value="2026-10-15" required clearable></syn-date-picker>
      <syn-date-picker label="Travel period" name="travel" mode="range" value="2026-10-15 2026-10-20" clearable></syn-date-picker>
      <syn-date-picker label="Selected days" name="days" mode="multiple" value="2026-10-15 2026-10-20" clearable></syn-date-picker>
      <button type="submit">Submit</button>
      <button type="reset">Reset</button>
    </form>
    <script type="module">
      document.querySelectorAll('.date-picker-form-reset').forEach(form => {
        form.addEventListener('submit', event => event.preventDefault());
      });
    </script>
  `,
};

export const Demo: Story = {
  render: () => html`
    <form class="date-picker-demo" name="something">
      <syn-date-picker
        clearable
        name="something"
        value="2024-06-06"
        required
      >
        <span slot="label">Wurstbrot</span>
        <span slot="prefix">Prefix</span>
        <span slot="suffix">Sufix</span>
        <span slot="help-text">This is some help text.</span>
      </syn-date-picker>

      <syn-date-picker
        clearable
        name="something-else"
        mode="multiple"
        value="2026-10-15 2026-10-20"
        label="Multiple"
        help-text="Please select multiple dates"
      >
      </syn-date-picker>

      <syn-date-picker
        clearable
        name="something-even-elser"
        mode="range"
        value="2026-10-15 2026-10-20"
        label="Range"
        help-text="Please select a date range"
      >
      </syn-date-picker>
      <button type="submit">Submit</button>
    </form>

    <script>
      document.querySelectorAll('.date-picker-demo').forEach(form => {
        form.addEventListener('submit', event => {
          event.preventDefault();
          console.log('Form submitted');

          const fd = new FormData(event.target);
          for (const [key, value] of fd.entries()) {
            console.log(key, value);
          }
        });
      });
    </script>
  `,
};
