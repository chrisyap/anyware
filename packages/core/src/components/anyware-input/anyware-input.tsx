import {
  Component,
  Host,
  h,
  Prop,
  Event,
  EventEmitter,
  Element,
  Method,
} from '@stencil/core';

export type AnywareInputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'search'
  | 'tel'
  | 'url';
export type AnywareInputSize = 'sm' | 'md' | 'lg';

/**
 * A text input for forms. `start` and `end` slots accept icons or other
 * adornments. Native `input`/`change` events don't cross the shadow
 * boundary, so this component re-emits them as `anywareInput` /
 * `anywareChange`.
 */
@Component({
  tag: 'anyware-input',
  styleUrl: 'anyware-input.css',
  shadow: true,
})
export class AnywareInput {
  @Element() el!: HTMLElement;
  private nativeInput?: HTMLInputElement;

  /** Native input type. */
  @Prop() type: AnywareInputType = 'text';

  /** Current value. */
  @Prop({ mutable: true }) value = '';

  /** Visible label. Associated with the input via a scoped `for`/`id` pair. */
  @Prop() label?: string;

  @Prop() name?: string;
  @Prop() placeholder?: string;

  /** Size. */
  @Prop({ reflect: true }) size: AnywareInputSize = 'md';

  @Prop({ reflect: true }) disabled = false;
  @Prop({ reflect: true }) readonly = false;
  @Prop({ reflect: true }) required = false;

  /** Marks the input as invalid and sets `aria-invalid`. */
  @Prop({ reflect: true }) invalid = false;

  /** Emitted on every keystroke, with the current value. */
  @Event() anywareInput!: EventEmitter<string>;

  /** Emitted when the value is committed (native `change`). */
  @Event() anywareChange!: EventEmitter<string>;

  @Event() anywareFocus!: EventEmitter<void>;
  @Event() anywareBlur!: EventEmitter<void>;

  /** Focuses the internal input. */
  @Method()
  async setFocus() {
    this.nativeInput?.focus();
  }

  private handleInput = (ev: Event) => {
    this.value = (ev.target as HTMLInputElement).value;
    this.anywareInput.emit(this.value);
  };

  private handleChange = (ev: Event) => {
    this.value = (ev.target as HTMLInputElement).value;
    this.anywareChange.emit(this.value);
  };

  private handleFocus = () => this.anywareFocus.emit();
  private handleBlur = () => this.anywareBlur.emit();

  render() {
    return (
      <Host>
        <div class="field">
          {this.label && (
            <label class="label" htmlFor="input">
              {this.label}
            </label>
          )}
          <div class="control" part="control">
            <slot name="start"></slot>
            <input
              id="input"
              class="input"
              part="input"
              type={this.type}
              name={this.name}
              placeholder={this.placeholder}
              value={this.value}
              disabled={this.disabled}
              readOnly={this.readonly}
              required={this.required}
              aria-invalid={this.invalid ? 'true' : undefined}
              onInput={this.handleInput}
              onChange={this.handleChange}
              onFocus={this.handleFocus}
              onBlur={this.handleBlur}
              ref={(el) => (this.nativeInput = el)}
            />
            <slot name="end"></slot>
          </div>
        </div>
      </Host>
    );
  }
}
