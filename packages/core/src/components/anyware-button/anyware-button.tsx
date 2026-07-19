import { Component, Host, h, Prop } from '@stencil/core';

export type AnywareButtonVariant = 'primary' | 'secondary' | 'danger';
export type AnywareButtonSize = 'sm' | 'md' | 'lg';

/**
 * A button for triggering actions. Content is provided via the default
 * slot; `start` and `end` slots accept icons or other adornments.
 */
@Component({
  tag: 'anyware-button',
  styleUrl: 'anyware-button.css',
  shadow: true,
})
export class AnywareButton {
  /** Visual style. */
  @Prop({ reflect: true }) variant: AnywareButtonVariant = 'primary';

  /** Size. */
  @Prop({ reflect: true }) size: AnywareButtonSize = 'md';

  /** Native button type, forwarded to the internal `<button>`. */
  @Prop() type: 'button' | 'submit' | 'reset' = 'button';

  /** Disables the button and blocks pointer/keyboard activation. */
  @Prop({ reflect: true }) disabled = false;

  /** Stretches the button to fill its container. */
  @Prop({ reflect: true }) fullWidth = false;

  render() {
    return (
      <Host>
        <button
          class="button"
          part="base"
          type={this.type}
          disabled={this.disabled}
        >
          <slot name="start"></slot>
          <slot></slot>
          <slot name="end"></slot>
        </button>
      </Host>
    );
  }
}
