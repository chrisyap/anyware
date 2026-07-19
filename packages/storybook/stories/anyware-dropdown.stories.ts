import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Dropdown',
  component: 'anyware-dropdown',
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: 'select',
      options: ['bottom-start', 'bottom-end', 'top-start', 'top-end'],
    },
    closeOnSelect: { control: 'boolean' },
  },
  args: {
    placement: 'bottom-start',
    closeOnSelect: true,
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <anyware-dropdown
      placement=${args.placement}
      ?close-on-select=${args.closeOnSelect}
      @anywareSelect=${(ev: CustomEvent<{ item: HTMLElement }>) =>
        console.log('selected:', ev.detail.item.textContent?.trim())}
    >
      <anyware-button slot="trigger">Actions</anyware-button>
      <div>Edit</div>
      <div>Duplicate</div>
      <div>Archive</div>
      <div disabled>Delete</div>
    </anyware-dropdown>
  `,
};
