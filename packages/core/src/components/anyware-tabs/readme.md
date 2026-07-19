# anyware-tabs



<!-- Auto Generated Below -->


## Overview

Tabs. `tab` slot holds trigger elements, `panel` slot holds the
corresponding content -- each pair is matched by a shared `data-tab`
attribute (e.g. `<button slot="tab" data-tab="profile">` pairs with
`<div slot="panel" data-tab="profile">`). Elements are enhanced in
place rather than requiring dedicated Tab/TabPanel components.
Arrow keys move and activate (automatic activation); Home/End jump
to the first/last enabled tab.

## Properties

| Property      | Attribute     | Description                                                   | Type                         | Default        |
| ------------- | ------------- | ------------------------------------------------------------- | ---------------------------- | -------------- |
| `orientation` | `orientation` |                                                               | `"horizontal" \| "vertical"` | `'horizontal'` |
| `value`       | `value`       | The active tab's `data-tab` value. Defaults to the first tab. | `string \| undefined`        | `undefined`    |


## Events

| Event              | Description | Type                              |
| ------------------ | ----------- | --------------------------------- |
| `anywareTabChange` |             | `CustomEvent<{ value: string; }>` |


## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"base"`    |             |
| `"panels"`  |             |
| `"tablist"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
