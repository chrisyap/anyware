import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Toast',
  component: 'anyware-toast',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'success', 'warning', 'danger'],
    },
    duration: { control: 'number' },
    closable: { control: 'boolean' },
  },
  args: {
    variant: 'info',
    duration: 5000,
    closable: true,
  },
};

export default meta;

type Story = StoryObj;

// Interactive: a button shows the toast, since Toast has no visible
// trigger of its own -- consumers call show()/hide() or toggle `open`.
export const Default: Story = {
  render: (args) => html`
    <anyware-button
      @click=${(ev: Event) => {
        const toast = (ev.target as HTMLElement)
          .nextElementSibling as HTMLElement & { show: () => Promise<void> };
        toast.show();
      }}
    >
      Show toast
    </anyware-button>
    <anyware-toast
      variant=${args.variant}
      duration=${args.duration}
      ?closable=${args.closable}
    >
      Changes saved successfully.
    </anyware-toast>
  `,
};

export const Variants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 24rem;">
      <anyware-toast variant="info" duration="0" open>Here's some information.</anyware-toast>
      <anyware-toast variant="success" duration="0" open>Saved successfully.</anyware-toast>
      <anyware-toast variant="warning" duration="0" open>Check your input.</anyware-toast>
      <anyware-toast variant="danger" duration="0" open>Something went wrong.</anyware-toast>
    </div>
  `,
};
