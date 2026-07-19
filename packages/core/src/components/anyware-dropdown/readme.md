# anyware-dropdown



<!-- Auto Generated Below -->


## Overview

A trigger + menu dropdown. The `trigger` slot holds any focusable
element (typically a button); the default slot holds menu items as
plain elements -- this component enhances them in place (`role`,
roving `tabindex`, disabled state) rather than requiring a dedicated
item component. Arrow keys navigate, Enter/Space activates, Escape
closes and returns focus to the trigger.

`aria-controls` linking trigger to menu is intentionally omitted:
IDREF attributes don't reliably resolve across shadow boundaries.

## Properties

| Property        | Attribute         | Description                                | Type                                                         | Default          |
| --------------- | ----------------- | ------------------------------------------ | ------------------------------------------------------------ | ---------------- |
| `closeOnSelect` | `close-on-select` | Closes the menu after an item is selected. | `boolean`                                                    | `true`           |
| `open`          | `open`            | Whether the menu is visible.               | `boolean`                                                    | `false`          |
| `placement`     | `placement`       | Menu position relative to the trigger.     | `"bottom-end" \| "bottom-start" \| "top-end" \| "top-start"` | `'bottom-start'` |


## Events

| Event           | Description | Type                                  |
| --------------- | ----------- | ------------------------------------- |
| `anywareHide`   |             | `CustomEvent<void>`                   |
| `anywareSelect` |             | `CustomEvent<{ item: HTMLElement; }>` |
| `anywareShow`   |             | `CustomEvent<void>`                   |


## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"menu"`    |             |
| `"trigger"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
