import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Input',
  component: 'anyware-input',
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    invalid: { control: 'boolean' },
  },
  args: {
    type: 'text',
    size: 'md',
    label: 'Email address',
    placeholder: 'you@example.com',
    value: '',
    disabled: false,
    readonly: false,
    required: false,
    invalid: false,
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <anyware-input
      type=${args.type}
      size=${args.size}
      label=${args.label}
      placeholder=${args.placeholder}
      value=${args.value}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?required=${args.required}
      ?invalid=${args.invalid}
    ></anyware-input>
  `,
};

export const Invalid: Story = {
  args: { invalid: true, value: 'not-an-email' },
  render: Default.render,
};

export const Disabled: Story = {
  args: { disabled: true, value: 'locked@example.com' },
  render: Default.render,
};

export const Sizes: Story = {
  argTypes: { size: { table: { disable: true } } },
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 320px;">
      <anyware-input size="sm" label="Small" placeholder="Small"></anyware-input>
      <anyware-input size="md" label="Medium" placeholder="Medium"></anyware-input>
      <anyware-input size="lg" label="Large" placeholder="Large"></anyware-input>
    </div>
  `,
};
