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

export type AnywareDropdownPlacement =
  | 'bottom-start'
  | 'bottom-end'
  | 'top-start'
  | 'top-end';

/**
 * A trigger + menu dropdown. The `trigger` slot holds any focusable
 * element (typically a button); the default slot holds menu items as
 * plain elements -- this component enhances them in place (`role`,
 * roving `tabindex`, disabled state) rather than requiring a dedicated
 * item component. Arrow keys navigate, Enter/Space activates, Escape
 * closes and returns focus to the trigger.
 *
 * `aria-controls` linking trigger to menu is intentionally omitted:
 * IDREF attributes don't reliably resolve across shadow boundaries.
 */
@Component({
  tag: 'anyware-dropdown',
  styleUrl: 'anyware-dropdown.css',
  shadow: true,
})
export class AnywareDropdown {
  @Element() el!: HTMLElement;

  /** Whether the menu is visible. */
  @Prop({ mutable: true, reflect: true }) open = false;

  /** Menu position relative to the trigger. */
  @Prop({ reflect: true }) placement: AnywareDropdownPlacement = 'bottom-start';

  /** Closes the menu after an item is selected. */
  @Prop() closeOnSelect = true;

  @Event() anywareShow!: EventEmitter<void>;
  @Event() anywareHide!: EventEmitter<void>;
  @Event() anywareSelect!: EventEmitter<{ item: HTMLElement }>;

  private trigger?: HTMLElement;
  private items: HTMLElement[] = [];
  private enhancedTriggers = new WeakSet<HTMLElement>();
  private enhancedItems = new WeakSet<HTMLElement>();

  @Watch('open')
  handleOpenChange(open: boolean) {
    this.trigger?.setAttribute('aria-expanded', String(open));
    if (open) {
      document.addEventListener('click', this.handleDocumentClick, true);
      this.anywareShow.emit();
    } else {
      document.removeEventListener('click', this.handleDocumentClick, true);
      this.anywareHide.emit();
    }
  }

  componentDidLoad() {
    // slotchange doesn't reliably fire for content already present at
    // initial connection in every environment, so enhance once eagerly
    // here too. Both paths are idempotent (guarded by the WeakSets).
    const root = this.el.shadowRoot;
    const triggerSlot = root?.querySelector('slot[name="trigger"]') as HTMLSlotElement | null;
    const menuSlot = root?.querySelector('slot:not([name])') as HTMLSlotElement | null;
    if (triggerSlot) this.enhanceTrigger(triggerSlot.assignedElements({ flatten: true }));
    if (menuSlot) this.enhanceItems(menuSlot.assignedElements({ flatten: true }));
  }

  disconnectedCallback() {
    document.removeEventListener('click', this.handleDocumentClick, true);
  }

  private handleDocumentClick = (ev: MouseEvent) => {
    if (!ev.composedPath().includes(this.el)) {
      this.close();
    }
  };

  private handleTriggerSlotChange = (ev: Event) => {
    const slot = ev.target as HTMLSlotElement;
    this.enhanceTrigger(slot.assignedElements({ flatten: true }));
  };

  private enhanceTrigger(assigned: Element[]) {
    const [trigger] = assigned as HTMLElement[];
    this.trigger = trigger;
    if (!trigger || this.enhancedTriggers.has(trigger)) return;
    this.enhancedTriggers.add(trigger);
    trigger.setAttribute('aria-haspopup', 'menu');
    trigger.setAttribute('aria-expanded', String(this.open));
    trigger.addEventListener('click', this.handleTriggerClick);
    trigger.addEventListener('keydown', this.handleTriggerKeydown);
  }

  private handleMenuSlotChange = (ev: Event) => {
    const slot = ev.target as HTMLSlotElement;
    this.enhanceItems(slot.assignedElements({ flatten: true }));
  };

  private enhanceItems(assigned: Element[]) {
    const items = assigned.filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    );

    items.forEach((item, index) => {
      if (!item.hasAttribute('role')) item.setAttribute('role', 'menuitem');
      const disabled =
        item.hasAttribute('disabled') || item.getAttribute('aria-disabled') === 'true';
      item.setAttribute('aria-disabled', String(disabled));
      item.tabIndex = index === 0 ? 0 : -1;
      if (!this.enhancedItems.has(item)) {
        this.enhancedItems.add(item);
        item.addEventListener('click', () => this.selectItem(item));
      }
    });

    this.items = items;
  }

  private handleTriggerClick = () => {
    this.open = !this.open;
    if (this.open) {
      requestAnimationFrame(() => this.focusItem(0));
    }
  };

  private handleTriggerKeydown = (ev: KeyboardEvent) => {
    if (ev.key === 'ArrowDown' || ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      this.open = true;
      requestAnimationFrame(() => this.focusItem(0));
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      this.open = true;
      requestAnimationFrame(() => this.focusItem(this.items.length - 1));
    }
  };

  private handleMenuKeydown = (ev: KeyboardEvent) => {
    switch (ev.key) {
      case 'ArrowDown':
        ev.preventDefault();
        this.moveFocus(1);
        break;
      case 'ArrowUp':
        ev.preventDefault();
        this.moveFocus(-1);
        break;
      case 'Home':
        ev.preventDefault();
        this.focusItem(0);
        break;
      case 'End':
        ev.preventDefault();
        this.focusItem(this.items.length - 1);
        break;
      case 'Enter':
      case ' ':
        ev.preventDefault();
        if (
          document.activeElement instanceof HTMLElement &&
          this.items.includes(document.activeElement)
        ) {
          this.selectItem(document.activeElement);
        }
        break;
      case 'Escape':
        ev.preventDefault();
        this.close();
        break;
      case 'Tab':
        this.close();
        break;
    }
  };

  private enabledItems() {
    return this.items.filter((item) => item.getAttribute('aria-disabled') !== 'true');
  }

  private setActiveItem(target: HTMLElement) {
    this.items.forEach((item) => (item.tabIndex = item === target ? 0 : -1));
    target.focus();
  }

  private focusItem(index: number) {
    const enabled = this.enabledItems();
    const target = enabled[Math.max(0, Math.min(index, enabled.length - 1))];
    if (target) this.setActiveItem(target);
  }

  private moveFocus(delta: number) {
    const enabled = this.enabledItems();
    if (enabled.length === 0) return;
    const current = enabled.indexOf(document.activeElement as HTMLElement);
    const nextIndex =
      current === -1
        ? delta > 0
          ? 0
          : enabled.length - 1
        : (current + delta + enabled.length) % enabled.length;
    this.setActiveItem(enabled[nextIndex]);
  }

  private selectItem(item: HTMLElement) {
    if (item.getAttribute('aria-disabled') === 'true') return;
    this.anywareSelect.emit({ item });
    if (this.closeOnSelect) this.close();
  }

  private close() {
    if (!this.open) return;
    this.open = false;
    this.trigger?.focus();
  }

  render() {
    return (
      <Host>
        <div class="dropdown">
          <div class="trigger" part="trigger">
            <slot name="trigger" onSlotchange={this.handleTriggerSlotChange}></slot>
          </div>
          <div
            class="menu"
            part="menu"
            role="menu"
            hidden={!this.open}
            onKeyDown={this.handleMenuKeydown}
          >
            <slot onSlotchange={this.handleMenuSlotChange}></slot>
          </div>
        </div>
      </Host>
    );
  }
}
