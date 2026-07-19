import { newSpecPage } from '@stencil/core/testing';
import { AnywareBadge } from './anyware-badge';

describe('anyware-badge', () => {
  it('renders slotted content', async () => {
    const page = await newSpecPage({
      components: [AnywareBadge],
      html: `<anyware-badge>New</anyware-badge>`,
    });

    expect(page.root!.shadowRoot!.querySelector('.badge')).not.toBeNull();
    expect(page.root!.textContent).toBe('New');
  });

  it('defaults to neutral, non-pill', async () => {
    const page = await newSpecPage({
      components: [AnywareBadge],
      html: `<anyware-badge></anyware-badge>`,
    });

    expect(page.root!.getAttribute('variant')).toBe('neutral');
    expect(page.root!.hasAttribute('pill')).toBe(false);
  });

  it('reflects variant and pill', async () => {
    const page = await newSpecPage({
      components: [AnywareBadge],
      html: `<anyware-badge variant="danger" pill>Failed</anyware-badge>`,
    });

    expect(page.root!.getAttribute('variant')).toBe('danger');
    expect(page.root!.hasAttribute('pill')).toBe(true);
  });
});
