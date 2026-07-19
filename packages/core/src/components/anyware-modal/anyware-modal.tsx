import {
  Component,
  Host,
  h,
  Prop,
  Event,
  EventEmitter,
  Element,
  Method,
  Watch,
} from '@stencil/core';

export type AnywareModalSize = 'sm' | 'md' | 'lg';
export type AnywareModalCloseSource = 'keyboard' | 'overlay' | 'close-button';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * A modal dialog. Traps focus while open, restores it to the previously
 * focused element on close, and closes on Escape or backdrop click unless
 * disabled. Positioned `fixed` relative to the viewport -- not portaled
 * to `document.body`, so an ancestor with `overflow: hidden` or a
 * transform can still clip it.
 */
@Component({
  tag: 'anyware-modal',
  styleUrl: 'anyware-modal.css',
  shadow: true,
})
export class AnywareModal {
  @Element() el!: HTMLElement;

  /** Whether the modal is visible. */
  @Prop({ mutable: true, reflect: true }) open = false;

  /** Accessible name. Only needed if no `header` slot content is provided. */
  @Prop() label?: string;

  /** Size of the dialog panel. */
  @Prop({ reflect: true }) size: AnywareModalSize = 'md';

  /** Closes the modal when Escape is pressed. */
  @Prop() closeOnEscape = true;

  /** Closes the modal when the backdrop is clicked. */
  @Prop() closeOnOutsideClick = true;

  /** Fired before the modal closes. Call `event.preventDefault()` to stop it. */
  @Event({ cancelable: true }) anywareRequestClose!: EventEmitter<{
    source: AnywareModalCloseSource;
  }>;

  @Event() anywareShow!: EventEmitter<void>;
  @Event() anywareHide!: EventEmitter<void>;

  private panel?: HTMLDivElement;
  private previouslyFocused?: HTMLElement | null;
  private previousBodyOverflow = '';

  @Watch('open')
  handleOpenChange(open: boolean) {
    if (open) {
      this.previouslyFocused = document.activeElement as HTMLElement | null;
      this.previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', this.handleKeydown);
      this.anywareShow.emit();
      requestAnimationFrame(() => this.panel?.focus());
    } else {
      document.body.style.overflow = this.previousBodyOverflow;
      document.removeEventListener('keydown', this.handleKeydown);
      this.anywareHide.emit();
      this.previouslyFocused?.focus?.();
    }
  }

  disconnectedCallback() {
    document.removeEventListener('keydown', this.handleKeydown);
    if (this.open) {
      document.body.style.overflow = this.previousBodyOverflow;
    }
  }

  /** Opens the modal. */
  @Method()
  async show() {
    this.open = true;
  }

  /** Closes the modal directly, without firing `anywareRequestClose`. */
  @Method()
  async hide() {
    this.open = false;
  }

  private requestClose(source: AnywareModalCloseSource) {
    const event = this.anywareRequestClose.emit({ source });
    if (!event.defaultPrevented) {
      this.open = false;
    }
  }

  private handleKeydown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && this.closeOnEscape) {
      this.requestClose('keyboard');
      return;
    }
    if (ev.key === 'Tab') {
      this.trapFocus(ev);
    }
  };

  private trapFocus(ev: KeyboardEvent) {
    const focusable = this.getFocusable();
    if (focusable.length === 0) {
      ev.preventDefault();
      this.panel?.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = this.el.shadowRoot?.activeElement ?? document.activeElement;

    if (ev.shiftKey && active === first) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && active === last) {
      ev.preventDefault();
      first.focus();
    } else if (!focusable.includes(active as HTMLElement)) {
      ev.preventDefault();
      first.focus();
    }
  }

  /**
   * Focusable elements in template order: header slot content, the close
   * button, body slot content, then footer slot content. Built explicitly
   * rather than generically, since we control the fixed shadow template.
   */
  private getFocusable(): HTMLElement[] {
    const root = this.el.shadowRoot;
    if (!root) return [];

    const fromSlot = (name: string | null) => {
      const selector = name ? `slot[name="${name}"]` : 'slot:not([name])';
      const slot = root.querySelector(selector) as HTMLSlotElement | null;
      if (!slot) return [];
      return slot
        .assignedElements({ flatten: true })
        .flatMap((node) => [
          node,
          ...Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)),
        ])
        .filter(
          (node): node is HTMLElement =>
            node instanceof HTMLElement && node.matches(FOCUSABLE_SELECTOR),
        );
    };

    const closeButton = root.querySelector('.close') as HTMLElement | null;

    return [
      ...fromSlot('header'),
      ...(closeButton ? [closeButton] : []),
      ...fromSlot(null),
      ...fromSlot('footer'),
    ];
  }

  private handleOverlayClick = () => {
    if (this.closeOnOutsideClick) {
      this.requestClose('overlay');
    }
  };

  render() {
    if (!this.open) {
      return <Host style={{ display: 'none' }}></Host>;
    }

    return (
      <Host>
        <div class="overlay" part="overlay" onClick={this.handleOverlayClick}>
          <div
            class="panel"
            part="panel"
            role="dialog"
            aria-modal="true"
            aria-label={this.label || undefined}
            tabIndex={-1}
            ref={(el) => (this.panel = el)}
            onClick={(ev) => ev.stopPropagation()}
          >
            <div class="header" part="header">
              <slot name="header"></slot>
              <button
                class="close"
                part="close-button"
                aria-label="Close"
                onClick={() => this.requestClose('close-button')}
              >
                ✕
              </button>
            </div>
            <div class="body" part="body">
              <slot></slot>
            </div>
            <div class="footer" part="footer">
              <slot name="footer"></slot>
            </div>
          </div>
        </div>
      </Host>
    );
  }
}
