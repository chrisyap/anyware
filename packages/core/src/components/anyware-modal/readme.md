# anyware-modal



<!-- Auto Generated Below -->


## Overview

A modal dialog. Traps focus while open, restores it to the previously
focused element on close, and closes on Escape or backdrop click unless
disabled. Positioned `fixed` relative to the viewport -- not portaled
to `document.body`, so an ancestor with `overflow: hidden` or a
transform can still clip it.

## Properties

| Property              | Attribute                | Description                                                           | Type                   | Default     |
| --------------------- | ------------------------ | --------------------------------------------------------------------- | ---------------------- | ----------- |
| `closeOnEscape`       | `close-on-escape`        | Closes the modal when Escape is pressed.                              | `boolean`              | `true`      |
| `closeOnOutsideClick` | `close-on-outside-click` | Closes the modal when the backdrop is clicked.                        | `boolean`              | `true`      |
| `label`               | `label`                  | Accessible name. Only needed if no `header` slot content is provided. | `string \| undefined`  | `undefined` |
| `open`                | `open`                   | Whether the modal is visible.                                         | `boolean`              | `false`     |
| `size`                | `size`                   | Size of the dialog panel.                                             | `"lg" \| "md" \| "sm"` | `'md'`      |


## Events

| Event                 | Description                                                              | Type                                                |
| --------------------- | ------------------------------------------------------------------------ | --------------------------------------------------- |
| `anywareHide`         |                                                                          | `CustomEvent<void>`                                 |
| `anywareRequestClose` | Fired before the modal closes. Call `event.preventDefault()` to stop it. | `CustomEvent<{ source: AnywareModalCloseSource; }>` |
| `anywareShow`         |                                                                          | `CustomEvent<void>`                                 |


## Methods

### `hide() => Promise<void>`

Closes the modal directly, without firing `anywareRequestClose`.

#### Returns

Type: `Promise<void>`



### `show() => Promise<void>`

Opens the modal.

#### Returns

Type: `Promise<void>`




## Shadow Parts

| Part             | Description |
| ---------------- | ----------- |
| `"body"`         |             |
| `"close-button"` |             |
| `"footer"`       |             |
| `"header"`       |             |
| `"overlay"`      |             |
| `"panel"`        |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
