import { newSpecPage } from '@stencil/core/testing';
import { AnywareModal } from './anyware-modal';

describe('anyware-modal', () => {
  it('renders nothing visible when closed', async () => {
    const page = await newSpecPage({
      components: [AnywareModal],
      html: `<anyware-modal></anyware-modal>`,
    });

    expect(page.root!.shadowRoot!.querySelector('.panel')).toBeNull();
  });

  it('renders a labeled dialog when open', async () => {
    const page = await newSpecPage({
      components: [AnywareModal],
      html: `<anyware-modal open label="Confirm"></anyware-modal>`,
    });

    const panel = page.root!.shadowRoot!.querySelector('.panel')!;
    expect(panel.getAttribute('role')).toBe('dialog');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(panel.getAttribute('aria-label')).toBe('Confirm');
  });

  it('show() and hide() toggle the open prop', async () => {
    const page = await newSpecPage({
      components: [AnywareModal],
      html: `<anyware-modal></anyware-modal>`,
    });
    const instance = page.rootInstance as AnywareModal;

    await instance.show();
    await page.waitForChanges();
    expect(page.root!.hasAttribute('open')).toBe(true);
    expect(page.root!.shadowRoot!.querySelector('.panel')).not.toBeNull();

    await instance.hide();
    await page.waitForChanges();
    expect(page.root!.hasAttribute('open')).toBe(false);
  });

  it('closing via the close button emits a cancelable anywareRequestClose', async () => {
    const page = await newSpecPage({
      components: [AnywareModal],
      html: `<anyware-modal open></anyware-modal>`,
    });

    const spy = jest.fn();
    page.root!.addEventListener('anywareRequestClose', spy);

    const closeButton = page.root!.shadowRoot!.querySelector(
      '.close',
    ) as HTMLButtonElement;
    closeButton.click();
    await page.waitForChanges();

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0].detail).toEqual({ source: 'close-button' });
    expect(page.root!.hasAttribute('open')).toBe(false);
  });

  it('stays open if anywareRequestClose is prevented', async () => {
    const page = await newSpecPage({
      components: [AnywareModal],
      html: `<anyware-modal open></anyware-modal>`,
    });

    page.root!.addEventListener('anywareRequestClose', (ev) => ev.preventDefault());

    const closeButton = page.root!.shadowRoot!.querySelector(
      '.close',
    ) as HTMLButtonElement;
    closeButton.click();
    await page.waitForChanges();

    expect(page.root!.hasAttribute('open')).toBe(true);
  });
});
