import { newSpecPage } from '@stencil/core/testing';
import { AnywareDropdown } from './anyware-dropdown';

describe('anyware-dropdown', () => {
  it('enhances slotted menu items with role and roving tabindex', async () => {
    const page = await newSpecPage({
      components: [AnywareDropdown],
      html: `
        <anyware-dropdown>
          <button slot="trigger">Actions</button>
          <div>Edit</div>
          <div>Duplicate</div>
          <div disabled>Delete</div>
        </anyware-dropdown>
      `,
    });
    await page.waitForChanges();

    const items = Array.from(page.root!.querySelectorAll('div'));
    expect(items.map((item) => item.getAttribute('role'))).toEqual([
      'menuitem',
      'menuitem',
      'menuitem',
    ]);
    expect(items[0].tabIndex).toBe(0);
    expect(items[1].tabIndex).toBe(-1);
    expect(items[2].getAttribute('aria-disabled')).toBe('true');
  });

  it('sets aria-haspopup and aria-expanded on the trigger', async () => {
    const page = await newSpecPage({
      components: [AnywareDropdown],
      html: `
        <anyware-dropdown>
          <button slot="trigger">Actions</button>
          <div>Edit</div>
        </anyware-dropdown>
      `,
    });
    await page.waitForChanges();

    const trigger = page.root!.querySelector('button')!;
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    (page.rootInstance as AnywareDropdown).open = true;
    await page.waitForChanges();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });

  it('emits anywareSelect and closes when an item is chosen', async () => {
    const page = await newSpecPage({
      components: [AnywareDropdown],
      html: `
        <anyware-dropdown open>
          <button slot="trigger">Actions</button>
          <div>Edit</div>
        </anyware-dropdown>
      `,
    });
    await page.waitForChanges();

    const spy = jest.fn();
    page.root!.addEventListener('anywareSelect', spy);

    const item = page.root!.querySelector('div')!;
    item.click();
    await page.waitForChanges();

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0].detail.item).toBe(item);
    expect(page.root!.hasAttribute('open')).toBe(false);
  });

  it('ignores clicks on disabled items', async () => {
    const page = await newSpecPage({
      components: [AnywareDropdown],
      html: `
        <anyware-dropdown open>
          <button slot="trigger">Actions</button>
          <div disabled>Delete</div>
        </anyware-dropdown>
      `,
    });
    await page.waitForChanges();

    const spy = jest.fn();
    page.root!.addEventListener('anywareSelect', spy);

    const item = page.root!.querySelector('div')!;
    item.click();
    await page.waitForChanges();

    expect(spy).not.toHaveBeenCalled();
    expect(page.root!.hasAttribute('open')).toBe(true);
  });

  it('defaults to closed with bottom-start placement', async () => {
    const page = await newSpecPage({
      components: [AnywareDropdown],
      html: `<anyware-dropdown></anyware-dropdown>`,
    });

    expect(page.root!.hasAttribute('open')).toBe(false);
    expect(page.root!.getAttribute('placement')).toBe('bottom-start');
  });
});
