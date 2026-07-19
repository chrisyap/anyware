import { newSpecPage } from '@stencil/core/testing';
import { AnywareCard } from './anyware-card';

describe('anyware-card', () => {
  it('renders header, body, and footer sections', async () => {
    const page = await newSpecPage({
      components: [AnywareCard],
      html: `
        <anyware-card>
          <span slot="header">Title</span>
          Body content
          <span slot="footer">Footer</span>
        </anyware-card>
      `,
    });

    const shadow = page.root!.shadowRoot!;
    expect(shadow.querySelector('.header')).not.toBeNull();
    expect(shadow.querySelector('.body')).not.toBeNull();
    expect(shadow.querySelector('.footer')).not.toBeNull();
  });

  it('preserves slotted header/footer content for CSS to detect via :has(slot:not(:empty))', async () => {
    const page = await newSpecPage({
      components: [AnywareCard],
      html: `<anyware-card><span slot="header">Title</span>Body</anyware-card>`,
    });

    const headerSlot = page.root!.shadowRoot!.querySelector(
      'slot[name="header"]',
    ) as HTMLSlotElement;
    expect(headerSlot.assignedNodes({ flatten: true }).length).toBeGreaterThan(0);

    const footerSlot = page.root!.shadowRoot!.querySelector(
      'slot[name="footer"]',
    ) as HTMLSlotElement;
    expect(footerSlot.assignedNodes({ flatten: true }).length).toBe(0);
  });

  it('defaults to outlined/md', async () => {
    const page = await newSpecPage({
      components: [AnywareCard],
      html: `<anyware-card></anyware-card>`,
    });

    expect(page.root!.getAttribute('variant')).toBe('outlined');
    expect(page.root!.getAttribute('padding')).toBe('md');
  });
});
