import {
  Component,
  Host,
  h,
  Prop,
  Event,
  EventEmitter,
  Method,
  Watch,
} from '@stencil/core';

export type AnywareToastVariant = 'info' | 'success' | 'warning' | 'danger';

/**
 * A single dismissible notification. Auto-dismisses after `duration` ms
 * (0 disables auto-dismiss); the timer pauses on hover or keyboard
 * focus so users have time to read or act. Not self-positioned --
 * place instances inside your own fixed-position stacking container to
 * show more than one at a time; that's an app-level layout concern,
 * not something this primitive owns.
 */
@Component({
  tag: 'anyware-toast',
  styleUrl: 'anyware-toast.css',
  shadow: true,
})
export class AnywareToast {
  /** Whether the toast is visible. */
  @Prop({ mutable: true, reflect: true }) open = false;

  @Prop({ reflect: true }) variant: AnywareToastVariant = 'info';

  /** Auto-dismiss delay in ms. 0 disables auto-dismiss. */
  @Prop() duration = 5000;

  /** Shows a close button. */
  @Prop() closable = true;

  @Event() anywareShow!: EventEmitter<void>;
  @Event() anywareHide!: EventEmitter<void>;

  private timeoutId?: number;
  private remaining = 0;
  private timerStart = 0;

  componentDidLoad() {
    // @Watch only fires on changes after mount, not for the initial
    // value set via markup (e.g. `<anyware-toast open>`), so a toast
    // that starts open needs its timer kicked off explicitly here.
    if (this.open) {
      this.handleOpenChange(true);
    }
  }

  @Watch('open')
  handleOpenChange(open: boolean) {
    if (open) {
      this.anywareShow.emit();
      this.startTimer();
    } else {
      this.clearTimer();
      this.anywareHide.emit();
    }
  }

  disconnectedCallback() {
    this.clearTimer();
  }

  /** Shows the toast and (re)starts its auto-dismiss timer. */
  @Method()
  async show() {
    this.open = true;
  }

  /** Hides the toast. */
  @Method()
  async hide() {
    this.open = false;
  }

  private startTimer() {
    this.clearTimer();
    if (!this.duration || this.duration <= 0) return;
    this.remaining = this.duration;
    this.timerStart = Date.now();
    this.timeoutId = window.setTimeout(() => this.hide(), this.remaining);
  }

  private clearTimer() {
    if (this.timeoutId !== undefined) {
      window.clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
  }

  private pauseTimer = () => {
    if (!this.open || this.timeoutId === undefined) return;
    this.remaining -= Date.now() - this.timerStart;
    this.clearTimer();
  };

  private resumeTimer = () => {
    if (!this.open || this.remaining <= 0 || this.timeoutId !== undefined) return;
    this.timerStart = Date.now();
    this.timeoutId = window.setTimeout(() => this.hide(), this.remaining);
  };

  render() {
    const assertive = this.variant === 'danger';
    return (
      <Host>
        <div
          class="toast"
          part="base"
          role={assertive ? 'alert' : 'status'}
          aria-live={assertive ? 'assertive' : 'polite'}
          hidden={!this.open}
          onMouseEnter={this.pauseTimer}
          onMouseLeave={this.resumeTimer}
          onFocusin={this.pauseTimer}
          onFocusout={this.resumeTimer}
        >
          <slot name="icon"></slot>
          <div class="message" part="message">
            <slot></slot>
          </div>
          {this.closable && (
            <button
              class="close"
              part="close-button"
              aria-label="Dismiss notification"
              onClick={() => this.hide()}
            >
              ✕
            </button>
          )}
        </div>
      </Host>
    );
  }
}
