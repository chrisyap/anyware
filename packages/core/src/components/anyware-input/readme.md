# anyware-input



<!-- Auto Generated Below -->


## Overview

A text input for forms. `start` and `end` slots accept icons or other
adornments. Native `input`/`change` events don't cross the shadow
boundary, so this component re-emits them as `anywareInput` /
`anywareChange`.

## Properties

| Property      | Attribute     | Description                                                            | Type                                                                        | Default     |
| ------------- | ------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------- | ----------- |
| `disabled`    | `disabled`    |                                                                        | `boolean`                                                                   | `false`     |
| `invalid`     | `invalid`     | Marks the input as invalid and sets `aria-invalid`.                    | `boolean`                                                                   | `false`     |
| `label`       | `label`       | Visible label. Associated with the input via a scoped `for`/`id` pair. | `string \| undefined`                                                       | `undefined` |
| `name`        | `name`        |                                                                        | `string \| undefined`                                                       | `undefined` |
| `placeholder` | `placeholder` |                                                                        | `string \| undefined`                                                       | `undefined` |
| `readonly`    | `readonly`    |                                                                        | `boolean`                                                                   | `false`     |
| `required`    | `required`    |                                                                        | `boolean`                                                                   | `false`     |
| `size`        | `size`        | Size.                                                                  | `"lg" \| "md" \| "sm"`                                                      | `'md'`      |
| `type`        | `type`        | Native input type.                                                     | `"email" \| "number" \| "password" \| "search" \| "tel" \| "text" \| "url"` | `'text'`    |
| `value`       | `value`       | Current value.                                                         | `string`                                                                    | `''`        |


## Events

| Event           | Description                                            | Type                  |
| --------------- | ------------------------------------------------------ | --------------------- |
| `anywareBlur`   |                                                        | `CustomEvent<void>`   |
| `anywareChange` | Emitted when the value is committed (native `change`). | `CustomEvent<string>` |
| `anywareFocus`  |                                                        | `CustomEvent<void>`   |
| `anywareInput`  | Emitted on every keystroke, with the current value.    | `CustomEvent<string>` |


## Methods

### `setFocus() => Promise<void>`

Focuses the internal input.

#### Returns

Type: `Promise<void>`




## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"control"` |             |
| `"input"`   |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
