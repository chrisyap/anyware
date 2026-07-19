import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

// Stories render the raw <anyware-button> Custom Element, not a
// framework-specific wrapper. Anything this story does, React, Vue,
// and Svelte consumers can do too -- that's the point of building on
// Web Components.
const meta: Meta = {
  title: 'Components/Button',
  component: 'anyware-button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
    fullWidth: false,
    label: 'Click me',
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <anyware-button
      variant=${args.variant}
      size=${args.size}
      ?disabled=${args.disabled}
      ?full-width=${args.fullWidth}
    >
      ${args.label}
    </anyware-button>
  `,
};

export const Variants: Story = {
  argTypes: { variant: { table: { disable: true } } },
  render: (args) => html`
    <div style="display: flex; gap: 12px;">
      <anyware-button variant="primary" size=${args.size}>Primary</anyware-button>
      <anyware-button variant="secondary" size=${args.size}>Secondary</anyware-button>
      <anyware-button variant="danger" size=${args.size}>Danger</anyware-button>
    </div>
  `,
};

export const Sizes: Story = {
  argTypes: { size: { table: { disable: true } } },
  render: (args) => html`
    <div style="display: flex; align-items: center; gap: 12px;">
      <anyware-button variant=${args.variant} size="sm">Small</anyware-button>
      <anyware-button variant=${args.variant} size="md">Medium</anyware-button>
      <anyware-button variant=${args.variant} size="lg">Large</anyware-button>
    </div>
  `,
};

export const Disabled: Story = {
  args: { disabled: true, label: 'Can\'t click me' },
  render: (args) => html`
    <anyware-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled}>
      ${args.label}
    </anyware-button>
  `,
};
