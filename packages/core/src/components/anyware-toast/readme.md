# anyware-toast



<!-- Auto Generated Below -->


## Overview

A single dismissible notification. Auto-dismisses after `duration` ms
(0 disables auto-dismiss); the timer pauses on hover or keyboard
focus so users have time to read or act. Not self-positioned --
place instances inside your own fixed-position stacking container to
show more than one at a time; that's an app-level layout concern,
not something this primitive owns.

## Properties

| Property   | Attribute  | Description                                        | Type                                           | Default  |
| ---------- | ---------- | -------------------------------------------------- | ---------------------------------------------- | -------- |
| `closable` | `closable` | Shows a close button.                              | `boolean`                                      | `true`   |
| `duration` | `duration` | Auto-dismiss delay in ms. 0 disables auto-dismiss. | `number`                                       | `5000`   |
| `open`     | `open`     | Whether the toast is visible.                      | `boolean`                                      | `false`  |
| `variant`  | `variant`  |                                                    | `"danger" \| "info" \| "success" \| "warning"` | `'info'` |


## Events

| Event         | Description | Type                |
| ------------- | ----------- | ------------------- |
| `anywareHide` |             | `CustomEvent<void>` |
| `anywareShow` |             | `CustomEvent<void>` |


## Methods

### `hide() => Promise<void>`

Hides the toast.

#### Returns

Type: `Promise<void>`



### `show() => Promise<void>`

Shows the toast and (re)starts its auto-dismiss timer.

#### Returns

Type: `Promise<void>`




## Shadow Parts

| Part             | Description |
| ---------------- | ----------- |
| `"base"`         |             |
| `"close-button"` |             |
| `"message"`      |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
