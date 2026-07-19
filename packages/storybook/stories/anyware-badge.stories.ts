import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Badge',
  component: 'anyware-badge',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['neutral', 'primary', 'success', 'warning', 'danger'],
    },
    pill: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    variant: 'neutral',
    pill: false,
    label: 'Badge',
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <anyware-badge variant=${args.variant} ?pill=${args.pill}>${args.label}</anyware-badge>
  `,
};

export const Variants: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; align-items: center;">
      <anyware-badge variant="neutral">Neutral</anyware-badge>
      <anyware-badge variant="primary">Primary</anyware-badge>
      <anyware-badge variant="success">Success</anyware-badge>
      <anyware-badge variant="warning">Warning</anyware-badge>
      <anyware-badge variant="danger">Danger</anyware-badge>
    </div>
  `,
};

export const Pill: Story = {
  args: { pill: true, variant: 'primary', label: '12' },
};
