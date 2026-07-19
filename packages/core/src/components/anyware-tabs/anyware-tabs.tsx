import {
  Component,
  Host,
  h,
  Prop,
  Event,
  EventEmitter,
  Element,
  Watch,
} from '@stencil/core';

export type AnywareTabsOrientation = 'horizontal' | 'vertical';

/**
 * Tabs. `tab` slot holds trigger elements, `panel` slot holds the
 * corresponding content -- each pair is matched by a shared `data-tab`
 * attribute (e.g. `<button slot="tab" data-tab="profile">` pairs with
 * `<div slot="panel" data-tab="profile">`). Elements are enhanced in
 * place rather than requiring dedicated Tab/TabPanel components.
 * Arrow keys move and activate (automatic activation); Home/End jump
 * to the first/last enabled tab.
 */
@Component({
  tag: 'anyware-tabs',
  styleUrl: 'anyware-tabs.css',
  shadow: true,
})
export class AnywareTabs {
  @Element() el!: HTMLElement;

  /** The active tab's `data-tab` value. Defaults to the first tab. */
  @Prop({ mutable: true, reflect: true }) value?: string;

  @Prop({ reflect: true }) orientation: AnywareTabsOrientation = 'horizontal';

  @Event() anywareTabChange!: EventEmitter<{ value: string }>;

  private tabs: HTMLElement[] = [];
  private panels: HTMLElement[] = [];
  private enhancedTabs = new WeakSet<HTMLElement>();

  @Watch('value')
  handleValueChange(value: string | undefined) {
    this.tabs.forEach((tab) => {
      const active = tab.dataset.tab === value;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    this.panels.forEach((panel) => {
      panel.hidden = panel.dataset.tab !== value;
    });
    if (value) this.anywareTabChange.emit({ value });
  }

  componentWillLoad() {
    // Light DOM children exist before the shadow root/slots do, so the
    // default-tab pick can happen here (pre-render, no re-render warning)
    // by querying `this.el` directly instead of going through a slot.
    if (!this.value) {
      const firstEnabled = Array.from(
        this.el.querySelectorAll<HTMLElement>('[slot="tab"]'),
      ).find((tab) => !tab.hasAttribute('disabled') && tab.dataset.tab);
      if (firstEnabled) this.value = firstEnabled.dataset.tab;
    }
  }

  componentDidLoad() {
    // slotchange isn't guaranteed to fire for content already present at
    // initial connection in every environment, so enhance once eagerly
    // here too. Idempotent via the WeakSet guard.
    const root = this.el.shadowRoot;
    const tabSlot = root?.querySelector('slot[name="tab"]') as HTMLSlotElement | null;
    const panelSlot = root?.querySelector(
      'slot[name="panel"]',
    ) as HTMLSlotElement | null;
    if (tabSlot) this.enhanceTabs(tabSlot.assignedElements({ flatten: true }));
    if (panelSlot) this.enhancePanels(panelSlot.assignedElements({ flatten: true }));
  }

  private handleTabSlotChange = (ev: Event) => {
    this.enhanceTabs((ev.target as HTMLSlotElement).assignedElements({ flatten: true }));
  };

  private handlePanelSlotChange = (ev: Event) => {
    this.enhancePanels(
      (ev.target as HTMLSlotElement).assignedElements({ flatten: true }),
    );
  };

  private enhanceTabs(assigned: Element[]) {
    const tabs = assigned.filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    );

    tabs.forEach((tab) => {
      if (!tab.hasAttribute('role')) tab.setAttribute('role', 'tab');
      const disabled = tab.hasAttribute('disabled');
      tab.setAttribute('aria-disabled', String(disabled));
      const active = tab.dataset.tab === this.value;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (!this.enhancedTabs.has(tab)) {
        this.enhancedTabs.add(tab);
        tab.addEventListener('click', () => this.activateTab(tab));
      }
    });

    this.tabs = tabs;
  }

  private enhancePanels(assigned: Element[]) {
    const panels = assigned.filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    );

    panels.forEach((panel) => {
      if (!panel.hasAttribute('role')) panel.setAttribute('role', 'tabpanel');
      panel.tabIndex = 0;
      panel.hidden = panel.dataset.tab !== this.value;
    });

    this.panels = panels;
  }

  private handleTabListKeydown = (ev: KeyboardEvent) => {
    const horizontal = this.orientation === 'horizontal';
    const nextKey = horizontal ? 'ArrowRight' : 'ArrowDown';
    const prevKey = horizontal ? 'ArrowLeft' : 'ArrowUp';

    if (ev.key === nextKey) {
      ev.preventDefault();
      this.moveTab(1);
    } else if (ev.key === prevKey) {
      ev.preventDefault();
      this.moveTab(-1);
    } else if (ev.key === 'Home') {
      ev.preventDefault();
      this.activateTabAt(0);
    } else if (ev.key === 'End') {
      ev.preventDefault();
      this.activateTabAt(this.enabledTabs().length - 1);
    }
  };

  private enabledTabs() {
    return this.tabs.filter((tab) => !tab.hasAttribute('disabled'));
  }

  private moveTab(delta: number) {
    const enabled = this.enabledTabs();
    if (enabled.length === 0) return;
    const current = enabled.findIndex((tab) => tab.dataset.tab === this.value);
    const next = (current + delta + enabled.length) % enabled.length;
    this.activateTabAt(next);
  }

  private activateTabAt(index: number) {
    const tab = this.enabledTabs()[index];
    if (tab) this.activateTab(tab, true);
  }

  private activateTab(tab: HTMLElement, focus = false) {
    if (tab.hasAttribute('disabled') || !tab.dataset.tab) return;
    this.value = tab.dataset.tab;
    if (focus) tab.focus();
  }

  render() {
    return (
      <Host>
        <div class="tabs" part="base">
          <div
            class="tablist"
            part="tablist"
            role="tablist"
            aria-orientation={this.orientation}
            onKeyDown={this.handleTabListKeydown}
          >
            <slot name="tab" onSlotchange={this.handleTabSlotChange}></slot>
          </div>
          <div class="panels" part="panels">
            <slot name="panel" onSlotchange={this.handlePanelSlotChange}></slot>
          </div>
        </div>
      </Host>
    );
  }
}
