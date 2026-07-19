import { Component, Host, h, Prop } from '@stencil/core';

export type AnywareBadgeVariant =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger';

/** A small label for status, counts, or categorization. */
@Component({
  tag: 'anyware-badge',
  styleUrl: 'anyware-badge.css',
  shadow: true,
})
export class AnywareBadge {
  @Prop({ reflect: true }) variant: AnywareBadgeVariant = 'neutral';

  /** Fully rounded ends instead of the default small radius. */
  @Prop({ reflect: true }) pill = false;

  render() {
    return (
      <Host>
        <span class="badge" part="base">
          <slot></slot>
        </span>
      </Host>
    );
  }
}
