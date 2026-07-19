import { Component, Host, h, Prop } from '@stencil/core';

export type AnywareCardVariant = 'outlined' | 'elevated';
export type AnywareCardPadding = 'none' | 'sm' | 'md' | 'lg';

/**
 * A container for grouping related content. `header` and `footer` slots
 * are optional; their padding and border collapse in CSS (`:has(slot:not(:empty))`)
 * when nothing is assigned, so no JS is needed to detect empty slots. The
 * default slot is the body.
 */
@Component({
  tag: 'anyware-card',
  styleUrl: 'anyware-card.css',
  shadow: true,
})
export class AnywareCard {
  /** Visual style. */
  @Prop({ reflect: true }) variant: AnywareCardVariant = 'outlined';

  /** Padding applied to header, body, and footer. */
  @Prop({ reflect: true }) padding: AnywareCardPadding = 'md';

  render() {
    return (
      <Host>
        <div class="card" part="base">
          <div class="section header" part="header">
            <slot name="header"></slot>
          </div>
          <div class="section body" part="body">
            <slot></slot>
          </div>
          <div class="section footer" part="footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </Host>
    );
  }
}
