import { newSpecPage } from '@stencil/core/testing';
import { AnywareButton } from './anyware-button';

describe('anyware-button', () => {
  it('renders slotted content inside a native button', async () => {
    const page = await newSpecPage({
      components: [AnywareButton],
      html: `<anyware-button>Click me</anyware-button>`,
    });

    const button = page.root!.shadowRoot!.querySelector('button')!;
    expect(button).not.toBeNull();
    expect(button.getAttribute('type')).toBe('button');
    expect(button.hasAttribute('disabled')).toBe(false);
  });

  it('reflects variant, size, and disabled as attributes', async () => {
    const page = await newSpecPage({
      components: [AnywareButton],
      html: `<anyware-button variant="danger" size="lg" disabled>Delete</anyware-button>`,
    });

    expect(page.root!.getAttribute('variant')).toBe('danger');
    expect(page.root!.getAttribute('size')).toBe('lg');

    const button = page.root!.shadowRoot!.querySelector('button')!;
    expect(button.hasAttribute('disabled')).toBe(true);
  });

  it('defaults to primary/md/button when unset', async () => {
    const page = await newSpecPage({
      components: [AnywareButton],
      html: `<anyware-button></anyware-button>`,
    });

    expect(page.root!.getAttribute('variant')).toBe('primary');
    expect(page.root!.getAttribute('size')).toBe('md');
  });
});
