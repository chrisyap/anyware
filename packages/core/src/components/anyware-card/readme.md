# anyware-card



<!-- Auto Generated Below -->


## Overview

A container for grouping related content. `header` and `footer` slots
are optional; their padding and border collapse in CSS (`:has(slot:not(:empty))`)
when nothing is assigned, so no JS is needed to detect empty slots. The
default slot is the body.

## Properties

| Property  | Attribute | Description                                  | Type                             | Default      |
| --------- | --------- | -------------------------------------------- | -------------------------------- | ------------ |
| `padding` | `padding` | Padding applied to header, body, and footer. | `"lg" \| "md" \| "none" \| "sm"` | `'md'`       |
| `variant` | `variant` | Visual style.                                | `"elevated" \| "outlined"`       | `'outlined'` |


## Shadow Parts

| Part       | Description |
| ---------- | ----------- |
| `"base"`   |             |
| `"body"`   |             |
| `"footer"` |             |
| `"header"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
