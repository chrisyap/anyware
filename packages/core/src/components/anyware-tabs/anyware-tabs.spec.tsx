import { newSpecPage } from '@stencil/core/testing';
import { AnywareTabs } from './anyware-tabs';

describe('anyware-tabs', () => {
  it('defaults to the first tab and hides the other panels', async () => {
    const page = await newSpecPage({
      components: [AnywareTabs],
      html: `
        <anyware-tabs>
          <button slot="tab" data-tab="profile">Profile</button>
          <button slot="tab" data-tab="account">Account</button>
          <div slot="panel" data-tab="profile">Profile content</div>
          <div slot="panel" data-tab="account">Account content</div>
        </anyware-tabs>
      `,
    });
    await page.waitForChanges();

    expect(page.root!.getAttribute('value')).toBe('profile');

    const [profileTab, accountTab] = Array.from(page.root!.querySelectorAll('button'));
    expect(profileTab.getAttribute('role')).toBe('tab');
    expect(profileTab.getAttribute('aria-selected')).toBe('true');
    expect(profileTab.tabIndex).toBe(0);
    expect(accountTab.getAttribute('aria-selected')).toBe('false');
    expect(accountTab.tabIndex).toBe(-1);

    const [profilePanel, accountPanel] = Array.from(page.root!.querySelectorAll('div'));
    expect(profilePanel.getAttribute('role')).toBe('tabpanel');
    expect(profilePanel.hidden).toBe(false);
    expect(accountPanel.hidden).toBe(true);
  });

  it('switches tabs on click and emits anywareTabChange', async () => {
    const page = await newSpecPage({
      components: [AnywareTabs],
      html: `
        <anyware-tabs>
          <button slot="tab" data-tab="profile">Profile</button>
          <button slot="tab" data-tab="account">Account</button>
          <div slot="panel" data-tab="profile">Profile content</div>
          <div slot="panel" data-tab="account">Account content</div>
        </anyware-tabs>
      `,
    });
    await page.waitForChanges();

    const spy = jest.fn();
    page.root!.addEventListener('anywareTabChange', spy);

    const [, accountTab] = Array.from(page.root!.querySelectorAll('button'));
    accountTab.click();
    await page.waitForChanges();

    expect(page.root!.getAttribute('value')).toBe('account');
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0].detail).toEqual({ value: 'account' });

    const [profilePanel, accountPanel] = Array.from(page.root!.querySelectorAll('div'));
    expect(profilePanel.hidden).toBe(true);
    expect(accountPanel.hidden).toBe(false);
  });

  it('respects a disabled tab and skips it', async () => {
    const page = await newSpecPage({
      components: [AnywareTabs],
      html: `
        <anyware-tabs>
          <button slot="tab" data-tab="a">A</button>
          <button slot="tab" data-tab="b" disabled>B</button>
        </anyware-tabs>
      `,
    });
    await page.waitForChanges();

    const [, tabB] = Array.from(page.root!.querySelectorAll('button'));
    expect(tabB.getAttribute('aria-disabled')).toBe('true');

    tabB.click();
    await page.waitForChanges();
    expect(page.root!.getAttribute('value')).toBe('a');
  });

  it('defaults to horizontal orientation', async () => {
    const page = await newSpecPage({
      components: [AnywareTabs],
      html: `<anyware-tabs></anyware-tabs>`,
    });

    expect(page.root!.getAttribute('orientation')).toBe('horizontal');
  });
});
