import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Tabs',
  component: 'anyware-tabs',
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
  args: {
    orientation: 'horizontal',
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <anyware-tabs
      orientation=${args.orientation}
      @anywareTabChange=${(ev: CustomEvent<{ value: string }>) =>
        console.log('active tab:', ev.detail.value)}
    >
      <button slot="tab" data-tab="profile">Profile</button>
      <button slot="tab" data-tab="account">Account</button>
      <button slot="tab" data-tab="billing" disabled>Billing</button>
      <div slot="panel" data-tab="profile">Profile settings go here.</div>
      <div slot="panel" data-tab="account">Account settings go here.</div>
      <div slot="panel" data-tab="billing">Billing is disabled in this demo.</div>
    </anyware-tabs>
  `,
};
