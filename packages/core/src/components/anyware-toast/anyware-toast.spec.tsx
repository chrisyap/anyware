import { newSpecPage } from '@stencil/core/testing';
import { AnywareToast } from './anyware-toast';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('anyware-toast', () => {
  it('defaults to closed, info, 5000ms, closable', async () => {
    const page = await newSpecPage({
      components: [AnywareToast],
      html: `<anyware-toast></anyware-toast>`,
    });

    expect(page.root!.hasAttribute('open')).toBe(false);
    expect(page.root!.getAttribute('variant')).toBe('info');
    const toast = page.root!.shadowRoot!.querySelector('.toast')!;
    expect(toast.hasAttribute('hidden')).toBe(true);
    expect(toast.getAttribute('role')).toBe('status');
  });

  it('uses role="alert" for the danger variant', async () => {
    const page = await newSpecPage({
      components: [AnywareToast],
      html: `<anyware-toast variant="danger" open></anyware-toast>`,
    });

    const toast = page.root!.shadowRoot!.querySelector('.toast')!;
    expect(toast.getAttribute('role')).toBe('alert');
    expect(toast.getAttribute('aria-live')).toBe('assertive');
  });

  it('show()/hide() toggle open and emit lifecycle events', async () => {
    const page = await newSpecPage({
      components: [AnywareToast],
      html: `<anyware-toast duration="0"></anyware-toast>`,
    });
    const instance = page.rootInstance as AnywareToast;

    const showSpy = jest.fn();
    const hideSpy = jest.fn();
    page.root!.addEventListener('anywareShow', showSpy);
    page.root!.addEventListener('anywareHide', hideSpy);

    await instance.show();
    await page.waitForChanges();
    expect(page.root!.hasAttribute('open')).toBe(true);
    expect(showSpy).toHaveBeenCalledTimes(1);

    await instance.hide();
    await page.waitForChanges();
    expect(page.root!.hasAttribute('open')).toBe(false);
    expect(hideSpy).toHaveBeenCalledTimes(1);
  });

  it('auto-dismisses after the given duration', async () => {
    const page = await newSpecPage({
      components: [AnywareToast],
      html: `<anyware-toast duration="30" open></anyware-toast>`,
    });
    await page.waitForChanges();

    expect(page.root!.hasAttribute('open')).toBe(true);
    await wait(60);
    await page.waitForChanges();
    expect(page.root!.hasAttribute('open')).toBe(false);
  });

  it('does not auto-dismiss when duration is 0', async () => {
    const page = await newSpecPage({
      components: [AnywareToast],
      html: `<anyware-toast duration="0" open></anyware-toast>`,
    });
    await page.waitForChanges();

    await wait(30);
    await page.waitForChanges();
    expect(page.root!.hasAttribute('open')).toBe(true);
  });

  it('the close button hides the toast', async () => {
    const page = await newSpecPage({
      components: [AnywareToast],
      html: `<anyware-toast duration="0" open></anyware-toast>`,
    });
    await page.waitForChanges();

    const closeButton = page.root!.shadowRoot!.querySelector(
      '.close',
    ) as HTMLButtonElement;
    closeButton.click();
    await page.waitForChanges();

    expect(page.root!.hasAttribute('open')).toBe(false);
  });

  it('omits the close button when closable is false', async () => {
    const page = await newSpecPage({
      components: [AnywareToast],
      html: `<anyware-toast closable="false" open></anyware-toast>`,
    });

    expect(page.root!.shadowRoot!.querySelector('.close')).toBeNull();
  });
});
