import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Modal',
  component: 'anyware-modal',
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    closeOnEscape: { control: 'boolean' },
    closeOnOutsideClick: { control: 'boolean' },
  },
  args: {
    size: 'md',
    closeOnEscape: true,
    closeOnOutsideClick: true,
  },
};

export default meta;

type Story = StoryObj;

// Interactive: a button opens the modal, mirroring how consumers actually
// use it (open is owned by the consumer, not by Storybook args).
export const Default: Story = {
  render: (args) => html`
    <anyware-button
      @click=${(ev: Event) => {
        const modal = (ev.target as HTMLElement)
          .nextElementSibling as HTMLElement & { open: boolean };
        modal.open = true;
      }}
    >
      Open modal
    </anyware-button>
    <anyware-modal
      size=${args.size}
      ?close-on-escape=${args.closeOnEscape}
      ?close-on-outside-click=${args.closeOnOutsideClick}
    >
      <span slot="header">Delete item</span>
      Are you sure you want to delete this? This can't be undone.
      <div slot="footer">
        <anyware-button
          variant="secondary"
          @click=${(ev: Event) => {
            const modal = (ev.target as HTMLElement).closest(
              'anyware-modal',
            ) as HTMLElement & { open: boolean };
            modal.open = false;
          }}
        >
          Cancel
        </anyware-button>
        <anyware-button variant="danger">Delete</anyware-button>
      </div>
    </anyware-modal>
  `,
};

export const NoFooter: Story = {
  render: (args) => html`
    <anyware-button
      @click=${(ev: Event) => {
        const modal = (ev.target as HTMLElement)
          .nextElementSibling as HTMLElement & { open: boolean };
        modal.open = true;
      }}
    >
      Open modal
    </anyware-button>
    <anyware-modal size=${args.size}>
      <span slot="header">Info</span>
      A modal with no footer slotted -- the footer section collapses.
    </anyware-modal>
  `,
};
