import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Card',
  component: 'anyware-card',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['outlined', 'elevated'],
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
  },
  args: {
    variant: 'outlined',
    padding: 'md',
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <anyware-card variant=${args.variant} padding=${args.padding} style="max-width: 320px;">
      <span slot="header">Card title</span>
      This is the card body. It can hold any content.
      <span slot="footer">Footer actions</span>
    </anyware-card>
  `,
};

export const BodyOnly: Story = {
  render: (args) => html`
    <anyware-card variant=${args.variant} padding=${args.padding} style="max-width: 320px;">
      No header or footer slotted, so those sections collapse entirely.
    </anyware-card>
  `,
};

export const Elevated: Story = {
  args: { variant: 'elevated' },
  render: Default.render,
};
