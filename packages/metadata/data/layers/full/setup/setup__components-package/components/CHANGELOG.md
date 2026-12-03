# Changelog

## 3.34.0

### Minor Changes

- [#1436](https://github.com/synergy-design-system/synergy-design-system/pull/1436) [`5977fee`](https://github.com/synergy-design-system/synergy-design-system/commit/5977fee7e9dbd8cc3b1044e2840c32a1e0a0bc8e) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-12-03
  
  feat: ✨ Add icon data URL helper `getIconDataURL` for charts ([#1372](https://github.com/synergy-design-system/synergy-design-system/issues/1372))

### Patch Changes

- Updated dependencies []:
  - @synergy-design-system/tokens@3.34.0

## 3.33.2

### Patch Changes

- [#1430](https://github.com/synergy-design-system/synergy-design-system/pull/1430) [`c231439`](https://github.com/synergy-design-system/synergy-design-system/commit/c231439358e2a4d1eabacad222d710824612c424) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-11-23
  
  fix: 🐛 dependency updates sprint 82 ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))
- Updated dependencies [[`c231439`](https://github.com/synergy-design-system/synergy-design-system/commit/c231439358e2a4d1eabacad222d710824612c424)]:
  - @synergy-design-system/tokens@3.33.2

## 3.33.1

### Patch Changes

- [#1429](https://github.com/synergy-design-system/synergy-design-system/pull/1429) [`239360c`](https://github.com/synergy-design-system/synergy-design-system/commit/239360c02bdff1d63f79195f0ff40dc87d0e5404) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-11-23
  
  fix: 🐛 New fixes for `<syn-select/>` and `<syn-combobox/>`([#1416](https://github.com/synergy-design-system/synergy-design-system/issues/1416)) ([#1415](https://github.com/synergy-design-system/synergy-design-system/issues/1415))
  
  **Fixes**
  - [#1416](https://github.com/synergy-design-system/synergy-design-system/issues/1416): Match syn-optgroup prefix and suffix icon sizes to child options in small and large syn-select / syn-combobox
  - [#1415](https://github.com/synergy-design-system/synergy-design-system/issues/1415): Hide the caret in the syn-select value in newer Chrome and Firefox versions
- Updated dependencies []:
  - @synergy-design-system/tokens@3.33.1

## 3.33.0

### Minor Changes

- [#1424](https://github.com/synergy-design-system/synergy-design-system/pull/1424) [`1d5808f`](https://github.com/synergy-design-system/synergy-design-system/commit/1d5808f465e2282223f8a51ee3ec9d09e3c5ec06) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-11-19
  
  feat: ✨ Adds bullet chart support to <syn-chart> ([#1213](https://github.com/synergy-design-system/synergy-design-system/issues/1213))
  
  **Features**
  - This release adds support for bullet charts via `synBullet` in `<syn-chart>` and adds a new preset function `seriesBullet`.
  - Add item tooltip support for `synSegment` and `synDonut` charts

### Patch Changes

- Updated dependencies [[`1d5808f`](https://github.com/synergy-design-system/synergy-design-system/commit/1d5808f465e2282223f8a51ee3ec9d09e3c5ec06)]:
  - @synergy-design-system/tokens@3.33.0

## 3.32.1

### Patch Changes

- [#1408](https://github.com/synergy-design-system/synergy-design-system/pull/1408) [`3b54f0f`](https://github.com/synergy-design-system/synergy-design-system/commit/3b54f0ff6b141492454300afcce5c71d02e2c19b) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-11-04
  
  fix: 🐛 package updates sprint 81 ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))
- Updated dependencies [[`3b54f0f`](https://github.com/synergy-design-system/synergy-design-system/commit/3b54f0ff6b141492454300afcce5c71d02e2c19b)]:
  - @synergy-design-system/tokens@3.32.1

## 3.32.0

### Minor Changes

- [#1405](https://github.com/synergy-design-system/synergy-design-system/pull/1405) [`48eb9f9`](https://github.com/synergy-design-system/synergy-design-system/commit/48eb9f9c8d67a11da0874701fb43ee1eabb20820) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-11-03
  
  feat: ✨ Adds histogram chart support to <syn-chart> ([#1357](https://github.com/synergy-design-system/synergy-design-system/issues/1357))
  
  This release adds support for histogram chart in `<syn-chart>` and adds a new preset function `seriesHistogram`

### Patch Changes

- Updated dependencies [[`48eb9f9`](https://github.com/synergy-design-system/synergy-design-system/commit/48eb9f9c8d67a11da0874701fb43ee1eabb20820)]:
  - @synergy-design-system/tokens@3.32.0

## 3.31.0

### Minor Changes

- [#1403](https://github.com/synergy-design-system/synergy-design-system/pull/1403) [`f8ca9dd`](https://github.com/synergy-design-system/synergy-design-system/commit/f8ca9dd19217d848bcfc5f8c04d65392410f1242) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-11-03
  
  feat: ✨ Adds area chart support to <syn-chart> ([#1219](https://github.com/synergy-design-system/synergy-design-system/issues/1219))
  
  This release adds support for area and area range charts in `<syn-chart>` and adapts the Synergy styling for ECharts `markArea`, `markLine`, and `markPoint` annotations.
  
  The chart configuration API now includes two new presets:
  
  - `seriesArea` appends area series, while allowing individual series options to override the defaults.
  - `seriesAreaRange` appends a filled range between lower and upper values using two stacked line series. It supports shared series options and formats tooltip values as the original range.
  
  Bugfixes:
  - The chart now applies the correct Synergy styling when initialized with the dark theme
  - Fixes hollow line symbols (such as `emptyCircle`) so their inner fill uses the active theme color instead of remaining white in dark mode

### Patch Changes

- Updated dependencies [[`f8ca9dd`](https://github.com/synergy-design-system/synergy-design-system/commit/f8ca9dd19217d848bcfc5f8c04d65392410f1242)]:
  - @synergy-design-system/tokens@3.31.0

## 3.30.0

### Minor Changes

- [#1401](https://github.com/synergy-design-system/synergy-design-system/pull/1401) [`79ca10c`](https://github.com/synergy-design-system/synergy-design-system/commit/79ca10c162ccfaa471bbfb518ae9a7bdfd83c905) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-10-27
  
  feat: ✨ Adds bar series support to <syn-chart> ([#1212](https://github.com/synergy-design-system/synergy-design-system/issues/1212))
  
  This release adds support for the `bar` series type in `<syn-chart>` to create single, grouped, and stacked bar charts.
  
  The chart configuration API now includes two new presets:
  
  - `seriesBar` appends bar series while preserving individual series options for single and grouped bar charts.
  - `seriesBarStacked` appends stacked bar series with a shared stack name and recommendations like borders and label defaults. Optional `stackName` and `orientation` settings customize the stack grouping and label placement. Individual series options override the defaults.

### Patch Changes

- Updated dependencies [[`79ca10c`](https://github.com/synergy-design-system/synergy-design-system/commit/79ca10c162ccfaa471bbfb518ae9a7bdfd83c905)]:
  - @synergy-design-system/tokens@3.30.0

## 3.29.1

### Patch Changes

- [#1402](https://github.com/synergy-design-system/synergy-design-system/pull/1402) [`749e1c2`](https://github.com/synergy-design-system/synergy-design-system/commit/749e1c2a6d69dfe29be0d649b2ae8e8eda89136e) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-10-26
  
  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))
  
  This release upgrades all package dependencies to their latest stable versions.
- Updated dependencies [[`749e1c2`](https://github.com/synergy-design-system/synergy-design-system/commit/749e1c2a6d69dfe29be0d649b2ae8e8eda89136e)]:
  - @synergy-design-system/tokens@3.29.1

## 3.29.0

### Minor Changes

- [#1400](https://github.com/synergy-design-system/synergy-design-system/pull/1400) [`1e73b72`](https://github.com/synergy-design-system/synergy-design-system/commit/1e73b720d16196fa5cf4308c9d0f1b21b839df21) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-10-13

  feat: ✨ Add new part `tag-limit` to `syn-combobox` and `syn-select` ([#1399](https://github.com/synergy-design-system/synergy-design-system/issues/1399))

  This release adds the ability to style the tag limit item that is displayed when using either `syn-combobox` and `syn-select` in `multiple` mode and the amount of selections overflows the provided `maxOptionsVisible`. The `tag-limit` item now also exports the already available `tag` part, making it easier to style all displayed tags. It also provides access to the `syn-tag` components inner parts.

### Patch Changes

- Updated dependencies []:
  - @synergy-design-system/tokens@3.29.0

## 3.28.0

### Minor Changes

- [#1366](https://github.com/synergy-design-system/synergy-design-system/pull/1366) [`8e87307`](https://github.com/synergy-design-system/synergy-design-system/commit/8e87307ed8688155e2927639f4dd7a8964cb385c) Thanks [@klaarseSICKAG](https://github.com/klaarseSICKAG)! - Released on: 2026-10-07

  feat: ✨ Adds segment series support to <syn-chart> ([#1355](https://github.com/synergy-design-system/synergy-design-system/issues/1355))

  This release introduces the new chart series type 'synSegment' and extends the chart configuration API with new presets seriesSegment

### Patch Changes

- Updated dependencies [[`8e87307`](https://github.com/synergy-design-system/synergy-design-system/commit/8e87307ed8688155e2927639f4dd7a8964cb385c)]:
  - @synergy-design-system/tokens@3.28.0

## 3.27.0

### Minor Changes

- [#1395](https://github.com/synergy-design-system/synergy-design-system/pull/1395) [`c200c20`](https://github.com/synergy-design-system/synergy-design-system/commit/c200c2004a7884f4b6f9c10d84c0f52666252b8f) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-10-05

  feat: ✨ New features and fixes for `<syn-combobox>` and `<syn-select>` ([#1394](https://github.com/synergy-design-system/synergy-design-system/issues/1394))

  This release adds various smaller adjustments and features to the `<syn-combobox>` and `<syn-select>` components:

  **Features**:

  - [#1239](https://github.com/synergy-design-system/synergy-design-system/issues/1239): Filtering can now use string values (e.g. `contains` or `none`). This is also included in the default settings.
  - [#1371](https://github.com/synergy-design-system/synergy-design-system/issues/1371): Added a custom event that is emitted when the bottom of the scroll list is reached. This makes it possible to create endless scrolling with `<syn-combobox>` and `<syn-select>`.

  **Fixes**:

  - [#1391](https://github.com/synergy-design-system/synergy-design-system/issues/1391): Fixed an issue where `<syn-combobox>` would still show the `clear` icon in an empty combobox after resetting the value and with an empty search field.
  - [#1391](https://github.com/synergy-design-system/synergy-design-system/issues/1391): Fixed an issue with `<syn-combobox>` showing the placeholder attribute when the user has already selected a value.

### Patch Changes

- Updated dependencies [[`c200c20`](https://github.com/synergy-design-system/synergy-design-system/commit/c200c2004a7884f4b6f9c10d84c0f52666252b8f)]:
  - @synergy-design-system/tokens@3.27.0

## 3.26.1

### Patch Changes

- [#1388](https://github.com/synergy-design-system/synergy-design-system/pull/1388) [`023724e`](https://github.com/synergy-design-system/synergy-design-system/commit/023724e04450cd82a7046d34947ff610cdb47289) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-21

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

  This release updates dependencies for all packages.

  It also introduces some changes to Synergies build infrastructure:

  - `pnpm@12` as the default package manager.
  - `NPM Trusted Publishers` for automated releases for better security.

- Updated dependencies [[`023724e`](https://github.com/synergy-design-system/synergy-design-system/commit/023724e04450cd82a7046d34947ff610cdb47289)]:
  - @synergy-design-system/tokens@3.26.1

## 3.26.0

### Minor Changes

- [#1363](https://github.com/synergy-design-system/synergy-design-system/pull/1363) [`b69bc72`](https://github.com/synergy-design-system/synergy-design-system/commit/b69bc72ec441f2697c04011fbee599d8b60669b0) Thanks [@klaarseSICKAG](https://github.com/klaarseSICKAG)! - Released on: 2026-09-21

  feat: ✨ Add donut series support to `<syn-chart>` ([#1356](https://github.com/synergy-design-system/synergy-design-system/issues/1356))

  This release introduces the new chart series type 'synDonut' and extends the chart configuration API with new presets `seriesDonut`

### Patch Changes

- Updated dependencies [[`b69bc72`](https://github.com/synergy-design-system/synergy-design-system/commit/b69bc72ec441f2697c04011fbee599d8b60669b0)]:
  - @synergy-design-system/tokens@3.26.0

## 3.25.0

### Minor Changes

- [#1341](https://github.com/synergy-design-system/synergy-design-system/pull/1341) [`1c5b8b0`](https://github.com/synergy-design-system/synergy-design-system/commit/1c5b8b0495b2315b38bf61f7d1f3b2b452f18df5) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-21

  feat: ✨ vue type only wrappers ([#1340](https://github.com/synergy-design-system/synergy-design-system/issues/1340))

  This release introduces typescript only wrappers in the `@synergy-design-system/vue` package.
  You now get type safety for Synergy Components without using the Vue wrappers components for less bundle size.

### Patch Changes

- Updated dependencies []:
  - @synergy-design-system/tokens@3.25.0

## 3.24.5

### Patch Changes

- [#1387](https://github.com/synergy-design-system/synergy-design-system/pull/1387) [`d4f88d6`](https://github.com/synergy-design-system/synergy-design-system/commit/d4f88d6c197e70fe5f94f328b12ac9a73eca8c7d) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-18

  fix: 🐛 `<syn-progress-ring>` renders twice during render and property updates ([#1328](https://github.com/synergy-design-system/synergy-design-system/issues/1328))

  This release fixes an issue with `<syn-progress-ring>` that triggered multiple render calls when inserting it into the DOM.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.24.5

## 3.24.4

### Patch Changes

- [#1380](https://github.com/synergy-design-system/synergy-design-system/pull/1380) [`2625ba7`](https://github.com/synergy-design-system/synergy-design-system/commit/2625ba7c952c19f4b692a3aaf01e8242de7c9ae0) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-16

  fix: 🐛 `<syn-input>` does not apply the correct width when `noSpinButtons` is provided as property ([#1375](https://github.com/synergy-design-system/synergy-design-system/issues/1375))

  This release fixes an issue that could lead to wrong sizes for `syn-input` when `noSpinButtons` is provided as a property.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.24.4

## 3.24.3

### Patch Changes

- [#1381](https://github.com/synergy-design-system/synergy-design-system/pull/1381) [`b950282`](https://github.com/synergy-design-system/synergy-design-system/commit/b950282c5be52c96419a67734268d5a6f4325547) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-16

  fix: 🐛 `<syn-alert>` may show artifacts when page is zoomed ([#1347](https://github.com/synergy-design-system/synergy-design-system/issues/1347))

  This release fixes an issue with `<syn-alert>` that may show border artifacts when zooming the page.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.24.3

## 3.24.2

### Patch Changes

- [#1374](https://github.com/synergy-design-system/synergy-design-system/pull/1374) [`bab6db5`](https://github.com/synergy-design-system/synergy-design-system/commit/bab6db5ad18e5e17aeb69c74ee3795762102a6f0) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-09-14

  fix: 🐛 `<syn-combobox>` multiple issues ([#1358](https://github.com/synergy-design-system/synergy-design-system/issues/1358), [#1362](https://github.com/synergy-design-system/synergy-design-system/issues/1362))

  This release fixes multiple issues when using `<syn-combobox>`:
  - Keeps the current typed value when restricted options are loaded asynchronously while the user is typing.
  - Prevents automatic selection changes when options are added or updated asynchronously during user input.
  - Prevents the listbox from reopening after selecting an option from dynamically created on-demand options.
  - Shows all partial matches again when opening the combobox after the value was set programmatically.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.24.2

## 3.24.1

### Patch Changes

- [#1376](https://github.com/synergy-design-system/synergy-design-system/pull/1376) [`e9d269d`](https://github.com/synergy-design-system/synergy-design-system/commit/e9d269d9c1cf988d6a6c8d2474c96897af5a354f) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-09-14

  fix: 🐛 dialog with details scroll issue in Chrome ([#1373](https://github.com/synergy-design-system/synergy-design-system/issues/1373))

  - Fixes a Chrome-specific regression where collapsing a details section inside a dialog could leave the content area at its previous expanded height.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.24.1

## 3.24.0

### Minor Changes

- [#1359](https://github.com/synergy-design-system/synergy-design-system/pull/1359) [`23b16cb`](https://github.com/synergy-design-system/synergy-design-system/commit/23b16cb5ba645b48b34b2dbbfe44b4ad9200edd0) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-08-31

  feat: ✨ Adds gauge series support to `<syn-chart>` ([#1352](https://github.com/synergy-design-system/synergy-design-system/issues/1352))

  This release introduces the new chart series type 'synGauge' and extends the chart configuration API with new presets `seriesGauge`

### Patch Changes

- Updated dependencies [[`23b16cb`](https://github.com/synergy-design-system/synergy-design-system/commit/23b16cb5ba645b48b34b2dbbfe44b4ad9200edd0)]:
  - @synergy-design-system/tokens@3.24.0

## 3.23.0

### Minor Changes

- [#1353](https://github.com/synergy-design-system/synergy-design-system/pull/1353) [`2cc1f57`](https://github.com/synergy-design-system/synergy-design-system/commit/2cc1f57be40706d7a02eda06c1042037b6eb6f3d) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-08-25

  feat: ✨ full featured chart axes ([#1238](https://github.com/synergy-design-system/synergy-design-system/issues/1238))

  Added full featured axes theming and usage examples.
  Also added formatter utility functions for specific use cases (e.g. `numberShorthandFormatter` for abbreviation of numbers).

### Patch Changes

- Updated dependencies [[`2cc1f57`](https://github.com/synergy-design-system/synergy-design-system/commit/2cc1f57be40706d7a02eda06c1042037b6eb6f3d)]:
  - @synergy-design-system/tokens@3.23.0

## 3.22.2

### Patch Changes

- [#1350](https://github.com/synergy-design-system/synergy-design-system/pull/1350) [`d7e8c2a`](https://github.com/synergy-design-system/synergy-design-system/commit/d7e8c2a77e6511733330c02f307abc8f7d4ca0b5) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-08-05

  fix: 🐛 Indentation of nested nav-items in side-nav was not shown correctly in newer Chrome versions (>149) ([#1348](https://github.com/synergy-design-system/synergy-design-system/issues/1348))

- Updated dependencies []:
  - @synergy-design-system/tokens@3.22.2

## 3.22.1

### Patch Changes

- [#1349](https://github.com/synergy-design-system/synergy-design-system/pull/1349) [`d918fd6`](https://github.com/synergy-design-system/synergy-design-system/commit/d918fd67909e19ee12f80ef71406aff31a2b4ad1) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-08-04

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

- Updated dependencies [[`d918fd6`](https://github.com/synergy-design-system/synergy-design-system/commit/d918fd67909e19ee12f80ef71406aff31a2b4ad1)]:
  - @synergy-design-system/tokens@3.22.1

## 3.22.0

### Minor Changes

- [#1343](https://github.com/synergy-design-system/synergy-design-system/pull/1343) [`37121ac`](https://github.com/synergy-design-system/synergy-design-system/commit/37121ac3153c4e990e9841d18d83735d840391eb) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-07-31

  feat: ✨ Adds line series support to `<syn-chart>` ([#1218](https://github.com/synergy-design-system/synergy-design-system/issues/1218))

  This release introduces support for line charts and extends the chart configuration API with new presets and improved merge capabilities.

  #### New theming support
  - line charts
  - data zoom control
  - tooltips

  #### Preset API enhancements
  - `seriesLine(...)` for creating line series
  - `tooltipShow(...)` for enabling tooltips

  #### Improved configuration merging

  Enhanced the configuration merge behavior with an optional array merge strategy.

  - Arrays continue to be merged by index by default.
  - `seriesLine(...)` now uses `arrayStrategy: 'append'`, ensuring that new series are appended to the existing series array rather than merged by index.

### Patch Changes

- Updated dependencies [[`37121ac`](https://github.com/synergy-design-system/synergy-design-system/commit/37121ac3153c4e990e9841d18d83735d840391eb)]:
  - @synergy-design-system/tokens@3.22.0

## 3.21.0

### Minor Changes

- [#1331](https://github.com/synergy-design-system/synergy-design-system/pull/1331) [`28e38f9`](https://github.com/synergy-design-system/synergy-design-system/commit/28e38f9eec536ca14b4f1ad597977500bc0d501a) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-24

  feat: ✨ Add new critical and error variants for `<syn-alert>` and `<syn-badge>` ([#1199](https://github.com/synergy-design-system/synergy-design-system/issues/1199))

  This release adds the new `critical` and `error` variants to alerts and badges.
  It also deprecates the `danger` variant. Please use `error` in the future.
  The `danger` variant will still be available in Synergy Version 3, but removed in Synergy 4.

### Patch Changes

- Updated dependencies [[`28e38f9`](https://github.com/synergy-design-system/synergy-design-system/commit/28e38f9eec536ca14b4f1ad597977500bc0d501a)]:
  - @synergy-design-system/tokens@3.21.0

## 3.20.2

### Patch Changes

- [#1333](https://github.com/synergy-design-system/synergy-design-system/pull/1333) [`e3ca473`](https://github.com/synergy-design-system/synergy-design-system/commit/e3ca47322a563a06637e18823d8be7df08346dea) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-21

  fix: 🐛 `<syn-checkbox>` takes too much vertical space ([#1323](https://github.com/synergy-design-system/synergy-design-system/issues/1323))

  Removed an unneeded inner margin that caused `<syn-checkbox>` to use up too much vertical space.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.20.2

## 3.20.1

### Patch Changes

- [#1332](https://github.com/synergy-design-system/synergy-design-system/pull/1332) [`36f8aa3`](https://github.com/synergy-design-system/synergy-design-system/commit/36f8aa38e885aece229481a161e01021bbdcf367) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-21

  fix: 🐛 `<syn-radio-button>` uses wrong spacings between items ([#1318](https://github.com/synergy-design-system/synergy-design-system/issues/1318))

  This release fixes an issue with `<syn-radio-button>` that used incorrect spacing values for all sizes.

- Updated dependencies [[`36f8aa3`](https://github.com/synergy-design-system/synergy-design-system/commit/36f8aa38e885aece229481a161e01021bbdcf367)]:
  - @synergy-design-system/tokens@3.20.1

## 3.20.0

### Minor Changes

- [#1319](https://github.com/synergy-design-system/synergy-design-system/pull/1319) [`977fd96`](https://github.com/synergy-design-system/synergy-design-system/commit/977fd96cd3ee302c05df6c838c57b23efa7ead29) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-07-21

  feat: ✨ Adds a Synergy-styled chart legend and a legend preset helper ([#1204](https://github.com/synergy-design-system/synergy-design-system/issues/1204))
  - The _legendShow_ preset helper makes it easier to show and position the legend.
  - The config merge behavior has been updated: arrays are no longer fully replaced by the latest value. For example, a _series_ array is now merged by index instead of being overwritten.

### Patch Changes

- Updated dependencies [[`977fd96`](https://github.com/synergy-design-system/synergy-design-system/commit/977fd96cd3ee302c05df6c838c57b23efa7ead29)]:
  - @synergy-design-system/tokens@3.20.0

## 3.19.0

### Minor Changes

- [#1327](https://github.com/synergy-design-system/synergy-design-system/pull/1327) [`d660ae7`](https://github.com/synergy-design-system/synergy-design-system/commit/d660ae710f3ba94eda2263f1c3af71695e317b58) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-21

  feat: ✨ Enable support for Angular 22 ([#1326](https://github.com/synergy-design-system/synergy-design-system/issues/1326))

  This release adds support for `angular` version 22. It also updates typescript to version 6 for all packages.

### Patch Changes

- Updated dependencies [[`d660ae7`](https://github.com/synergy-design-system/synergy-design-system/commit/d660ae710f3ba94eda2263f1c3af71695e317b58)]:
  - @synergy-design-system/tokens@3.19.0

## 3.18.0

### Minor Changes

- [#1314](https://github.com/synergy-design-system/synergy-design-system/pull/1314) [`e65eb05`](https://github.com/synergy-design-system/synergy-design-system/commit/e65eb057c399592b7c9e993158c80e6ccca2fe88) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-16

  feat: ✨ syn-fieldset, syn-checkbox-group ([#794](https://github.com/synergy-design-system/synergy-design-system/issues/794))

  #### `<syn-fieldset>`

  Adds a new `<syn-fieldset>` component for grouping related form controls with semantic markup and accessibility support.

  #### `<syn-radio-group>`

  Adds a new property `layout` to `<syn-radio-group>`. This can be used to display slotted `<syn-radio>` elements horizontally.

  #### `<syn-checkbox-group>`

  Adds a new `<syn-checkbox-group>` component for grouping related checkboxes with semantic markup.

### Patch Changes

- Updated dependencies [[`e65eb05`](https://github.com/synergy-design-system/synergy-design-system/commit/e65eb057c399592b7c9e993158c80e6ccca2fe88)]:
  - @synergy-design-system/tokens@3.18.0

## 3.17.0

### Minor Changes

- [#1231](https://github.com/synergy-design-system/synergy-design-system/pull/1231) [`8a6cbf7`](https://github.com/synergy-design-system/synergy-design-system/commit/8a6cbf78fe5236b691815edfad12b34659937df9) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-30

  feat: ✨ `<syn-radio-button>` ([#1140](https://github.com/synergy-design-system/synergy-design-system/issues/1140))

  This release adds the new `<syn-radio-button>` component for single-selection controls with a more prominent, button-like appearance.

  Use `<syn-radio>` for classic form input patterns, and `<syn-radio-button>` when the same behavior should feel more like an immediate mode, view, or option switch.

### Patch Changes

- Updated dependencies [[`8a6cbf7`](https://github.com/synergy-design-system/synergy-design-system/commit/8a6cbf78fe5236b691815edfad12b34659937df9)]:
  - @synergy-design-system/tokens@3.17.0

## 3.16.0

### Minor Changes

- [#1291](https://github.com/synergy-design-system/synergy-design-system/pull/1291) [`363595e`](https://github.com/synergy-design-system/synergy-design-system/commit/363595ea1fde8baad6e11d69365732aa9f547c10) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-06-24

  feat: ✨ chart axes mvp ([#1203](https://github.com/synergy-design-system/synergy-design-system/issues/1203))

  This release introduces the first chart axis MVP for syn-chart.

  New features:
  - Adds and registers a Synergy ECharts light theme as default for syn-chart.
  - Provides a config callback API with preset methods like `axesShowSplitLines()`, `axesAddXLabelIcons()`, and `axesHideLabels()` as an alternative to raw ECharts configuration objects for the _config_ property. These methods support both method chaining and sequential calling patterns for maximum flexibility.

### Patch Changes

- Updated dependencies [[`363595e`](https://github.com/synergy-design-system/synergy-design-system/commit/363595ea1fde8baad6e11d69365732aa9f547c10)]:
  - @synergy-design-system/tokens@3.16.0

## 3.15.7

### Patch Changes

- [#1313](https://github.com/synergy-design-system/synergy-design-system/pull/1313) [`89a2022`](https://github.com/synergy-design-system/synergy-design-system/commit/89a2022e49b8f7aad3469ac392e5e5601b7238e8) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-24

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

- Updated dependencies [[`89a2022`](https://github.com/synergy-design-system/synergy-design-system/commit/89a2022e49b8f7aad3469ac392e5e5601b7238e8)]:
  - @synergy-design-system/tokens@3.15.7

## 3.15.6

### Patch Changes

- [#1302](https://github.com/synergy-design-system/synergy-design-system/pull/1302) [`77a02c1`](https://github.com/synergy-design-system/synergy-design-system/commit/77a02c15b4d9310dbb24ea945629c83a7a2e4e16) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-22

  fix: 🐛 Components should use correct headline styles ([#1290](https://github.com/synergy-design-system/synergy-design-system/issues/1290))

  This release fixes multiple typographic issues for headers in the following components:
  - `<syn-card>`
  - `<syn-dialog>`
  - `<syn-drawer>`
  - `<syn-header>`

- Updated dependencies []:
  - @synergy-design-system/tokens@3.15.6

## 3.15.5

### Patch Changes

- [#1306](https://github.com/synergy-design-system/synergy-design-system/pull/1306) [`b4494ba`](https://github.com/synergy-design-system/synergy-design-system/commit/b4494ba1bcaf1016c83bc03c44b1ece17b8a194a) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-06-16

  fix: 🐛 Focus Issues with new Chromium version ([#1304](https://github.com/synergy-design-system/synergy-design-system/issues/1304))

  This release fixes focus-related issues caused by changes in newer Chromium versions.
  Affected were `<syn-select />` and `<syn-dropdown />` in combination with `<syn-dialog />` or `<syn-drawer />`

- Updated dependencies []:
  - @synergy-design-system/tokens@3.15.5

## 3.15.4

### Patch Changes

- [#1294](https://github.com/synergy-design-system/synergy-design-system/pull/1294) [`7dd08e1`](https://github.com/synergy-design-system/synergy-design-system/commit/7dd08e1f2dc1cd9ca93fd0a3e0f2795677dec5d3) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-10

  fix: 🐛 `<syn-dialog>` Font looks blurry when the prevent close animation is run ([#1285](https://github.com/synergy-design-system/synergy-design-system/issues/1285))

  Fixes an issue introduced with [Synergy@3.11.1](https://synergy-design-system.github.io/?path=/docs/packages-components-changelog--docs#3111) that could lead to text looking blurry in `<syn-dialog>` in Chromium based browsers.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.15.4

## 3.15.3

### Patch Changes

- [#1298](https://github.com/synergy-design-system/synergy-design-system/pull/1298) [`49e5b92`](https://github.com/synergy-design-system/synergy-design-system/commit/49e5b92f06c0600c5e8612834cb34e0f7c2a474a) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-08

  fix: 🐛 `<syn-select>` and `<syn-dropdown>` not opening correctly when slotted in `<syn-dialog>` or `<syn-drawer>` ([#1297](https://github.com/synergy-design-system/synergy-design-system/issues/1297))

  This release fixes an issue with multiple Synergy components automatically closing when opened in a `<syn-dialog>` or `<syn-drawer>` element in Chromium based browsers. This happens because Chromium now uses a more aggressive method of checking the active focused element when using `popover`.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.15.3

## 3.15.2

### Patch Changes

- [#1293](https://github.com/synergy-design-system/synergy-design-system/pull/1293) [`513e931`](https://github.com/synergy-design-system/synergy-design-system/commit/513e931c88a46e1e71a3a4d8ca7ac3c3a85b2189) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-03

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

- Updated dependencies [[`513e931`](https://github.com/synergy-design-system/synergy-design-system/commit/513e931c88a46e1e71a3a4d8ca7ac3c3a85b2189)]:
  - @synergy-design-system/tokens@3.15.2

## 3.15.1

### Patch Changes

- [#1296](https://github.com/synergy-design-system/synergy-design-system/pull/1296) [`4fdb69a`](https://github.com/synergy-design-system/synergy-design-system/commit/4fdb69aec5ddb0ddfa76a948c87eaf84be6fd670) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-03

  fix: 🐛 `<syn-menu>` multiple issues ([#1295](https://github.com/synergy-design-system/synergy-design-system/issues/1295))

  This release fixes multiple issues when using `<syn-menu>`:
  - submenus no longer stay open when leaving the browser window ([#882](https://github.com/synergy-design-system/synergy-design-system/issues/882))
  - `<syn-menu-item>` wrapped in tooltip can now be used reliably (including navigation and selection) ([#1162](https://github.com/synergy-design-system/synergy-design-system/issues/1162))
  - `<syn-menu-item>` no longer steals focus on hover ([#1286](https://github.com/synergy-design-system/synergy-design-system/issues/1286))

- Updated dependencies []:
  - @synergy-design-system/tokens@3.15.1

## 3.15.0

### Minor Changes

- [#1271](https://github.com/synergy-design-system/synergy-design-system/pull/1271) [`74917ea`](https://github.com/synergy-design-system/synergy-design-system/commit/74917ea30e2d26780202c382c7f157c63e3833ef) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-05-28

  feat: ✨ `<syn-chart>` ([#1205](https://github.com/synergy-design-system/synergy-design-system/issues/1205))

  This release adds an experimental MVP for the new `<syn-chart>` component for data visualization based on [Apache ECharts](https://echarts.apache.org).
  It is available for Web Component, React, Angular and Vue

  > ⚠️ **Experimental:** The API or behavior may change in future releases without a major version bump.

### Patch Changes

- Updated dependencies [[`74917ea`](https://github.com/synergy-design-system/synergy-design-system/commit/74917ea30e2d26780202c382c7f157c63e3833ef)]:
  - @synergy-design-system/tokens@3.15.0

## 3.14.0

### Minor Changes

- [#1276](https://github.com/synergy-design-system/synergy-design-system/pull/1276) [`a6b68f2`](https://github.com/synergy-design-system/synergy-design-system/commit/a6b68f2126ee0c63f2e9f5a91d96e97c2486e3c9) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-05-21

  feat: ✨ component context guidelines ([#1187](https://github.com/synergy-design-system/synergy-design-system/issues/1187))
  - Correct `@since` flags for all components
  - Updated component usage rules (beta)
  - Add missing rules files
  - Create overviews for all components

### Patch Changes

- Updated dependencies []:
  - @synergy-design-system/tokens@3.14.0

## 3.13.4

### Patch Changes

- [#1281](https://github.com/synergy-design-system/synergy-design-system/pull/1281) [`a4b0e11`](https://github.com/synergy-design-system/synergy-design-system/commit/a4b0e1139dfc644d5607b7bfd08fd20158ace570) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-05-06

  fix: 🐛 syn-range now emits syn-change after programmatic value updates ([#1272](https://github.com/synergy-design-system/synergy-design-system/issues/1272))

  This release fixes an issue where `syn-change` events where not fired for subsequent user interactions after a value was set in code.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.13.4

## 3.13.3

### Patch Changes

- [#1279](https://github.com/synergy-design-system/synergy-design-system/pull/1279) [`de1f21e`](https://github.com/synergy-design-system/synergy-design-system/commit/de1f21e46ac3092e8bd3a1911e1284936b3354cf) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-05-06

  fix: 🐛 `<syn-select>` and `<syn-combobox>` have invalid selected value if the selected option changes ([#1265](https://github.com/synergy-design-system/synergy-design-system/issues/1265))

  This release ensures `<syn-select>` and `<syn-combobox>` always show the current selected option text.
  If a selected option name changes, the field now updates right away instead of showing outdated text.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.13.3

## 3.13.2

### Patch Changes

- [#1278](https://github.com/synergy-design-system/synergy-design-system/pull/1278) [`e84b97a`](https://github.com/synergy-design-system/synergy-design-system/commit/e84b97ae70affae71afcc85725e56b3f690a445e) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-05-04

  fix: 🐛 `<syn-option>` slotted icons not visible on hover ([#1277](https://github.com/synergy-design-system/synergy-design-system/issues/1277))

  This release fixes a bug that accidentally set the color of slotted elements in `<syn-option>` to white which lead to the icons appear to be invisible.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.13.2

## 3.13.1

### Patch Changes

- [#1267](https://github.com/synergy-design-system/synergy-design-system/pull/1267) [`2444517`](https://github.com/synergy-design-system/synergy-design-system/commit/2444517aaedc22b115d9572dd14d47c43189ec5d) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-04-29

  fix: 🐛 `<syn-icon-button>` is not visible when `disabled` in dark mode ([#1257](https://github.com/synergy-design-system/synergy-design-system/issues/1257))

  This release fixes an issue where disabled `<syn-icon-button>` components were appearing too light in dark mode, making them difficult to see. The disabled state styling now properly contrasts with the dark background.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.13.1

## 3.13.0

### Patch Changes

- Updated dependencies [[`930328a`](https://github.com/synergy-design-system/synergy-design-system/commit/930328af3af87ba91738b89984ad7b11edd78ec5)]:
  - @synergy-design-system/tokens@3.13.0

## 3.12.1

### Patch Changes

- [#1263](https://github.com/synergy-design-system/synergy-design-system/pull/1263) [`f422a1f`](https://github.com/synergy-design-system/synergy-design-system/commit/f422a1f5e7c8d8970b086d914dbba3a5b3bb8d0b) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-04-28

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

- Updated dependencies [[`f422a1f`](https://github.com/synergy-design-system/synergy-design-system/commit/f422a1f5e7c8d8970b086d914dbba3a5b3bb8d0b)]:
  - @synergy-design-system/tokens@3.12.1

## 3.12.0

### Minor Changes

- [#1240](https://github.com/synergy-design-system/synergy-design-system/pull/1240) [`06c29d4`](https://github.com/synergy-design-system/synergy-design-system/commit/06c29d4be7b9297d34919646cfd71394abdc6f88) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-04-22

  feat: ✨ Add new component `<syn-pagination>` (#684)

  Adds a new component `<syn-pagination>` that may be used to paginate large datasets.

### Patch Changes

- Updated dependencies [[`06c29d4`](https://github.com/synergy-design-system/synergy-design-system/commit/06c29d4be7b9297d34919646cfd71394abdc6f88)]:
  - @synergy-design-system/tokens@3.12.0

## 3.11.1

### Patch Changes

- [#1252](https://github.com/synergy-design-system/synergy-design-system/pull/1252) [`9d36167`](https://github.com/synergy-design-system/synergy-design-system/commit/9d36167d35ebbdd43820d520140d6823e1331ea1) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-04-20

  fix: 🐛 syn-dialog has broken scrolling when slotting scrollable children (#1249)

- Updated dependencies []:
  - @synergy-design-system/tokens@3.11.1

## 3.11.0

### Minor Changes

- [#1247](https://github.com/synergy-design-system/synergy-design-system/pull/1247) [`b3ab501`](https://github.com/synergy-design-system/synergy-design-system/commit/b3ab50132ec4ab770b79fa32b1334a1054c60746) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-04-15

  feat: ✨ Updates to the Synergy translation System (#452, #1242, #1248)

  This release adds translations for all officially supported languages, as well as documentation about how to use Synergies translation system.
  It also removes unneeded dependencies from the components package:
  - `@shoelace-style/translate` has reached end of live. We forked the original code to make sure it receives updates in Synergy if needed.
  - `@shoelace-style/animation` was never used internally.

### Patch Changes

- Updated dependencies []:
  - @synergy-design-system/tokens@3.11.0

## 3.10.5

### Patch Changes

- [#1246](https://github.com/synergy-design-system/synergy-design-system/pull/1246) [`5f0eb58`](https://github.com/synergy-design-system/synergy-design-system/commit/5f0eb58996be36571edf1764a7314f78bac96dd9) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-27

  fix: 🐛 dependency updates (#258)

- Updated dependencies [[`5f0eb58`](https://github.com/synergy-design-system/synergy-design-system/commit/5f0eb58996be36571edf1764a7314f78bac96dd9)]:
  - @synergy-design-system/tokens@3.10.5

## 3.10.4

### Patch Changes

- [#1228](https://github.com/synergy-design-system/synergy-design-system/pull/1228) [`0c5d176`](https://github.com/synergy-design-system/synergy-design-system/commit/0c5d1761ca6ef9d60714ec4010cd47665c2f7731) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-20

  fix: 🐛 `<syn-option>` corner radius may look blurry or too sharp on low resolution screens (#1200)

  This release fixes an issue with `<syn-option>` in combination with the SICK2025 theme.
  When using this combination, the `border-radius` looked either blurry or too sharp on low resolution screens.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.10.4

## 3.10.3

### Patch Changes

- [#1227](https://github.com/synergy-design-system/synergy-design-system/pull/1227) [`c827385`](https://github.com/synergy-design-system/synergy-design-system/commit/c82738594731dc3c2a5041695741f099393068de) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-10

  fix: 🐛 `<syn-select>` may throw an error when configured to be `readonly` and `multiple` (#1225)

- Updated dependencies []:
  - @synergy-design-system/tokens@3.10.3

## 3.10.2

### Patch Changes

- [#1224](https://github.com/synergy-design-system/synergy-design-system/pull/1224) [`7defd03`](https://github.com/synergy-design-system/synergy-design-system/commit/7defd0349dc50d4f9549eda59c4b6bcc96c4612c) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-09

  fix: 🐛 `<syn-range>` content may bleed into the label when rendering a prefix or suffix slot and using ticks (#1143)

  This release fixes an issue with `<syn-range>` that caused a layout miscalculation when using prefix and suffix slots in combination with slots.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.10.2

## 3.10.1

### Patch Changes

- [#1223](https://github.com/synergy-design-system/synergy-design-system/pull/1223) [`60b2845`](https://github.com/synergy-design-system/synergy-design-system/commit/60b2845fc089c2508f7e4a2b068b359fad166288) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-09

  fix: 🐛 dependency updates (#258)

- Updated dependencies [[`60b2845`](https://github.com/synergy-design-system/synergy-design-system/commit/60b2845fc089c2508f7e4a2b068b359fad166288)]:
  - @synergy-design-system/tokens@3.10.1

## 3.10.0

### Minor Changes

- [#1209](https://github.com/synergy-design-system/synergy-design-system/pull/1209) [`5704a96`](https://github.com/synergy-design-system/synergy-design-system/commit/5704a96fbe2d0481822a30ce171a01df960c82f1) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-09

  feat: ✨ Allow `<syn-divider>` as a separator in meta-navigation of `<syn-header>` (#1130)

  This release adds the possiblity to use `<syn-divider>` as a separator between items in the `<syn-header>` metanavigation.
  It will automatically set the correct `height` on vertically aligned `<syn-dividers>`.

  `<syn-header>` now also exposes a new `cssproperty` `--metanavigation-item-size` that can be used to define the size of rendered `<syn-icon-buttons>`, as well as the height of `<syn-divider>`

### Patch Changes

- Updated dependencies [[`5704a96`](https://github.com/synergy-design-system/synergy-design-system/commit/5704a96fbe2d0481822a30ce171a01df960c82f1)]:
  - @synergy-design-system/tokens@3.10.0

## 3.9.0

### Patch Changes

- Updated dependencies [[`8d3e2a7`](https://github.com/synergy-design-system/synergy-design-system/commit/8d3e2a712619cb94938083620168caafc091323f)]:
  - @synergy-design-system/tokens@3.9.0

## 3.8.0

### Minor Changes

- [#1216](https://github.com/synergy-design-system/synergy-design-system/pull/1216) [`fa7ebf8`](https://github.com/synergy-design-system/synergy-design-system/commit/fa7ebf8ca9aef4e246f75688711c7dbb24cb25cb) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-06

  feat: ✨ `<syn-combobox>` should support `maxlength` attribute (#1184)

  This release adds the ability to set a maximal input length for `<syn-combobox>` via `<syn-combobox maxlength="5">`.
  This provides the ability to set the maximal amount of free text input for the comboboxes input field.
  It still allows to use options from the list of available options and works as a restriction for free text only.

### Patch Changes

- Updated dependencies []:
  - @synergy-design-system/tokens@3.8.0

## 3.7.0

### Minor Changes

- [#1193](https://github.com/synergy-design-system/synergy-design-system/pull/1193) [`c7f6a8b`](https://github.com/synergy-design-system/synergy-design-system/commit/c7f6a8bc8ed2eb76c5f9510c1d499f6feca5d302) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-06

  feat: ✨ Add new component `<syn-tag-group>` (#1152)

  Adds a new component `<syn-tag-group>`, including templates how to use this component.

### Patch Changes

- Updated dependencies [[`c7f6a8b`](https://github.com/synergy-design-system/synergy-design-system/commit/c7f6a8bc8ed2eb76c5f9510c1d499f6feca5d302)]:
  - @synergy-design-system/tokens@3.7.0

## 3.6.2

### Patch Changes

- [#1214](https://github.com/synergy-design-system/synergy-design-system/pull/1214) [`01c5e9c`](https://github.com/synergy-design-system/synergy-design-system/commit/01c5e9cc231c6bcc260cedc2f5d5713cf71ea254) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-06

  fix: 🐛 Angular: `<syn-validate>` does not work when dynamically added to the DOM (#851)

  This release fixes an issue that made `<syn-validate>` ignore its set `customValidationMessage` when the component gets dynamically added to the DOM in Angular. It does so by preferring the provided `customValidationMessage` over of the internally available `validationMessage`, which could be empty under certain conditions.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.6.2

## 3.6.1

### Patch Changes

- [#1208](https://github.com/synergy-design-system/synergy-design-system/pull/1208) [`49c9d1c`](https://github.com/synergy-design-system/synergy-design-system/commit/49c9d1c30d777384024134ec983d183aed109421) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-03

  fix: 🐛 `<syn-menu-item>`: Slotted `<syn-icon>` elements not visible on hover (#1194)

  This release fixes a bug that accidentally set the color of slotted elements in `<syn-menu-item>` to white which lead to the icons appear to be invisible.

- Updated dependencies []:
  - @synergy-design-system/tokens@3.6.1

## 3.6.0

### Minor Changes

- [#1192](https://github.com/synergy-design-system/synergy-design-system/pull/1192) [`31c54c0`](https://github.com/synergy-design-system/synergy-design-system/commit/31c54c04a651a14e20bc5f4b2aff1bd92ad26bc0) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-03-02

  feat: ✨ New variant `tooltip` for `<syn-validate>` (#664)

  `<syn-validate>` received the option to show validation errors using `<syn-tooltip>`.
  To use this feature, set the `variant` property to `tooltip`.

### Patch Changes

- Updated dependencies [[`31c54c0`](https://github.com/synergy-design-system/synergy-design-system/commit/31c54c04a651a14e20bc5f4b2aff1bd92ad26bc0)]:
  - @synergy-design-system/tokens@3.6.0

## 3.5.0

### Minor Changes

- [#1189](https://github.com/synergy-design-system/synergy-design-system/pull/1189) [`a4f49ac`](https://github.com/synergy-design-system/synergy-design-system/commit/a4f49ac79a660ef5b8d1b380fe9fcd2159dc9b78) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-02-26

  feat: ✨ Added readonly for various form fields (#1171, #1172, #1173, #1174, #1175, #1176, #1177, #1178)

  Applies to:
  - `<syn-checkbox>`
  - `<syn-combobox>`
  - `<syn-file>`
  - `<syn-radio>`
  - `<syn-radio-group>`
  - `<syn-range>`
  - `<syn-select>`
  - `<syn-switch>`

  Form elements now support being displayed as `readonly` fields.

  Field marked `readonly` may receive focus, but their value cannot be changed by customer inputs.

### Patch Changes

- Updated dependencies [[`a4f49ac`](https://github.com/synergy-design-system/synergy-design-system/commit/a4f49ac79a660ef5b8d1b380fe9fcd2159dc9b78)]:
  - @synergy-design-system/tokens@3.5.0

## 3.4.1

### Patch Changes

- [#1196](https://github.com/synergy-design-system/synergy-design-system/pull/1196) [`6a9b934`](https://github.com/synergy-design-system/synergy-design-system/commit/6a9b9349f6404a638fadd842e3f2fd8216fd81cd) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-02-25

  fix: 🐛 prio nav with only one item (#1195)

- Updated dependencies []:
  - @synergy-design-system/tokens@3.4.1

## 3.4.0

### Minor Changes

- [#1188](https://github.com/synergy-design-system/synergy-design-system/pull/1188) [`c60deb9`](https://github.com/synergy-design-system/synergy-design-system/commit/c60deb9da1175404ddaa25b2c19ce9e182205cd2) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-02-19

  feat: ✨ `<syn-header>` sticky behavior (#529)

  `<syn-header>` now has a new `sticky` boolean property that can be used when a sticky header is needed, e.g. `<syn-header sticky></syn-header>`.
  This adds `position: sticky`, as well as a small shadow that indicates that the header is stuck.
  You can configure the `top` position via the new `--sticky-position` css property (defaults to `0` to make it stick to the top).

### Patch Changes

- Updated dependencies [[`c60deb9`](https://github.com/synergy-design-system/synergy-design-system/commit/c60deb9da1175404ddaa25b2c19ce9e182205cd2)]:
  - @synergy-design-system/tokens@3.4.0

## 3.3.0

### Minor Changes

- [#1191](https://github.com/synergy-design-system/synergy-design-system/pull/1191) [`30f3b74`](https://github.com/synergy-design-system/synergy-design-system/commit/30f3b74891cf693735a792a901c5b23b016c71b8) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-02-19

  feat: ✨ Add new size `small` to `<syn-details>` and `<syn-accordion>` (#1154)

  The `<syn-details>` element was the only element with a `size` property that had no `small` variant.
  This was now added for consistency with other elements that have a `size` property.

  This can be used via `<syn-details size="small"></syn-details>` or `<syn-accordion size="small"></syn-accordion>`.

### Patch Changes

- Updated dependencies []:
  - @synergy-design-system/tokens@3.3.0

## 3.2.1

### Patch Changes

- [#1182](https://github.com/synergy-design-system/synergy-design-system/pull/1182) [`460f8c2`](https://github.com/synergy-design-system/synergy-design-system/commit/460f8c22dfdc305d3990ba0af4b4aefc451fa8ea) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-02-19

  fix: 🐛 Dependency updates (#258)

- Updated dependencies [[`460f8c2`](https://github.com/synergy-design-system/synergy-design-system/commit/460f8c22dfdc305d3990ba0af4b4aefc451fa8ea)]:
  - @synergy-design-system/tokens@3.2.1

## 3.2.0

### Minor Changes

- [#1164](https://github.com/synergy-design-system/synergy-design-system/pull/1164) [`c9fb440`](https://github.com/synergy-design-system/synergy-design-system/commit/c9fb4405c0a1eb3499e4753447ac643ae632ff56) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-02-05

  feat: ✨ syn-combobox multiple (#627)

  Adds multiple selection functionality to the `syn-combobox` component, enabling users to select multiple options simultaneously.

  **Properties Added:**
  - `multiple`: Enables multiple selection mode
  - `delimiter`: Customizable value separator (default: ` ` (space))
  - `max-options-visible`: Controls visible tag limit with overflow handling
  - `getTag`: Custom tag rendering function

### Patch Changes

- Updated dependencies []:
  - @synergy-design-system/tokens@3.2.0

## 3.1.0

### Minor Changes

- [#1141](https://github.com/synergy-design-system/synergy-design-system/pull/1141) [`96dff2e`](https://github.com/synergy-design-system/synergy-design-system/commit/96dff2ebb47cee901f72773664ee864db5653219) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-02-02

  feat: ✨ `<syn-button-group>` (#392)

  We added a new component `<syn-button-group>` that you can use to group a list of buttons.

  It will automatically apply its `size` and `variant` properties to all nested buttons.

### Patch Changes

- Updated dependencies [[`96dff2e`](https://github.com/synergy-design-system/synergy-design-system/commit/96dff2ebb47cee901f72773664ee864db5653219)]:
  - @synergy-design-system/tokens@3.1.0

## 3.0.0

### Major Changes

- [#1160](https://github.com/synergy-design-system/synergy-design-system/pull/1160) [`669cbcb`](https://github.com/synergy-design-system/synergy-design-system/commit/669cbcb9cccce72134beac99ac12a2591f3e3c74) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-02-02

  feat: 💥 Component updates and deprecations for Synergy 3.0

  This release removes deprecated attributes, updates defaults, and improves bundle size by removing fallback variables.

  **Key Changes:**
  - **Breaking:** Removed `hoist` attribute from `<syn-combobox>`, `<syn-dropdown>`, `<syn-select>`, and `<syn-tooltip>` (no longer needed with Popover API support)
  - **Breaking:** Removed `strategy` attribute from `<syn-popup>` (no longer needed with Popover API support)
  - **Breaking:** Removed `rail` attribute from `<syn-side-nav>` (use `variant="rail"` instead)
  - **Breaking:** Changed default for `<syn-input>` `numeric-strategy` from "native" to "modern"
  - **Breaking:** Variable fallbacks removed - all CSS custom property fallbacks have been eliminated to reduce bundle size
  - **Breaking:** Token package alignment - components now has a `peerDependency` on `@synergy-design-system/tokens@^3.0.0`
  - **Breaking:** Angular support - removed support for Angular 16 and 17 (no longer actively maintained)
  - **Deprecation Notice:** Icon migration utilities (`migrateIconName`, `migrateIconNameFilled`, `migrationLibrary`) are now deprecated
  - **Deprecation Notice:** `enableExperimentalSettingEmitEvents` is now deprecated in favor of `enableSettingEmitEvents`

  **Migration Steps:**
  - Remove all `hoist` and `strategy` attributes from affected components
  - Update `<syn-side-nav rail>` to `<syn-side-nav variant="rail">`
  - Remove `numeric-strategy="modern"` from `<syn-input>` as it's now the default
  - Update Angular projects to version 18 or higher
  - Replace `enableExperimentalSettingEmitEvents` with `enableSettingEmitEvents`
  - Ensure matching versions of components and tokens packages

  For detailed migration instructions, please refer to the [breaking changes documentation](https://synergy-design-system.github.io/?path=/docs/packages-components-breaking-changes--docs).

### Patch Changes

- Updated dependencies [[`669cbcb`](https://github.com/synergy-design-system/synergy-design-system/commit/669cbcb9cccce72134beac99ac12a2591f3e3c74)]:
  - @synergy-design-system/tokens@3.0.0

## 2.77.1

### Patch Changes

- [#1148](https://github.com/synergy-design-system/synergy-design-system/pull/1148) [`73b7011`](https://github.com/synergy-design-system/synergy-design-system/commit/73b70118ae21bc58c83cbfeb9e2e8447873803a6) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-01-08

  fix: 🐛 Minor dependency updates (#258)

- Updated dependencies [[`73b7011`](https://github.com/synergy-design-system/synergy-design-system/commit/73b70118ae21bc58c83cbfeb9e2e8447873803a6)]:
  - @synergy-design-system/tokens@2.48.2

## 2.77.0

### Minor Changes

- [#1132](https://github.com/synergy-design-system/synergy-design-system/pull/1132) [`13f6b25`](https://github.com/synergy-design-system/synergy-design-system/commit/13f6b259af388a0fbafc7c963443d08e61c4e99f) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-18

  feat: ✨ support angular 21 (#1094)

  Enables the possibility to use `angular@21`.

## 2.76.0

### Minor Changes

- [#1138](https://github.com/synergy-design-system/synergy-design-system/pull/1138) [`dc56e6f`](https://github.com/synergy-design-system/synergy-design-system/commit/dc56e6f0ebc08e44b23bdbdaa6fffa03abc26e9e) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-18

  feat: ✨ form element active states (#433)

  This release adds adjustments for `:active` states for various form elements.
  - `<syn-checkbox>` now has new active states, dependent on if it is checked and unchecked.
  - `<syn-nav-item>` now has a new active state
  - `<syn-radio>` will show its active indicator when pressing the associated label, too.
  - `<syn-switch>` now has new active states, dependent on if it is checked and unchecked.

### Patch Changes

- Updated dependencies [[`dc56e6f`](https://github.com/synergy-design-system/synergy-design-system/commit/dc56e6f0ebc08e44b23bdbdaa6fffa03abc26e9e)]:
  - @synergy-design-system/tokens@2.48.0

## 2.75.0

### Minor Changes

- [#1109](https://github.com/synergy-design-system/synergy-design-system/pull/1109) [`6b4b7e2`](https://github.com/synergy-design-system/synergy-design-system/commit/6b4b7e2940b5c87e44d5da6030354ec0e21f2f38) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-16

  feat: ✨ Brand updates for `<syn-button>` (#871)
  feat: ✨ Brand updates for `<syn-dropdown>` (#949)

### Patch Changes

- Updated dependencies [[`6b4b7e2`](https://github.com/synergy-design-system/synergy-design-system/commit/6b4b7e2940b5c87e44d5da6030354ec0e21f2f38)]:
  - @synergy-design-system/tokens@2.47.0

## 2.74.4

### Patch Changes

- [#1134](https://github.com/synergy-design-system/synergy-design-system/pull/1134) [`53bd655`](https://github.com/synergy-design-system/synergy-design-system/commit/53bd655f465b76c2aa7d57449750b99e8fcfb500) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-16

  fix: 🐛 Adjust `<syn-option>` and `<syn-menu-item>` interactive background (#1127)

  Minor adjustments for `<syn-option>` and `<syn-menu-item>` hover and focus states to better mimic the effects as detailed in Figma for the SICK 2025 themes.
  Both components now use a combination of `background` and `border-radius` to show the `<syn-option>` with an inset highlight color, allowing to better match the wanted spacings.

## 2.74.3

### Patch Changes

- [#1139](https://github.com/synergy-design-system/synergy-design-system/pull/1139) [`6cc7376`](https://github.com/synergy-design-system/synergy-design-system/commit/6cc737681f2b137702f3e95b0a666ae6f28b5039) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-16

  fix: 🐛 Incorrect offset of submenu items when submenu opens to the left (#1009)

  Fixes an issue that leads to incorrect offsets when a nested `<syn-menu>` is opened to the left instead of to the right.

## 2.74.2

### Patch Changes

- [#1136](https://github.com/synergy-design-system/synergy-design-system/pull/1136) [`212b5bd`](https://github.com/synergy-design-system/synergy-design-system/commit/212b5bd29087b10d1fe0e6bbb94c97090b7b4f74) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-16

  fix: 🐛 `<syn-alert>` close icon should be aligned to top (#1135)

  Fixes an issue that was introduced in version `2.74.0`.
  The close icons is now always aligned to the top of the `<syn-alert>` again.

## 2.74.1

### Patch Changes

- [#1133](https://github.com/synergy-design-system/synergy-design-system/pull/1133) [`82ea066`](https://github.com/synergy-design-system/synergy-design-system/commit/82ea066fa18e35831d94f22c7ac620135bc8c334) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-15

  fix: 🐛 syn menu submenu rounding (#1131)

  Fixes an issue with `<syn-menu-item>` when rendering submenus.
  Submenus did not take the changed `border-radius` of `<syn-menu>` into account, leading to squared borders in the `SICK 2025` themes.

## 2.74.0

### Minor Changes

- [#1129](https://github.com/synergy-design-system/synergy-design-system/pull/1129) [`102e650`](https://github.com/synergy-design-system/synergy-design-system/commit/102e6503af3a72d0d2529ed216ce6053a07b9607) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-12

  feat: ✨ syn alert add sizes (#1119)

  We have added a new property `size` to `<syn-alert>` that can be set to `small`, `medium` (the default) and `large`.
  The property can also be used with Synergy `defaultSettings`.

  We also adjusted `<syn-validate>` to draw the `size` attribute of its `slotted` `HTMLInputElement`. If a `size` property is found on the rendered input, it will be forwarded to the rendered `<syn-alert>` if you use `variant="inline"`.

## 2.73.0

### Minor Changes

- [#1122](https://github.com/synergy-design-system/synergy-design-system/pull/1122) [`740816b`](https://github.com/synergy-design-system/synergy-design-system/commit/740816b1a86768e7f2fed5516241bdb3a9df4ef7) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-11

  feat: ✨ adjust sizes of form elements (#1083)
  - `<syn-checkbox>` Bigger checkbox in small and medium
  - `<syn-radio>` Bigger radio control in small and medium
  - `<syn-switch>` Larger label and bigger switch control in all sizes

### Patch Changes

- Updated dependencies [[`740816b`](https://github.com/synergy-design-system/synergy-design-system/commit/740816b1a86768e7f2fed5516241bdb3a9df4ef7)]:
  - @synergy-design-system/tokens@2.46.0

## 2.72.0

### Minor Changes

- [#1128](https://github.com/synergy-design-system/synergy-design-system/pull/1128) [`7de2441`](https://github.com/synergy-design-system/synergy-design-system/commit/7de244110cf55bb3788e26f65704194bfc861412) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-09

  feat: ✨ Add a new `shadow` propertry to `<syn-card>` (#1107)

  Using `<syn-card shadow></syn-card>` will draw the card with a shadow. This can be used when the card has to stand out visually, for example in dashboards.

## 2.71.0

### Minor Changes

- [#1126](https://github.com/synergy-design-system/synergy-design-system/pull/1126) [`ab15da3`](https://github.com/synergy-design-system/synergy-design-system/commit/ab15da3bf8956f1d523ca3115a466205474e071f) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-09

  feat: ✨ remove background blur from drawer (#1120)

  After gathering community feedback, we chose to remove the background blur introduced in version `2.48.0` from `<syn-drawer>`.
  This was done because users might loose context when for example using the `<syn-side-nav>`.
  The blur effect is still used in `<syn-dialog>`. It may be removed entirely via setting `--syn-overlay-background-blur: 0;` if needed.

## 2.70.0

### Minor Changes

- [#1125](https://github.com/synergy-design-system/synergy-design-system/pull/1125) [`d414abe`](https://github.com/synergy-design-system/synergy-design-system/commit/d414abe26eaee05928a8f1914748de1866837804) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-09

  feat: ✨ adjust badge font size (#1108)

  The font size of `<syn-badge>` was perceived as too large. Therefore, it was changed from medium to small.

## 2.69.0

### Minor Changes

- [#1095](https://github.com/synergy-design-system/synergy-design-system/pull/1095) [`f9f544f`](https://github.com/synergy-design-system/synergy-design-system/commit/f9f544feb2adb3edef95bd1b50a303440e0c8385) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-04

  feat: ✨ Brand updates for `<syn-select>`, `<syn-option>` and `<syn-optgroup>` (#988)
  feat: ✨ Brand updates for `<syn-combobox>` (#944)

## 2.68.0

### Minor Changes

- [#1116](https://github.com/synergy-design-system/synergy-design-system/pull/1116) [`7c97c2e`](https://github.com/synergy-design-system/synergy-design-system/commit/7c97c2eed665902484eb07d7dc23534bf2064f08) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-12-03

  feat: ✨ `<syn-details>` summary is now always shown in bold. (#1114)

## 2.67.0

### Minor Changes

- [#1092](https://github.com/synergy-design-system/synergy-design-system/pull/1092) [`b82f1d9`](https://github.com/synergy-design-system/synergy-design-system/commit/b82f1d961aa4c2898f41b7c55eb3b7d43220878c) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2025-11-28

  feat: ✨ Brand update for `syn-file` (#953)

### Patch Changes

- Updated dependencies [[`b82f1d9`](https://github.com/synergy-design-system/synergy-design-system/commit/b82f1d961aa4c2898f41b7c55eb3b7d43220878c)]:
  - @synergy-design-system/tokens@2.45.0

## 2.66.0

### Minor Changes

- [#1105](https://github.com/synergy-design-system/synergy-design-system/pull/1105) [`27adaae`](https://github.com/synergy-design-system/synergy-design-system/commit/27adaaeab60487ca4c92be8fd15b09eb4f09fdc6) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-28

  feat: ✨ add new error icon (#1101)

## 2.65.0

### Minor Changes

- [#1082](https://github.com/synergy-design-system/synergy-design-system/pull/1082) [`e27f95b`](https://github.com/synergy-design-system/synergy-design-system/commit/e27f95ba3e5bd1f494db80ad51d0c1957b8d2204) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-27

  feat: ✨ Brand updates for `<syn-tab-group>`, `<syn-tab-panel>` and `<syn-tab>` (#969)

## 2.64.1

### Patch Changes

- [#1098](https://github.com/synergy-design-system/synergy-design-system/pull/1098) [`92973ed`](https://github.com/synergy-design-system/synergy-design-system/commit/92973ed0242ceb836dfe662cbe8e81b7a5364c2e) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-27

  fix: 🐛 angular validator api fix (#1097)

  Validators do not use the internal `_enabled` property anymore.

## 2.64.0

### Minor Changes

- [#1074](https://github.com/synergy-design-system/synergy-design-system/pull/1074) [`ac24e63`](https://github.com/synergy-design-system/synergy-design-system/commit/ac24e6379862c7e60b5d5293614f0d804eeb7388) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-27

  feat: ✨ Brand updates for `<syn-menu>`, `<syn-menu-item>` and `<syn-menu-label>` (#958)

### Patch Changes

- Updated dependencies [[`ac24e63`](https://github.com/synergy-design-system/synergy-design-system/commit/ac24e6379862c7e60b5d5293614f0d804eeb7388)]:
  - @synergy-design-system/tokens@2.44.0

## 2.63.0

### Minor Changes

- [#1079](https://github.com/synergy-design-system/synergy-design-system/pull/1079) [`3f893f9`](https://github.com/synergy-design-system/synergy-design-system/commit/3f893f9d9d04cbfa3ae530bf8e3ecbcfe7be022f) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-25

  feat: ✨ create migration iconset (#1078)

  Added new utilities that help with migrating from 2018 to the new 2025 theme:

  `migrationLibrary`:

  A small migration library, aimed to be a drop in replacement for the default system icon library.
  Please have a look at [Synergies 2025 migration guide](https://synergy-design-system.github.io/?path=/docs/migration-to-synergy-3-0--docs) about how to use this.

  `migrateIconName` and `migrateIconNameFilled`:

  New low level utilities that helps mapping 2018 icons to the new 2025 icon library.
  This may be used if a custom icon library is in place.
  You should use `migrateIconName` in most cases as the default for Synergy are outlined icons.
  In cases where needed, you may also use `migrateIconNameFilled`, which will use the filled variant of Material Icons.

  `setupIcons`:

  High level feature that allows to toggle the default icon library, as well as the system icons via one command. You may use `setupIcons('sick2025');` to switch to the new icon set.

  > Note this only works if you have your icons setup according to the Synergy defaults.

  docs: 📚 Make sure to use correct icons on both 2018 and 2025 stories (#1024)

  Documentation now correctly toggles the icon sets, using the new `migrateIconName` underneath.

## 2.62.0

### Minor Changes

- [#1086](https://github.com/synergy-design-system/synergy-design-system/pull/1086) [`515226c`](https://github.com/synergy-design-system/synergy-design-system/commit/515226c44f8bba7b2b4b80cdd0f21f3237f0670d) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-19

  feat: ✨ Brand updates for `<syn validate>` (#973)

### Patch Changes

- Updated dependencies [[`515226c`](https://github.com/synergy-design-system/synergy-design-system/commit/515226c44f8bba7b2b4b80cdd0f21f3237f0670d)]:
  - @synergy-design-system/tokens@2.43.0

## 2.61.0

### Minor Changes

- [#1076](https://github.com/synergy-design-system/synergy-design-system/pull/1076) [`1392ed2`](https://github.com/synergy-design-system/synergy-design-system/commit/1392ed23aba2b628344356adba0a78e1e8beff84) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-18

  feat: ✨ Brand updates for `<syn-side-nav>`, `<syn-prio-nav>` and `<syn-nav-item>` (#967, #960)

### Patch Changes

- Updated dependencies [[`1392ed2`](https://github.com/synergy-design-system/synergy-design-system/commit/1392ed23aba2b628344356adba0a78e1e8beff84)]:
  - @synergy-design-system/tokens@2.42.0

## 2.60.0

### Minor Changes

- [#1063](https://github.com/synergy-design-system/synergy-design-system/pull/1063) [`6e616f5`](https://github.com/synergy-design-system/synergy-design-system/commit/6e616f51007ebde567eeb33190518159becc7c32) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2025-11-17

  feat: ✨ Brand update for syn-range and syn-range-tick (#966)

### Patch Changes

- Updated dependencies [[`6e616f5`](https://github.com/synergy-design-system/synergy-design-system/commit/6e616f51007ebde567eeb33190518159becc7c32)]:
  - @synergy-design-system/tokens@2.41.0

## 2.59.0

### Minor Changes

- [#1072](https://github.com/synergy-design-system/synergy-design-system/pull/1072) [`81dae1e`](https://github.com/synergy-design-system/synergy-design-system/commit/81dae1e912bcbdefb4346b4a3bbc245f7fac9f12) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-07

  feat: ✨ Brand updates for `<syn-card>` (#942)

### Patch Changes

- Updated dependencies [[`81dae1e`](https://github.com/synergy-design-system/synergy-design-system/commit/81dae1e912bcbdefb4346b4a3bbc245f7fac9f12)]:
  - @synergy-design-system/tokens@2.40.0

## 2.58.0

### Minor Changes

- [#1073](https://github.com/synergy-design-system/synergy-design-system/pull/1073) [`0ae632c`](https://github.com/synergy-design-system/synergy-design-system/commit/0ae632c5331f0583ba652add18755df01766cbf5) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-07

  feat: ✨ Brand updates for `<syn-dialog>` (#946)

  Also made sure to have smaller `blur` settings as the token has double the size in Figma.

### Patch Changes

- Updated dependencies [[`0ae632c`](https://github.com/synergy-design-system/synergy-design-system/commit/0ae632c5331f0583ba652add18755df01766cbf5)]:
  - @synergy-design-system/tokens@2.39.0

## 2.57.0

### Minor Changes

- [#1039](https://github.com/synergy-design-system/synergy-design-system/pull/1039) [`bc0bc63`](https://github.com/synergy-design-system/synergy-design-system/commit/bc0bc639a996fc75c57194244596d5733097389d) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2025-11-04

  feat: ✨ changesets migration (#928)

  This PR migrates Synergies ci/cd system from `semantic-release` to `changesets`.

### Patch Changes

- Updated dependencies [[`bc0bc63`](https://github.com/synergy-design-system/synergy-design-system/commit/bc0bc639a996fc75c57194244596d5733097389d)]:
  - @synergy-design-system/tokens@2.38.0

## 2.56.2

(Released on: 2025-11-03)

### Patch Changes

- 🐛 Async delimiter change for pre-selected value in syn-select not displayed ([#1061](https://github.com/synergy-design-system/synergy-design-system/issues/1061)) ([5f6d361](https://github.com/synergy-design-system/synergy-design-system/commit/5f6d36102b669cc34aa44cded47ef49559e74529))

## 2.56.1

(Released on: 2025-11-03)

### Patch Changes

- 🐛 Show scrollbars for closed sticky variant of side-nav ([#1062](https://github.com/synergy-design-system/synergy-design-system/issues/1062)) ([926905b](https://github.com/synergy-design-system/synergy-design-system/commit/926905bd15c87948700e5f32382547b2a1c43821))

## 2.56.0

(Released on: 2025-11-03)

### Minor Changes

- ✨CD update for syn-alert ([#1064](https://github.com/synergy-design-system/synergy-design-system/issues/1064)) ([f9c0656](https://github.com/synergy-design-system/synergy-design-system/commit/f9c0656a268a71ea676ed0b937d8ca77cca2c924))

## 2.55.0

(Released on: 2025-10-29)

### Minor Changes

- ✨ CD update for syn-switch ([#1046](https://github.com/synergy-design-system/synergy-design-system/issues/1046)) ([088ce44](https://github.com/synergy-design-system/synergy-design-system/commit/088ce44da4e948099f10c66d29ca48dc6da3b5bb))

## 2.54.0

(Released on: 2025-10-28)

### Minor Changes

- ✨ CD update for syn-radio ([#1051](https://github.com/synergy-design-system/synergy-design-system/issues/1051)) ([b245f1f](https://github.com/synergy-design-system/synergy-design-system/commit/b245f1f90836a68594ecc8fdc026ecb8b3d284a9))

## 2.53.0

(Released on: 2025-10-27)

### Minor Changes

- ✨ CD update for syn-badge ([#1049](https://github.com/synergy-design-system/synergy-design-system/issues/1049)) ([894e541](https://github.com/synergy-design-system/synergy-design-system/commit/894e5416653a66f5ef81acaaee8b74a1adf7f3ab))

## 2.52.0

(Released on: 2025-10-23)

### Minor Changes

- ✨ CD update for syn-checkbox ([#1050](https://github.com/synergy-design-system/synergy-design-system/issues/1050)) ([1054c71](https://github.com/synergy-design-system/synergy-design-system/commit/1054c71415f36233ba1e242433806aac21d4d19b))

## 2.51.0

(Released on: 2025-10-23)

### Minor Changes

- ✨ CD update for syn-icon-button ([#1048](https://github.com/synergy-design-system/synergy-design-system/issues/1048)) ([d740a54](https://github.com/synergy-design-system/synergy-design-system/commit/d740a5495abd1b36bbe1c1c47fc69ca6a6480549))

## 2.50.0

(Released on: 2025-10-23)

### Minor Changes

- ✨ CD update for syn-breadcrumb ([#1045](https://github.com/synergy-design-system/synergy-design-system/issues/1045)) ([46383b2](https://github.com/synergy-design-system/synergy-design-system/commit/46383b2557d284328cfb49d476a052986cb47d75))

## 2.49.0

(Released on: 2025-10-22)

### Minor Changes

- ✨ CD update for syn-header ([#1047](https://github.com/synergy-design-system/synergy-design-system/issues/1047)) ([6841148](https://github.com/synergy-design-system/synergy-design-system/commit/684114811f939b91a13302cc85300fd1b9b1670e))

## 2.48.0

(Released on: 2025-10-20)

### Minor Changes

- ✨ CD update for syn-drawer ([#1043](https://github.com/synergy-design-system/synergy-design-system/issues/1043)) ([214b367](https://github.com/synergy-design-system/synergy-design-system/commit/214b367e8e603e264ec2718772087601f463439e))

## 2.47.2

(Released on: 2025-10-15)

### Patch Changes

- 🐛 Upgrade packages to latest versions - 10/25 ([#1035](https://github.com/synergy-design-system/synergy-design-system/issues/1035)) ([2fb5693](https://github.com/synergy-design-system/synergy-design-system/commit/2fb5693e536df706ea2c99a8ffc6e4d853442bbf))

## 2.47.1

(Released on: 2025-10-13)

### Patch Changes

- 🐛 Testing syn-popup in angular results in console errors ([#1042](https://github.com/synergy-design-system/synergy-design-system/issues/1042)) ([544e01a](https://github.com/synergy-design-system/synergy-design-system/commit/544e01a1227e4760c76d7a74238a224c7ca31a18))

## 2.47.0

(Released on: 2025-10-13)

### Minor Changes

- ✨ CD update for syn-progress-ring ([#1033](https://github.com/synergy-design-system/synergy-design-system/issues/1033)) ([ba51374](https://github.com/synergy-design-system/synergy-design-system/commit/ba51374977ad486c2a8020586718740e60da7f51))

## 2.46.1

(Released on: 2025-10-08)

### Patch Changes

- 🐛 Subsequently changed delimiter not taking into account for option value ([#1040](https://github.com/synergy-design-system/synergy-design-system/issues/1040)) ([fb45b32](https://github.com/synergy-design-system/synergy-design-system/commit/fb45b32c36d39046da754a294bff79d1a0ffeb42))

## 2.46.0

(Released on: 2025-10-02)

### Minor Changes

- ✨ CD update for syn-divider, syn-tag, syn-accordion, syn-details ([#1028](https://github.com/synergy-design-system/synergy-design-system/issues/1028)) ([b43a81a](https://github.com/synergy-design-system/synergy-design-system/commit/b43a81ab651da6b41668e481981ccbdcc1f07254))

## 2.45.2

(Released on: 2025-10-02)

### Patch Changes

- 🐛 Synergy does not work with Typescript 5.9.x ([#1027](https://github.com/synergy-design-system/synergy-design-system/issues/1027)) ([7f6921c](https://github.com/synergy-design-system/synergy-design-system/commit/7f6921cccb536a9a91e7d61b487fef2ad62dc831))

## 2.45.1

(Released on: 2025-09-30)

### Patch Changes

- 🐛 Synergy element which use syn-popup may break if used in a stacking context ([#1034](https://github.com/synergy-design-system/synergy-design-system/issues/1034)) ([8d23dc7](https://github.com/synergy-design-system/synergy-design-system/commit/8d23dc737e36065a0208bc01a98981541540d0ef))

## 2.45.0

(Released on: 2025-09-24)

### Minor Changes

- ✨ CD update for syn-tooltip ([#1025](https://github.com/synergy-design-system/synergy-design-system/issues/1025)) ([b02ec3d](https://github.com/synergy-design-system/synergy-design-system/commit/b02ec3d7d720a869975dcd19dd29f096b8fd2035))

## 2.44.0

(Released on: 2025-09-24)

### Minor Changes

- ✨ CD update for syn-progress-bar ([#1026](https://github.com/synergy-design-system/synergy-design-system/issues/1026)) ([7bb3a49](https://github.com/synergy-design-system/synergy-design-system/commit/7bb3a49dfec36d4b78180e1a6413bd0f68d80724))

## 2.43.0

(Released on: 2025-09-23)

### Minor Changes

- ✨ CD update for syn-spinner, syn-textarea, syn-link, syn-table ([#1010](https://github.com/synergy-design-system/synergy-design-system/issues/1010)) ([c472bab](https://github.com/synergy-design-system/synergy-design-system/commit/c472bab888e5fb9efd368456e1b8f60953970b63))

## 2.42.0

(Released on: 2025-09-12)

### Minor Changes

- ✨ add new logos for sick2025 ([#1017](https://github.com/synergy-design-system/synergy-design-system/issues/1017)) ([d9eec10](https://github.com/synergy-design-system/synergy-design-system/commit/d9eec1045812f0538d686269254dfc33414d0667))

## 2.41.1

(Released on: 2025-08-28)

### Patch Changes

- 🐛 Add old token as fallback token for new SICK 2025 tokens ([#1006](https://github.com/synergy-design-system/synergy-design-system/issues/1006)) ([e5fff30](https://github.com/synergy-design-system/synergy-design-system/commit/e5fff3060b340ceae2707eefdd06b2f2b32b9224))

## 2.41.0

(Released on: 2025-08-28)

### Minor Changes

- ✨CD update for syn-input ([#1001](https://github.com/synergy-design-system/synergy-design-system/issues/1001)) ([52f42f8](https://github.com/synergy-design-system/synergy-design-system/commit/52f42f8d1f494c54492e54b6ddafc6693dcdb0bb))

## 2.40.1

(Released on: 2025-08-21)

### Patch Changes

- 🐛 Placeholder is clipped for syn-select multiple ([#992](https://github.com/synergy-design-system/synergy-design-system/issues/992)) ([973933e](https://github.com/synergy-design-system/synergy-design-system/commit/973933e477a2cba1611c2f73f77e4e79d755c8a1))

## 2.40.0

(Released on: 2025-08-08)

### Minor Changes

- ✨ syn-icon: Provide a function to switch the icon set to brand2025 ([#974](https://github.com/synergy-design-system/synergy-design-system/issues/974)) ([1482e34](https://github.com/synergy-design-system/synergy-design-system/commit/1482e34f21ce80b9ad6f25e760f87de13d5f70db))

## 2.39.2

(Released on: 2025-08-05)

### Patch Changes

- 🐛 syn-header with syn-side-nav burger menu stops working ([#976](https://github.com/synergy-design-system/synergy-design-system/issues/976)) ([cdf744c](https://github.com/synergy-design-system/synergy-design-system/commit/cdf744ccb77cd83dc700b2816f53aa6e7d7a7da9))

## 2.39.1

(Released on: 2025-07-11)

### Patch Changes

- 🐛 syn-validate - Incorrect state of form element if setting customValidationMessage via custom event ([#916](https://github.com/synergy-design-system/synergy-design-system/issues/916)) ([679a92f](https://github.com/synergy-design-system/synergy-design-system/commit/679a92f4499d2ff81b8fd83c4f78a45375694e56))

## 2.39.0

(Released on: 2025-07-09)

### Minor Changes

- ✨ Add restricted options to syn-combobox ([#914](https://github.com/synergy-design-system/synergy-design-system/issues/914)) ([d1b2e4d](https://github.com/synergy-design-system/synergy-design-system/commit/d1b2e4d0d63bf9f132fa179cc3954e9b21b4ea72))

## 2.38.0

(Released on: 2025-06-24)

### Minor Changes

- ✨ syn-radio-group: Allow numbers as valid value ([#904](https://github.com/synergy-design-system/synergy-design-system/issues/904)) ([e8bb39c](https://github.com/synergy-design-system/synergy-design-system/commit/e8bb39cb4eab164d537338974cc604bc1d028504))

## 2.37.1

(Released on: 2025-06-20)

### Patch Changes

- 🐛 Upgrade packages to latest versions ([#905](https://github.com/synergy-design-system/synergy-design-system/issues/905)) ([64de3cd](https://github.com/synergy-design-system/synergy-design-system/commit/64de3cd72f7ab3c7eeb727a9de85d9d980b27055))

## 2.37.0

(Released on: 2025-06-10)

### Minor Changes

- ✨ Add support for Angular 20 ([#895](https://github.com/synergy-design-system/synergy-design-system/issues/895)) ([b4f575e](https://github.com/synergy-design-system/synergy-design-system/commit/b4f575ed64088969acc49d7db876101eb735c858))

## 2.36.0

(Released on: 2025-06-10)

### Minor Changes

- ✨ Remove static opacity in favor of the new syn-opacity-medium token ([#894](https://github.com/synergy-design-system/synergy-design-system/issues/894)) ([455ab99](https://github.com/synergy-design-system/synergy-design-system/commit/455ab9958caf6ee82cd8bbabcf04fc0e0acd8b4c))

## 2.35.0

(Released on: 2025-06-06)

### Minor Changes

- ✨ assets: Provide infrastructure for fetching new icon sets ([#888](https://github.com/synergy-design-system/synergy-design-system/issues/888)) ([f051b6f](https://github.com/synergy-design-system/synergy-design-system/commit/f051b6f5ed256dcdb5e39ae653c22fc602a7fe5f))

## 2.34.3

(Released on: 2025-06-04)

### Patch Changes

- 🐛 syn-select with numeric value does not work with 0 ([#892](https://github.com/synergy-design-system/synergy-design-system/issues/892)) ([9e09a8f](https://github.com/synergy-design-system/synergy-design-system/commit/9e09a8f4aad6bbc8de9c855f4cabbaa0e22fc706))

## 2.34.2

(Released on: 2025-05-27)

### Patch Changes

- 🐛 syn-input: Numeric inputs having wrong min/max state when setting the value prop externally ([#881](https://github.com/synergy-design-system/synergy-design-system/issues/881)) ([01a3169](https://github.com/synergy-design-system/synergy-design-system/commit/01a31693a6490fb944391dd85b668619607d643f))

## 2.34.1

(Released on: 2025-05-27)

### Patch Changes

- 🐛 syn-nav-item: syn-icon not in dependencies list ([#879](https://github.com/synergy-design-system/synergy-design-system/issues/879)) ([61c1075](https://github.com/synergy-design-system/synergy-design-system/commit/61c107557e3f0b58aa88a57edaf3b25932a1df59))

## 2.34.0

(Released on: 2025-05-26)

### Minor Changes

- ✨ Make angular ngModel event changeable ([#870](https://github.com/synergy-design-system/synergy-design-system/issues/870)) ([4692c69](https://github.com/synergy-design-system/synergy-design-system/commit/4692c69e919e69d078365f51f9a793330c9da353))

## 2.33.0

(Released on: 2025-05-26)

### Minor Changes

- ✨ number-input - allow clamping via property ([#853](https://github.com/synergy-design-system/synergy-design-system/issues/853)) ([674f310](https://github.com/synergy-design-system/synergy-design-system/commit/674f310b19aad7e02e8b6d0e6346c8cff1a89d94))

## 2.32.0

(Released on: 2025-05-21)

### Minor Changes

- ✨ Add variant="sticky" to syn-side-nav ([#855](https://github.com/synergy-design-system/synergy-design-system/issues/855)) ([0004497](https://github.com/synergy-design-system/synergy-design-system/commit/0004497ff3c35fab1de65fdd70730f5962ffd748))
  > `rail` attribute received a deprecation warning as it will be removed in the next major synergy version (3.0). Please use `variant="rail"` instead.

## 2.31.2

(Released on: 2025-05-20)

### Patch Changes

- 🐛 Angular problem with multiple select and async options ([#867](https://github.com/synergy-design-system/synergy-design-system/issues/867)) ([3508710](https://github.com/synergy-design-system/synergy-design-system/commit/350871007772fd7a5a5ed4cc4239c33b403f7291))

## 2.31.1

(Released on: 2025-05-19)

### Patch Changes

- 🐛 syn-side-nav does not correctly reappear after double-click on burger menu ([#865](https://github.com/synergy-design-system/synergy-design-system/issues/865)) ([fde5c13](https://github.com/synergy-design-system/synergy-design-system/commit/fde5c13426b410fc98a31d21432ab191cdb57392))

## 2.31.0

(Released on: 2025-05-13)

### Minor Changes

- ✨ syn-combobox, syn-select: Allow listbox of syn-select to exceed the input width ([#861](https://github.com/synergy-design-system/synergy-design-system/issues/861)) ([0759a8f](https://github.com/synergy-design-system/synergy-design-system/commit/0759a8f3545200dc9fb93d51ccd4c1e6b503c0b8))

## 2.30.5

(Released on: 2025-05-13)

### Patch Changes

- 🐛 syn-tooltip - box-shadow bleeds into tooltip arrow ([#863](https://github.com/synergy-design-system/synergy-design-system/issues/863)) ([853ed25](https://github.com/synergy-design-system/synergy-design-system/commit/853ed2534f9cc470959501f66453d0e17ec5839f))

## 2.30.4

(Released on: 2025-05-12)

### Patch Changes

- 🐛 Tags expand and push out UI elements in syn-select with multiple enabled and fixed width ([#859](https://github.com/synergy-design-system/synergy-design-system/issues/859)) ([74a33f4](https://github.com/synergy-design-system/synergy-design-system/commit/74a33f423735a1a125582eb868da052809200fe6))

## 2.30.3

(Released on: 2025-05-08)

### Patch Changes

- 🤔 Vendorism rewrites inline comment tickets to github to synergy account ([#860](https://github.com/synergy-design-system/synergy-design-system/issues/860)) ([99c9b43](https://github.com/synergy-design-system/synergy-design-system/commit/99c9b438e0485550215a810c2d33833140ac941e))

## 2.30.2

(Released on: 2025-05-07)

### Patch Changes

- 🐛 Form fields: Allow to set title attribute for the whole component ([#858](https://github.com/synergy-design-system/synergy-design-system/issues/858)) ([affa56b](https://github.com/synergy-design-system/synergy-design-system/commit/affa56bd5d22d93aaf615a1293ff8b4b9f541d22))

## 2.30.1

(Released on: 2025-04-28)

### Patch Changes

- 🐛 syn-input has some paddings which are not aligned with design ([#852](https://github.com/synergy-design-system/synergy-design-system/issues/852)) ([15f110a](https://github.com/synergy-design-system/synergy-design-system/commit/15f110aca5b3e81d1860cf930942a3d1555d6d9b))

## 2.30.0

(Released on: 2025-04-16)

### Minor Changes

- ✨ Let users configure delimiter for syn-select ([#844](https://github.com/synergy-design-system/synergy-design-system/issues/844)) ([b19fe82](https://github.com/synergy-design-system/synergy-design-system/commit/b19fe82ac6e19ad5daf7b776f3bae40044bbe389))

## 2.29.1

(Released on: 2025-04-14)

### Patch Changes

- 🐛 Make the syn-select more robust to allow undefined as value ([#846](https://github.com/synergy-design-system/synergy-design-system/issues/846)) ([87fc921](https://github.com/synergy-design-system/synergy-design-system/commit/87fc921b8ce2f50fc609d6827b7923e1ab27a86e))

## 2.29.0

(Released on: 2025-04-11)

### Minor Changes

- ✨ syn-select should allow numeric types as value ([#842](https://github.com/synergy-design-system/synergy-design-system/issues/842)) ([29156b2](https://github.com/synergy-design-system/synergy-design-system/commit/29156b239a1192ae6bbf0c805543a9e5b286658e))

## 2.28.0

(Released on: 2025-04-10)

### Minor Changes

- ✨ improve delayed loading of system icons ([#837](https://github.com/synergy-design-system/synergy-design-system/issues/837)) ([ab0fab2](https://github.com/synergy-design-system/synergy-design-system/commit/ab0fab2b66402b383c4d974cf16f94b43b8b987b))

## 2.27.0

(Released on: 2025-04-10)

### Minor Changes

- ✨ syn-range should align vertically with other input elements ([#836](https://github.com/synergy-design-system/synergy-design-system/issues/836)) ([680962a](https://github.com/synergy-design-system/synergy-design-system/commit/680962ab95ab95efc36392021480992de8f33352))

## 2.26.4

(Released on: 2025-04-02)

### Patch Changes

- 🐛 dynamically added active tab in angular does not show any panel content ([#832](https://github.com/synergy-design-system/synergy-design-system/issues/832)) ([bb9c1c0](https://github.com/synergy-design-system/synergy-design-system/commit/bb9c1c00333b38f2db2d1a788aff7e42434ae89d))

## 2.26.3

(Released on: 2025-04-01)

### Patch Changes

- 🐛 disabling syn-option does not work when nested in syn-optgroup ([#819](https://github.com/synergy-design-system/synergy-design-system/issues/819)) ([507797e](https://github.com/synergy-design-system/synergy-design-system/commit/507797ec54cc9514e11bc32528ea5fd70d93d2b0))

## 2.26.2

(Released on: 2025-03-31)

### Patch Changes

- 🐛 Upgrade packages to latest versions ([#830](https://github.com/synergy-design-system/synergy-design-system/issues/830)) ([f5fe54f](https://github.com/synergy-design-system/synergy-design-system/commit/f5fe54fb55732b1e3efdf3062d55ee517aef4e81))

## 2.26.1

(Released on: 2025-03-31)

### Patch Changes

- 🐛 Combobox and select not showing selected value if value was initially set via property binding ([#822](https://github.com/synergy-design-system/synergy-design-system/issues/822)) ([bb06d87](https://github.com/synergy-design-system/synergy-design-system/commit/bb06d87e64467d3710acf74868a69372be1225aa))

## 2.26.0

(Released on: 2025-03-27)

### Minor Changes

- ✨ syn-nav-item: Allow opening links in new windows ([#820](https://github.com/synergy-design-system/synergy-design-system/issues/820)) ([7aa93c0](https://github.com/synergy-design-system/synergy-design-system/commit/7aa93c02ebc127aac35aaca7e7ede1e26f637394))

## 2.25.0

(Released on: 2025-03-25)

### Minor Changes

- ✨ syn-details exports content_wrapper as CSS part ([#821](https://github.com/synergy-design-system/synergy-design-system/issues/821)) ([d343f4b](https://github.com/synergy-design-system/synergy-design-system/commit/d343f4b07a70d263824a166e6793d164313bfc22))

## 2.24.1

(Released on: 2025-03-24)

### Patch Changes

- 🐛 Combobox should always show the text content of the option instead of the value ([#816](https://github.com/synergy-design-system/synergy-design-system/issues/816)) ([9999fb8](https://github.com/synergy-design-system/synergy-design-system/commit/9999fb885795019b598bf90fcdbedfe3fa262fcc))

## 2.24.0

(Released on: 2025-03-14)

### Minor Changes

- ✨ provide html linting ([#798](https://github.com/synergy-design-system/synergy-design-system/issues/798)) ([c62acd4](https://github.com/synergy-design-system/synergy-design-system/commit/c62acd45d0c6a15932e25ffd0c327462037c4dab))

## 2.23.0

(Released on: 2025-03-12)

### Minor Changes

- ✨ Allow to override autofill styles for syn-input ([#803](https://github.com/synergy-design-system/synergy-design-system/issues/803)) ([d2f66f9](https://github.com/synergy-design-system/synergy-design-system/commit/d2f66f9eb3d10222a4d157c627f9f4a2ab860820))

## 2.22.6

(Released on: 2025-03-11)

### Patch Changes

- 🐛 setGlobalDefaultSettings does overwrite explicitly set default property values with new default size ([#801](https://github.com/synergy-design-system/synergy-design-system/issues/801)) ([46b3ebd](https://github.com/synergy-design-system/synergy-design-system/commit/46b3ebd5f39f58682995d75e3b665dfd6b800961))

## 2.22.5

(Released on: 2025-03-03)

### Patch Changes

- 🐛 stepper buttons of reused syn-input type=number nodes no longer working ([#796](https://github.com/synergy-design-system/synergy-design-system/issues/796)) ([300d044](https://github.com/synergy-design-system/synergy-design-system/commit/300d044dc59d2678861e9a8306d2ee7a3db5d6c1))

## 2.22.4

(Released on: 2025-02-27)

### Patch Changes

- 🐛 syn-details in angular animates incorrectly when it is set to be open initially via property binding ([#790](https://github.com/synergy-design-system/synergy-design-system/issues/790)) ([e9f50a1](https://github.com/synergy-design-system/synergy-design-system/commit/e9f50a192ed284cd556b3328f1b5fee905bda025))

## 2.22.3

(Released on: 2025-02-27)

### Patch Changes

- 🐛 syn-alert should not emit warnings when closing and a slotted element has focus ([#787](https://github.com/synergy-design-system/synergy-design-system/issues/787)) ([61c8cd3](https://github.com/synergy-design-system/synergy-design-system/commit/61c8cd3453f182c08884b40c7eada1e1c878248f))

## 2.22.2

(Released on: 2025-02-27)

### Patch Changes

- 🐛 syn-card font-size and color of slot content can not be changed ([#792](https://github.com/synergy-design-system/synergy-design-system/issues/792)) ([e3c470c](https://github.com/synergy-design-system/synergy-design-system/commit/e3c470ca7a07d81c06d881a81d7f3ff46829f31b))

## 2.22.1

(Released on: 2025-02-26)

### Patch Changes

- 🐛 syn-select with multiple should not error when value is set to a falsy value ([#788](https://github.com/synergy-design-system/synergy-design-system/issues/788)) ([e0ac297](https://github.com/synergy-design-system/synergy-design-system/commit/e0ac2978f25d4d7632dea465c746cbc649776fe5))

## 2.22.0

(Released on: 2025-02-14)

### Minor Changes

- ✨ UPDATED syn-header to a more compact form by reducing the internal padding-top/bottom from 24px to 12px. New total height is 64px, down from 88px.

  Based on feedback from the stakeholder community, we only provide one header size to ensure our applications are consistent across the whole organization. ([#777](https://github.com/synergy-design-system/synergy-design-system/issues/777)) ([ae9245b](https://github.com/synergy-design-system/synergy-design-system/commit/ae9245b87caa93e9f4edd9a609e83a9d2779a3ce))

## 2.21.1

(Released on: 2025-02-13)

### Patch Changes

- 🐛 Closable syn-alert closes on whole vertical area instead of the close icon only ([#774](https://github.com/synergy-design-system/synergy-design-system/issues/774)) ([3793ab2](https://github.com/synergy-design-system/synergy-design-system/commit/3793ab283cbb26bccc57612eb56bdc90aa3b563b))

## 2.21.0

(Released on: 2025-02-12)

### Minor Changes

- ✨ Allow to set global defaults for Synergy Component props ([#733](https://github.com/synergy-design-system/synergy-design-system/issues/733)) ([d5cf6fb](https://github.com/synergy-design-system/synergy-design-system/commit/d5cf6fbb07a496f142c15e2f021b65a2561a4e3a))

## 2.20.1

(Released on: 2025-02-10)

### Patch Changes

- 🐛 SynTabGroup does not allow nested SynTabGroup as a child ([#766](https://github.com/synergy-design-system/synergy-design-system/issues/766)) ([4ccb938](https://github.com/synergy-design-system/synergy-design-system/commit/4ccb9382b2a40e009761af5aef117751f4230ccb))

## 2.20.0

(Released on: 2025-02-10)

### Minor Changes

- ✨Update shoelace and deps to latest version ([#769](https://github.com/synergy-design-system/synergy-design-system/issues/769)) ([143d88f](https://github.com/synergy-design-system/synergy-design-system/commit/143d88f0a50c47a996be0cb1527629802266800e))

## 2.19.3

(Released on: 2025-02-07)

### Patch Changes

- 🐛 syn-input is overflowing in flex and grid container with fix size ([#768](https://github.com/synergy-design-system/synergy-design-system/issues/768)) ([fb68576](https://github.com/synergy-design-system/synergy-design-system/commit/fb68576ca378466cc3eb22e0f30228d2008e84c3))

## 2.19.2

(Released on: 2025-02-07)

### Patch Changes

- 🐛 Only apply min-width styling for syn-input type="number" with spin buttons ([#767](https://github.com/synergy-design-system/synergy-design-system/issues/767)) ([dfacbcb](https://github.com/synergy-design-system/synergy-design-system/commit/dfacbcbb79768a3cd658e0de440d270fa768fcfb))

## 2.19.1

(Released on: 2025-01-27)

### Patch Changes

- 🐛 Remove warning message in console for syn-header and syn-combobox in dev mode ([#756](https://github.com/synergy-design-system/synergy-design-system/issues/756)) ([724196c](https://github.com/synergy-design-system/synergy-design-system/commit/724196c50bb598bfaf40a30792fc140f2aa704a2))

## 2.19.0

(Released on: 2025-01-27)

### Minor Changes

- ✨ Tree shakable angular components ([#724](https://github.com/synergy-design-system/synergy-design-system/issues/724)) ([d65e323](https://github.com/synergy-design-system/synergy-design-system/commit/d65e323f19b819d533b1b70b146c293e4fddbe2b))

## 2.18.8

(Released on: 2025-01-23)

### Patch Changes

- 🐛 React: style and ref for react19 not working ([#748](https://github.com/synergy-design-system/synergy-design-system/issues/748)) ([b71d73a](https://github.com/synergy-design-system/synergy-design-system/commit/b71d73a2c4d561a9d744c7301606070b179f25c3))

## 2.18.7

(Released on: 2025-01-23)

### Patch Changes

- 🐛 Accessibility error in console when using syn-side-nav as rail ([#752](https://github.com/synergy-design-system/synergy-design-system/issues/752)) ([a5d7d4d](https://github.com/synergy-design-system/synergy-design-system/commit/a5d7d4d33a59af5507940508b374306544745da1))

## 2.18.6

(Released on: 2025-01-20)

### Patch Changes

- 🐛 syn-range Various issues for syn-range ([#742](https://github.com/synergy-design-system/synergy-design-system/issues/742)) ([d6dc350](https://github.com/synergy-design-system/synergy-design-system/commit/d6dc3505576aa65cadb7c78f7a4a44deeffb3e4a))
  - Syn-Range suffix jumps when used with ticks and component is not visible initially ([#727](https://github.com/synergy-design-system/synergy-design-system/issues/727))
  - Tooltip displayed below items with higher stacking context ([#728](https://github.com/synergy-design-system/synergy-design-system/issues/728))
  - Sliding a thumb after clicking on the track does not work without releasing the gesture ([#595](https://github.com/synergy-design-system/synergy-design-system/issues/595))
  - Vue: Range resets all thumb values to the same when using multiple knobs and two way databinding ([#729](https://github.com/synergy-design-system/synergy-design-system/issues/729))

## 2.18.5

(Released on: 2025-01-20)

### Patch Changes

- 🐛 syn-validate: Rendered input should be highlighted as error when loading with an invalid state ([#745](https://github.com/synergy-design-system/synergy-design-system/issues/745)) ([c07e688](https://github.com/synergy-design-system/synergy-design-system/commit/c07e6885a8c1392cd42adfd3877f7869125ced6b))

## 2.18.4

(Released on: 2025-01-20)

### Patch Changes

- 🐛 syn-validate: Validation message not removed when the slotted input is set to readonly or disabled ([#739](https://github.com/synergy-design-system/synergy-design-system/issues/739)) ([12766f0](https://github.com/synergy-design-system/synergy-design-system/commit/12766f008f9c73de2c2f72d49d6830fa2a780b13))

## 2.18.3

(Released on: 2025-01-20)

### Patch Changes

- 🐛 Side-nav not working correctly for some production builds ([#744](https://github.com/synergy-design-system/synergy-design-system/issues/744)) ([c7d5a57](https://github.com/synergy-design-system/synergy-design-system/commit/c7d5a5719edca5e6759d4eae6a20b240e6143ffd))

## 2.18.2

(Released on: 2025-01-17)

### Patch Changes

- 🐛 Checkbox and Radio have different disabled styles ([#740](https://github.com/synergy-design-system/synergy-design-system/issues/740)) ([c2c77d3](https://github.com/synergy-design-system/synergy-design-system/commit/c2c77d3d6c72175b707b1a9808bc117d6daa2674))

## 2.18.1

(Released on: 2025-01-16)

### Patch Changes

- 🐛 Z-index order rendering problem with syn-side-nav in rail mode ([#737](https://github.com/synergy-design-system/synergy-design-system/issues/737)) ([dce8bb2](https://github.com/synergy-design-system/synergy-design-system/commit/dce8bb21a9594a6b6d9bc00b3201907e992dc044))

## 2.18.0

(Released on: 2025-01-15)

### Minor Changes

- ✨ React: Add support for react v19 ([#710](https://github.com/synergy-design-system/synergy-design-system/issues/710)) ([7f9992a](https://github.com/synergy-design-system/synergy-design-system/commit/7f9992a36ea7403c803faff2813b4d506ef1ae26))

## 2.17.0

(Released on: 2025-01-10)

### Minor Changes

- ✨ range: restrain knobs via property ([#725](https://github.com/synergy-design-system/synergy-design-system/issues/725)) ([3dcbfe2](https://github.com/synergy-design-system/synergy-design-system/commit/3dcbfe224ede07866358c86b07e48744969e5ec4))

## 2.16.0

(Released on: 2025-01-08)

### Minor Changes

- ✨ syn-select: dropdown items should be same size as the select itself ([#707](https://github.com/synergy-design-system/synergy-design-system/issues/707)) ([a4e5703](https://github.com/synergy-design-system/synergy-design-system/commit/a4e5703b9c1280ad1711f748d3825ee4f6e3806c))

## 2.15.2

(Released on: 2025-01-07)

### Patch Changes

- 🐛 Various issues with syn-combobox ([#723](https://github.com/synergy-design-system/synergy-design-system/issues/723)) ([744c485](https://github.com/synergy-design-system/synergy-design-system/commit/744c485a7c24636f5f7cdd9f61f6640e593fcb8b))
  - Fixed a bug in `<syn-combobox>` that results in incorrect toggling of the open state, when using the expand icon ([#719](https://github.com/synergy-design-system/synergy-design-system/issues/719))
  - Fixed a bug in `<syn-combobox>` when using optgroups their label is not shown ([#712](https://github.com/synergy-design-system/synergy-design-system/issues/712))
  - Fixed a bug in `<syn-combobox>` that results in added custom styles to syn-options are not applied ([#714](https://github.com/synergy-design-system/synergy-design-system/issues/714))

## 2.15.1

(Released on: 2024-12-20)

### Patch Changes

- 🐛 Indentation of nested nav-items in side-nav is not shown correctly for firefox ([#722](https://github.com/synergy-design-system/synergy-design-system/issues/722)) ([916a79d](https://github.com/synergy-design-system/synergy-design-system/commit/916a79dd4a7cc6bac079d76464bffdbbfc624b51))

## 2.15.0

(Released on: 2024-12-11)

### Minor Changes

- ✨ adjust padding for syn-menu + syn-option checkmarks ([#682](https://github.com/synergy-design-system/synergy-design-system/issues/682)) ([09447c6](https://github.com/synergy-design-system/synergy-design-system/commit/09447c6ad2bcab3847375b21d74d4893f07095d4))

## 2.14.4

(Released on: 2024-12-10)

### Patch Changes

- 🐛 Align prefixes, suffixes and build-in icons to design ([#709](https://github.com/synergy-design-system/synergy-design-system/issues/709)) ([b91fa56](https://github.com/synergy-design-system/synergy-design-system/commit/b91fa56004070cffcd6f59989b7d783c3fac4cb9))

## 2.14.3

(Released on: 2024-12-05)

### Patch Changes

-  🐛 select does not respect async value property anymore ([#705](https://github.com/synergy-design-system/synergy-design-system/issues/705)) ([f4fc645](https://github.com/synergy-design-system/synergy-design-system/commit/f4fc645092ab6a902e66c7e59aeb1a5178e3956a))

## 2.14.2

(Released on: 2024-12-04)

### Patch Changes

-  🐛 Change active tab via active property of syn-tab ([#701](https://github.com/synergy-design-system/synergy-design-system/issues/701)) ([2f84cbe](https://github.com/synergy-design-system/synergy-design-system/commit/2f84cbe961b19247d829ec93c379778784ca1b74))

## 2.14.1

(Released on: 2024-11-29)

### Patch Changes

- 🤔 Adjust Paddings for syn-prio-nav ([#691](https://github.com/synergy-design-system/synergy-design-system/issues/691)) ([2c2937b](https://github.com/synergy-design-system/synergy-design-system/commit/2c2937b3d4e4c847e9cdd3df55555cc8085a4b74))

## 2.14.0

(Released on: 2024-11-29)

### Minor Changes

- ✨ DX: Angular should allow using boolean attributes without square brackets in templates ([#694](https://github.com/synergy-design-system/synergy-design-system/issues/694)) ([78e82b8](https://github.com/synergy-design-system/synergy-design-system/commit/78e82b8bbecd427b4f6bac188537cbe19bdf5a5a))

## 2.13.0

(Released on: 2024-11-28)

### Minor Changes

- ✨ Update packages to latest versions ([#688](https://github.com/synergy-design-system/synergy-design-system/issues/688)) ([37fd055](https://github.com/synergy-design-system/synergy-design-system/commit/37fd055f0b4d067ea1afecb90a1bd1390de4d382))
  - Upgrade Shoelace@2.18.0
    - Added the .focus function to `<syn-radio-group>` [shoelace#2192](https://github.com/shoelace-style/shoelace/pull/2192)
    - Fixed a bug in `<syn-tab-group>` when removed from the DOM too quickly [shoelace#2218](https://github.com/shoelace-style/shoelace/pull/2218)
    - Fixed a bug with `<syn-select>` not respecting its initial value [shoelace#2204](https://github.com/shoelace-style/shoelace/pull/2204)
    - Fixed a bug with certain bundlers when using dynamic imports [shoelace#2210](https://github.com/shoelace-style/shoelace/pull/2210)
    - Fixed a bug in `<syn-textarea>` causing scroll jumping when using resize="auto" [shoelace#2182](https://github.com/shoelace-style/shoelace/pull/2182)
    - Fixed a bug in `<syn-select>` that caused multi-selects without placeholders to have the wrong padding [shoelace#2194](https://github.com/shoelace-style/shoelace/pull/2194)
    - Fixed a bug in `<syn-tooltip>` that caused a memory leak in disconnected elements [shoelace#2226](https://github.com/shoelace-style/shoelace/pull/2226)
    - Fixed a bug in `<syn-select>` that caused an exception in an edge case using Edge + autofill [shoelace#2221](https://github.com/shoelace-style/shoelace/pull/2221)
    - Updated all checks for directionality to use this.localize.dir() instead of el.matches(:dir(rtl)) so older browsers don’t error out [shoelace#2188](https://github.com/shoelace-style/shoelace/pull/2188)
  - Add support for Angular@19

## 2.12.1

(Released on: 2024-11-22)

### Patch Changes

- 🤔 Syn-radio uses wrong line-height when in multi-line mode ([#681](https://github.com/synergy-design-system/synergy-design-system/issues/681)) ([1638bd9](https://github.com/synergy-design-system/synergy-design-system/commit/1638bd91a55f45fedc3eada4b69c525c150b26a3))

## 2.12.0

(Released on: 2024-11-21)

### Minor Changes

- ✨ provide accessible solution for validation via `<syn-validate>` ([#599](https://github.com/synergy-design-system/synergy-design-system/issues/599)) ([f8ef81a](https://github.com/synergy-design-system/synergy-design-system/commit/f8ef81a4a61af27fcb6de2c03ce13ef502fcb732))

## 2.11.8

(Released on: 2024-11-15)

### Patch Changes

- 🐛 syn-alert's left border does not reach the edge anymore ([#676](https://github.com/synergy-design-system/synergy-design-system/issues/676)) ([83eebd8](https://github.com/synergy-design-system/synergy-design-system/commit/83eebd8ac4762fc57c4470aaf99fcdc2143f542d))

## 2.11.7

(Released on: 2024-11-11)

### Patch Changes

- 🤔 Vue: Using registerIconLibrary with wrappers lead to bigger bundle size ([#670](https://github.com/synergy-design-system/synergy-design-system/issues/670)) ([61a13af](https://github.com/synergy-design-system/synergy-design-system/commit/61a13afe843f113a7e8d76f9e2eb3d8089df73fe))

## 2.11.6

(Released on: 2024-11-08)

### Patch Changes

- 🐛 syn-prio-nav takes size of prio menu into account when it's not shown ([#665](https://github.com/synergy-design-system/synergy-design-system/issues/665)) ([3218669](https://github.com/synergy-design-system/synergy-design-system/commit/3218669c14a89b0f613edddb0d0c2866a2b0a48e))

## 2.11.5

(Released on: 2024-11-05)

### Patch Changes

- 🐛 Add default entry for default export for better tooling compatibility ([#668](https://github.com/synergy-design-system/synergy-design-system/issues/668)) ([c1206e9](https://github.com/synergy-design-system/synergy-design-system/commit/c1206e9dce7e4d45a6b8d5569ad2163b735b9497))

## 2.11.4

(Released on: 2024-10-25)

### Patch Changes

- 🐛 Make attribute:false properties work with all wrappers ([#658](https://github.com/synergy-design-system/synergy-design-system/issues/658)) ([6bf63e9](https://github.com/synergy-design-system/synergy-design-system/commit/6bf63e93ca36c4eed2e823bef856b8be72ed3be0))

## 2.11.3

(Released on: 2024-10-24)

### Patch Changes

- 🐛 Incorrect scaling of syn-icon with font-size if using spritesheet ([#656](https://github.com/synergy-design-system/synergy-design-system/issues/656)) ([593cbc4](https://github.com/synergy-design-system/synergy-design-system/commit/593cbc4aec47866bed8316ac0acb63a03de0e7bf))

## 2.11.2

(Released on: 2024-10-23)

### Patch Changes

- 🐛 Incorrect validations in angular forms ([#655](https://github.com/synergy-design-system/synergy-design-system/issues/655)) ([cb3a3fc](https://github.com/synergy-design-system/synergy-design-system/commit/cb3a3fc551620d0ff27e7284f0c26221eaf125b0))

## 2.11.1

(Released on: 2024-10-16)

### Patch Changes

- 🐛 syn-tab-group may throw an error when unmounted too quick ([#653](https://github.com/synergy-design-system/synergy-design-system/issues/653)) ([6ac5b37](https://github.com/synergy-design-system/synergy-design-system/commit/6ac5b378b3b60babdf7eb68e00a53211b42992e4))

## 2.11.0

(Released on: 2024-10-11)

### Minor Changes

- ✨ Update Shoelace to 2.17.1 ([#641](https://github.com/synergy-design-system/synergy-design-system/issues/641)) ([86fd83b](https://github.com/synergy-design-system/synergy-design-system/commit/86fd83b528be24abc8dd8427604c7fd62e8c1ff2))

## 2.10.2

(Released on: 2024-10-11)

### Patch Changes

- 🐛 Various issues with syn-prio-nav ([#645](https://github.com/synergy-design-system/synergy-design-system/issues/645)) ([f509e94](https://github.com/synergy-design-system/synergy-design-system/commit/f509e94672d494aa6393cf3287a749ca8eeee1ed))
  - Fixed a bug in `<syn-side-nav>` that results in the parent syn-nav-item incorrectly remained the selected state ([#582](https://github.com/synergy-design-system/synergy-design-system/issues/582))
  - Fixed a bug in `<syn-nav-item>` that results in a bad text alignment using the href attribute ([#631](https://github.com/synergy-design-system/synergy-design-system/issues/631))
  - Updated the `<syn-prio-nav>` shrinking mechanism to have a better UX ([#410](https://github.com/synergy-design-system/synergy-design-system/issues/410))
  - Fixed a misalignment in the `<syn-nav-item>` if using horizontal attribute and a prefix icon ([#409](https://github.com/synergy-design-system/synergy-design-system/issues/409))
  - Fixed a misalignment in the `<syn-nav-item>` where the shrinked drop down text and icon was not centered to the other items ([#630](https://github.com/synergy-design-system/synergy-design-system/issues/630))
  - Fixed a bug in the `<syn-prio-nav` where the items where hidden too early because of wrong calculations ([#639](https://github.com/synergy-design-system/synergy-design-system/issues/639))

## 2.10.1

(Released on: 2024-10-02)

### Patch Changes

- 🐛 syn-prio-nav: priority menu position is always calculated from the absolute left of the document ([#608](https://github.com/synergy-design-system/synergy-design-system/issues/608)) ([06a7974](https://github.com/synergy-design-system/synergy-design-system/commit/06a7974b6f6e93dbe7b6eee66e0c1ede99377629))

## 2.10.0

(Released on: 2024-10-02)

### Minor Changes

- ✨ syn-radio-group should allow to set focus programmatically ([#638](https://github.com/synergy-design-system/synergy-design-system/issues/638)) ([6a81714](https://github.com/synergy-design-system/synergy-design-system/commit/6a81714e1ec29ccffe0324e78cba693d1f64091d))

## 2.9.0

(Released on: 2024-09-27)

### Minor Changes

- ✨ add support for folder dnd in syn-file ([#616](https://github.com/synergy-design-system/synergy-design-system/issues/616)) ([114893b](https://github.com/synergy-design-system/synergy-design-system/commit/114893b7422ae86acd5893fc3f212054ce7e297e))

## 2.8.1

(Released on: 2024-09-26)

### Patch Changes

- 🐛 syn-combobox: Keyboard navigation not working after text was entered ([#634](https://github.com/synergy-design-system/synergy-design-system/issues/634)) ([077d010](https://github.com/synergy-design-system/synergy-design-system/commit/077d010c25995663e521e2eafa065612db1cb739))

## 2.8.0

(Released on: 2024-09-24)

### Minor Changes

- ✨add syn-combobox ([#542](https://github.com/synergy-design-system/synergy-design-system/issues/542)) ([9be251b](https://github.com/synergy-design-system/synergy-design-system/commit/9be251b327f9ea63fb29c1194d2471d87c195ed4))

## 2.7.3

(Released on: 2024-09-16)

### Patch Changes

- 🤔 Build: Use prettier for formatting generated framework wrappers ([#611](https://github.com/synergy-design-system/synergy-design-system/issues/611)) ([a6b2c90](https://github.com/synergy-design-system/synergy-design-system/commit/a6b2c90f9efd411ae5b6adc71a8ae559114dc651))

## 2.7.2

(Released on: 2024-09-13)

### Patch Changes

- 🐛 Wrong font weight for text content in button ([#606](https://github.com/synergy-design-system/synergy-design-system/issues/606)) ([42f3054](https://github.com/synergy-design-system/synergy-design-system/commit/42f3054cb7652ab16e5e276e499f6c60eeebf81b))

## 2.7.1

(Released on: 2024-09-05)

### Patch Changes

- 🐛 syn-icon-button is not honoring 'currentColor' correctly ([#597](https://github.com/synergy-design-system/synergy-design-system/issues/597)) ([670528c](https://github.com/synergy-design-system/synergy-design-system/commit/670528c9ebdec2465e905141fe6930204aceca56))

## 2.7.0

(Released on: 2024-08-23)

### Minor Changes

- ✨ Upgrade packages to latest versions ([#592](https://github.com/synergy-design-system/synergy-design-system/issues/592)) ([e43c563](https://github.com/synergy-design-system/synergy-design-system/commit/e43c5630b6c43ef855af6815604c7649376104ee)), closes [#2078](https://github.com/synergy-design-system/synergy-design-system/issues/2078) [#2063](https://github.com/synergy-design-system/synergy-design-system/issues/2063) [#2041](https://github.com/synergy-design-system/synergy-design-system/issues/2041) [#2041](https://github.com/synergy-design-system/synergy-design-system/issues/2041) [#2116](https://github.com/synergy-design-system/synergy-design-system/issues/2116) [#2121](https://github.com/synergy-design-system/synergy-design-system/issues/2121) [#1992](https://github.com/synergy-design-system/synergy-design-system/issues/1992) [#2079](https://github.com/synergy-design-system/synergy-design-system/issues/2079) [#2009](https://github.com/synergy-design-system/synergy-design-system/issues/2009) [#1967](https://github.com/synergy-design-system/synergy-design-system/issues/1967) [#1947](https://github.com/synergy-design-system/synergy-design-system/issues/1947) [#1974](https://github.com/synergy-design-system/synergy-design-system/issues/1974) [#1985](https://github.com/synergy-design-system/synergy-design-system/issues/1985) [#2001](https://github.com/synergy-design-system/synergy-design-system/issues/2001)

## 2.6.0

(Released on: 2024-08-23)

### Minor Changes

- ✨ syn-range ([#551](https://github.com/synergy-design-system/synergy-design-system/issues/551)) ([ee0f1fa](https://github.com/synergy-design-system/synergy-design-system/commit/ee0f1fa27dbaf8fe2fac840fba9cc2274715e377))

## 2.5.0

(Released on: 2024-08-19)

### Minor Changes

- ✨ create syn-file ([#563](https://github.com/synergy-design-system/synergy-design-system/issues/563)) ([181f121](https://github.com/synergy-design-system/synergy-design-system/commit/181f121ee87e43ba0381ec4288470d3414467d8e))

## 2.4.3

(Released on: 2024-07-24)

### Patch Changes

- 🤔 syn-side-nav and syn-details may throw an error when unmounted too quick ([#565](https://github.com/synergy-design-system/synergy-design-system/issues/565)) ([c308e28](https://github.com/synergy-design-system/synergy-design-system/commit/c308e28cd3dbdd452273b1c1d80344c3f378f1dc))

## 2.4.2

(Released on: 2024-07-17)

### Patch Changes

- 🤔 Typescript error on vue components with no properties ([#558](https://github.com/synergy-design-system/synergy-design-system/issues/558)) ([8564df1](https://github.com/synergy-design-system/synergy-design-system/commit/8564df1880fc6e17b6dc077a1cde7c4262705699))

## 2.4.1

(Released on: 2024-06-25)

### Patch Changes

- 🤔 added invalid state to syn-select ([#517](https://github.com/synergy-design-system/synergy-design-system/issues/517)) ([ac290d1](https://github.com/synergy-design-system/synergy-design-system/commit/ac290d16dd208342d2c2565259895bf8eca62a96))

## 2.4.0

(Released on: 2024-06-21)

### Minor Changes

- ✨ Add open / close handling for side-nav in rail mode for keyboard focus ([#513](https://github.com/synergy-design-system/synergy-design-system/issues/513)) ([ab1ccc2](https://github.com/synergy-design-system/synergy-design-system/commit/ab1ccc24837dcbf5b56195f4f31c03555b47d2f6))

## 2.3.0

(Released on: 2024-06-21)

### Minor Changes

- ✨ syn-details ([#468](https://github.com/synergy-design-system/synergy-design-system/issues/468)) ([e064922](https://github.com/synergy-design-system/synergy-design-system/commit/e064922ef435f3173db12548375e6032d281421a))

## 2.2.1

(Released on: 2024-06-20)

### Patch Changes

- 🤔 syn-tab-group may throw an error when unmounted too quick ([#512](https://github.com/synergy-design-system/synergy-design-system/issues/512)) ([49ca556](https://github.com/synergy-design-system/synergy-design-system/commit/49ca55659358577973122fff9059a6c36b5343d9))

## 2.2.0

(Released on: 2024-06-18)

### Minor Changes

- ✨ Styles Package ([#495](https://github.com/synergy-design-system/synergy-design-system/issues/495)) ([5e7b3dc](https://github.com/synergy-design-system/synergy-design-system/commit/5e7b3dc54bc9d94060fafc8119648e9e01bd07b7))

## 2.1.0

(Released on: 2024-06-18)

### Minor Changes

- ✨ syn-tab ([#496](https://github.com/synergy-design-system/synergy-design-system/issues/496)) ([921299e](https://github.com/synergy-design-system/synergy-design-system/commit/921299e8f37db2b0a5f3e53a891f8f03ce39e12d))

## 2.0.0

(Released on: 2024-06-05)

### Patch Changes

- 🤔 v2 breaking changes ([#448](https://github.com/synergy-design-system/synergy-design-system/issues/448)) ([b251fa7](https://github.com/synergy-design-system/synergy-design-system/commit/b251fa72ec6668d005eed23c561e901dc050ab83))

### BREAKING CHANGES

- syn-header - Deprecate default slot in favor of label slot
- syn-header - fix attribute naming
- syn-prio-nav - Deprecated prop "priority-menu-label"
- syn-side-nav - Adjust default width of open sidenav
- syn-card - Rename nested prop to sharp
- Wrappers - Remove deprecated methods in wrappers

## 1.27.0

(Released on: 2024-06-05)

### Minor Changes

- ✨ icon-only button ([#498](https://github.com/synergy-design-system/synergy-design-system/issues/498)) ([d223e2c](https://github.com/synergy-design-system/synergy-design-system/commit/d223e2cd649fce2bb9109798613d4b7c60ce2117))

## 1.26.3

(Released on: 2024-06-05)

### Patch Changes

- 🤔  syn-nav-item getting too wide when in syn-side-nav with keyboard navigation ([#503](https://github.com/synergy-design-system/synergy-design-system/issues/503)) ([e297474](https://github.com/synergy-design-system/synergy-design-system/commit/e2974749b8a3d19b3a7c1ecd3fda0f1855ceca7c))

## 1.26.2

(Released on: 2024-06-05)

### Patch Changes

- 🤔 Support Angular@18 ([#502](https://github.com/synergy-design-system/synergy-design-system/issues/502)) ([10cb7fc](https://github.com/synergy-design-system/synergy-design-system/commit/10cb7fc47c951a9dfb0ea1f6070780262c0632c4))

## 1.26.1

(Released on: 2024-06-03)

### Patch Changes

- 🤔 Nav-item has incorrect hover state when :focus ([#497](https://github.com/synergy-design-system/synergy-design-system/issues/497)) ([ace15b3](https://github.com/synergy-design-system/synergy-design-system/commit/ace15b3c67a88c8136ce97aa4df522f1d18eded5))

## 1.26.0

(Released on: 2024-05-15)

### Minor Changes

- ✨ syn-breadcrumb ([#470](https://github.com/synergy-design-system/synergy-design-system/issues/470)) ([3f15e28](https://github.com/synergy-design-system/synergy-design-system/commit/3f15e28c60829f344d07c3751d19e1cf8787e64e))

## 1.25.0

(Released on: 2024-05-15)

### Minor Changes

- ✨ syn-card ([#467](https://github.com/synergy-design-system/synergy-design-system/issues/467)) ([6fa03de](https://github.com/synergy-design-system/synergy-design-system/commit/6fa03def4564236b737df851880902da03b4f47d))

## 1.24.1

(Released on: 2024-05-15)

### Patch Changes

- 🤔 syn-header label uses wrong text color ([#487](https://github.com/synergy-design-system/synergy-design-system/issues/487)) ([a09ea5e](https://github.com/synergy-design-system/synergy-design-system/commit/a09ea5ea26610b3e1107ed9b742050a4f53c0947))

## 1.24.0

(Released on: 2024-05-13)

### Minor Changes

- ✨ expose native element in vue and angular wrapper ([#478](https://github.com/synergy-design-system/synergy-design-system/issues/478)) ([c70a7d6](https://github.com/synergy-design-system/synergy-design-system/commit/c70a7d6c88709fa9262279092eebc653d1e2402d))

## 1.23.1

(Released on: 2024-05-08)

### Patch Changes

- 🤔 Syn-Checkbox uses wrong line-height when in multi-line mode ([#456](https://github.com/synergy-design-system/synergy-design-system/issues/456)) ([b072591](https://github.com/synergy-design-system/synergy-design-system/commit/b072591bb1c8e6052cbff96936905c173ec64ce5))

## 1.23.0

(Released on: 2024-05-08)

### Minor Changes

- ✨ syn-dialog ([#458](https://github.com/synergy-design-system/synergy-design-system/issues/458)) ([7247f0c](https://github.com/synergy-design-system/synergy-design-system/commit/7247f0cca654ea10ec5968d92175e546c43515cd))

## 1.22.0

(Released on: 2024-04-29)

### Minor Changes

- ✨ syn-spinner ([#421](https://github.com/synergy-design-system/synergy-design-system/issues/421)) ([455400f](https://github.com/synergy-design-system/synergy-design-system/commit/455400f17a4862e85a7464c5507ee09623dff3fd))

## 1.21.0

(Released on: 2024-04-26)

### Minor Changes

- ✨ tooltip ([#451](https://github.com/synergy-design-system/synergy-design-system/issues/451)) ([b6f3958](https://github.com/synergy-design-system/synergy-design-system/commit/b6f395846b00598273d0287daa98a64f82b75699))

## 1.20.2

(Released on: 2024-04-26)

### Patch Changes

- 🤔 chevron of syn-nav-item using wrong symbol ([#447](https://github.com/synergy-design-system/synergy-design-system/issues/447)) ([f1c2023](https://github.com/synergy-design-system/synergy-design-system/commit/f1c202329eebb7d4c480bceab2f7d63adf267c64))

## 1.20.1

(Released on: 2024-04-23)

### Patch Changes

- 🤔 Flickering of side-nav if changing its width via css variable ([#445](https://github.com/synergy-design-system/synergy-design-system/issues/445)) ([4c98710](https://github.com/synergy-design-system/synergy-design-system/commit/4c98710d4dec9005340ed329086972f9da0ab1e9))

## 1.20.0

(Released on: 2024-04-23)

### Minor Changes

- ✨ syn-alert ([#427](https://github.com/synergy-design-system/synergy-design-system/issues/427)) ([961f16c](https://github.com/synergy-design-system/synergy-design-system/commit/961f16c08da28958e5854270b98c096f0127bdad))

## 1.19.0

(Released on: 2024-04-23)

### Minor Changes

- ✨ progress-bar ([#423](https://github.com/synergy-design-system/synergy-design-system/issues/423)) ([587d2ad](https://github.com/synergy-design-system/synergy-design-system/commit/587d2adad36266d5e2bd3aadad2c7350c5b8aa34))

## 1.18.0

(Released on: 2024-04-23)

### Minor Changes

- ✨ progress ring ([#422](https://github.com/synergy-design-system/synergy-design-system/issues/422)) ([d7606fe](https://github.com/synergy-design-system/synergy-design-system/commit/d7606fe56e24f4a7cf82c6670f00b18977d3784b))

## 1.17.2

(Released on: 2024-04-23)

### Patch Changes

- 🤔 update dependencies ([#438](https://github.com/synergy-design-system/synergy-design-system/issues/438)) ([f3d648b](https://github.com/synergy-design-system/synergy-design-system/commit/f3d648b2071214cd6d58ff18d66e434dd32bfc76))

## 1.17.1

(Released on: 2024-04-23)

### Patch Changes

- 🤔 syn-text-area may throw an error when unmounted too quick ([#437](https://github.com/synergy-design-system/synergy-design-system/issues/437)) ([096f99f](https://github.com/synergy-design-system/synergy-design-system/commit/096f99fb92c13508ea3a32bc648ff555dd36fad1))

## 1.17.0

(Released on: 2024-04-19)

### Minor Changes

- ✨ Angular: Allow two way data binding component wrappers ([#420](https://github.com/synergy-design-system/synergy-design-system/issues/420)) ([7c9c6a6](https://github.com/synergy-design-system/synergy-design-system/commit/7c9c6a6aab568c868c337c1c117c66cca141b694))

## 1.16.0

(Released on: 2024-04-12)

### Minor Changes

- ✨ upgrade shoelace to 2.15.0 ([#411](https://github.com/synergy-design-system/synergy-design-system/issues/411)) ([6d4eba7](https://github.com/synergy-design-system/synergy-design-system/commit/6d4eba7ca73a8959cb25e6d9d3a8d33468be61d3))
  - See detailed changelog at https://shoelace.style/resources/changelog#id_2_15_0.
  - Added the sync property to `<syn-dropdown>` so the menu can easily sync sizes with the trigger element
  - Fixed a bug in `<syn-icon>` that did not properly apply mutators to spritesheets
  - Fixed a bug in .syn-scroll-lock causing layout shifts
  - Fixed a bug in `<syn-select>` that caused the menu to not close when rendered in a shadow root
  - Fixed a bug in the submenu controller that allowed two submenus to be open at the same time
  - Fixed a bug in `<syn-select>` where the tag size wouldn’t update with the control’s size
  - Fixed a bug in `<syn-checkbox>` and `<syn-switch>` where the color of the required content wasn’t applying correctly
  - Fixed a bug in `<syn-checkbox>` where help text was incorrectly styled
  - Fixed a bug in `<syn-input>` that prevented the control from receiving focus when clicking over the clear button

## 1.15.0

(Released on: 2024-04-08)

### Minor Changes

- ✨ add syn-side-nav, syn-nav-item, syn-prio-nav ([#364](https://github.com/synergy-design-system/synergy-design-system/issues/364)) ([fd9b821](https://github.com/synergy-design-system/synergy-design-system/commit/fd9b82138385f2708003ce18d9c118b7a8fb7925))

## 1.14.0

(Released on: 2024-03-28)

### Minor Changes

- ✨ syn-badge ([#390](https://github.com/synergy-design-system/synergy-design-system/issues/390)) ([a44d683](https://github.com/synergy-design-system/synergy-design-system/commit/a44d683b35e984bfbdac093dba5abd04c74f33c0))

## 1.13.0

(Released on: 2024-03-25)

### Minor Changes

- ✨ syn-divider in syn-dropdown should have a color syn-color-neutral-200 ([#386](https://github.com/synergy-design-system/synergy-design-system/issues/386)) ([b9fc00b](https://github.com/synergy-design-system/synergy-design-system/commit/b9fc00bba664b5e3a550df3d8bcca544ad6e04ed))

## 1.12.0

(Released on: 2024-03-18)

### Minor Changes

- ✨ drop-down ([#367](https://github.com/synergy-design-system/synergy-design-system/issues/367)) ([562daf8](https://github.com/synergy-design-system/synergy-design-system/commit/562daf8b06627b7d44a3f06210b3202c7eee9540))

## 1.11.0

(Released on: 2024-03-07)

### Minor Changes

- ✨ add border-radius and roundings to syn-tag ([#357](https://github.com/synergy-design-system/synergy-design-system/issues/357)) ([72ca994](https://github.com/synergy-design-system/synergy-design-system/commit/72ca994be047a04c07c49873578d74ed6adbe548))

## 1.10.1

(Released on: 2024-03-07)

### Patch Changes

- 🤔 syn-icon-button has a border-radius ([#358](https://github.com/synergy-design-system/synergy-design-system/issues/358)) ([fc59185](https://github.com/synergy-design-system/synergy-design-system/commit/fc591858578f2a7f64a38548e98a14abee4621ac))

## 1.10.0

(Released on: 2024-02-28)

### Minor Changes

- ✨ Create syn-header ([#331](https://github.com/synergy-design-system/synergy-design-system/issues/331)) ([acde61d](https://github.com/synergy-design-system/synergy-design-system/commit/acde61d762dd4123aae553227f3af2015e824208))

## 1.9.0

(Released on: 2024-02-28)

### Minor Changes

- ✨ upgrade shoelace to 2.14.0 ([#348](https://github.com/synergy-design-system/synergy-design-system/issues/348)) ([a00dcb9](https://github.com/synergy-design-system/synergy-design-system/commit/a00dcb9fd85e7271c8923d8256a6fea3ecdcb5d6))
  - See detailed changelog at https://shoelace.style/resources/changelog#id_2_14_0.
  - Added help text to `<syn-checkbox>`
  - Added help text to `<syn-switch>`
  - Fixed a bug in `<syn-option>` that caused HTML tags to be included in getTextLabel()
  - Fixed a bug in `<syn-option>` that caused slotted content to show up when calling getTextLabel()
  - Fixed a bug in `<syn-input>` and `<syn-textarea>` that made it work differently from `<input>` and `<textarea>` when using defaults
  - Fixed a bug in `<syn-select>` that prevented it from closing when tabbing to another select inside a shadow root
  - Fixed a bug that caused form controls to submit even after they were removed from the DOM
  - Fixed a bug that caused empty `<syn-radio-group>` elements to log an error in the console
  - Improved “close” behavior of multiple components in supportive browsers using the CloseWatcher API

## 1.8.0

(Released on: 2024-02-27)

### Minor Changes

- ✨ syn-drawer ([#320](https://github.com/synergy-design-system/synergy-design-system/issues/320)) ([ce20a42](https://github.com/synergy-design-system/synergy-design-system/commit/ce20a42f9f90eb5b38c0ae84f99d4a8db2e08613))

## 1.7.0

(Released on: 2024-02-09)

### Minor Changes

- ✨ Improve events export in framework wrapper ([#307](https://github.com/synergy-design-system/synergy-design-system/issues/307)) ([fc33867](https://github.com/synergy-design-system/synergy-design-system/commit/fc33867dcbb3e602479b67999f76234d51ff31aa))

## 1.6.1

(Released on: 2024-02-07)

### Patch Changes

- 🤔 Vue two way data binding does not honor the provided default value ([#308](https://github.com/synergy-design-system/synergy-design-system/issues/308)) ([507f0ca](https://github.com/synergy-design-system/synergy-design-system/commit/507f0ca31d8bfb301edc47582aefbece6decab40))

## 1.6.0

(Released on: 2024-02-01)

### Minor Changes

- ✨ update number input ([#287](https://github.com/synergy-design-system/synergy-design-system/issues/287)) ([123bffd](https://github.com/synergy-design-system/synergy-design-system/commit/123bffd3ec2d915e9fde84ed987da9e97d407563))

## 1.5.1

(Released on: 2024-01-31)

### Patch Changes

- 🤔 disabled button uses wrong color ([#284](https://github.com/synergy-design-system/synergy-design-system/issues/284)) ([028fbd1](https://github.com/synergy-design-system/synergy-design-system/commit/028fbd158f0e8e36c908054fdc672d267ad3503e))

## 1.5.0

(Released on: 2024-01-30)

### Minor Changes

- ✨ syn-select / syn-option / syn-optgroup ([#274](https://github.com/synergy-design-system/synergy-design-system/issues/274)) ([25c6788](https://github.com/synergy-design-system/synergy-design-system/commit/25c678829e58a173c0fc23005a4f724b6d792dd7))

## 1.4.1

(Released on: 2024-01-24)

### Patch Changes

- 🤔 Update project dependencies ([#276](https://github.com/synergy-design-system/synergy-design-system/issues/276)) ([9aa94be](https://github.com/synergy-design-system/synergy-design-system/commit/9aa94beb8f1191862d7cf48617af2d1994a6df9c))

## 1.4.0

(Released on: 2024-01-22)

### Minor Changes

- ✨ add syn-divider ([#271](https://github.com/synergy-design-system/synergy-design-system/issues/271)) ([2848dea](https://github.com/synergy-design-system/synergy-design-system/commit/2848dea5fb5c976909b18fd20d66f5d7015724be))

## 1.3.0

(Released on: 2024-01-19)

### Minor Changes

- ✨update icons ([#273](https://github.com/synergy-design-system/synergy-design-system/issues/273)) ([8677925](https://github.com/synergy-design-system/synergy-design-system/commit/8677925421d09f65c3aa8e056013b0cba8354f9a))

## 1.2.2

(Released on: 2024-01-15)

### Patch Changes

- 🤔 Update to shoelace 2.12.0 ([#257](https://github.com/synergy-design-system/synergy-design-system/issues/257)) ([42b1c26](https://github.com/synergy-design-system/synergy-design-system/commit/42b1c268688a32290ab67795c758c96b5a382aff))
  - See detailed changelog at https://shoelace.style/resources/changelog#id_2_12_0.
  - Added the ability to call form.checkValidity() and it will use Shoelace’s custom checkValidity() handler.
  - Fixed a bug with form controls removing the custom validity handlers from the form
  - Fixed a bug in form control components that used a form property, but not an attribute

## 1.2.1

(Released on: 2024-01-15)

### Patch Changes

- 🤔 Syn-Button Spacing ([#254](https://github.com/synergy-design-system/synergy-design-system/issues/254)) ([808db09](https://github.com/synergy-design-system/synergy-design-system/commit/808db09668e0bd1871d894cfaf3433d39ce41637))

## 1.2.0

(Released on: 2024-01-12)

### Minor Changes

- ✨ add syn-tag ([#217](https://github.com/synergy-design-system/synergy-design-system/issues/217)) ([da91945](https://github.com/synergy-design-system/synergy-design-system/commit/da91945d1e7f4e5bb5cc2efd36e70f790c5663ad))

## 1.1.0

(Released on: 2024-01-11)

### Minor Changes

- ✨ add syn-icon-button ([#211](https://github.com/synergy-design-system/synergy-design-system/issues/211)) ([2a460be](https://github.com/synergy-design-system/synergy-design-system/commit/2a460be6bdad09c3a7b0fb211e92b26d71d5408e))

## 1.0.2

(Released on: 2023-12-14)

### Patch Changes

- 📚 improve links in documentation ([#224](https://github.com/synergy-design-system/synergy-design-system/issues/224)) ([f55934c](https://github.com/synergy-design-system/synergy-design-system/commit/f55934c34c6c53b0f7c9a5afa8d91bc520df4fdf))

## 1.0.1

(Released on: 2023-12-06)

### Patch Changes

- improve changelogs ([#213](https://github.com/synergy-design-system/synergy-design-system/issues/213)) ([3674aed](https://github.com/synergy-design-system/synergy-design-system/commit/3674aed156b3f604a220be23957ca2da05717472))

# @synergy-design-system/components-v1.0.0 (2023-12-06)

### Features

- init first release ([#210](https://github.com/synergy-design-system/synergy-design-system/issues/210)) ([55fe07e](https://github.com/synergy-design-system/synergy-design-system/commit/55fe07e9454ec159506f24223222786f315e800c))
- ✨ add syn-button, syn-checkbox, syn-icon, syn-input, syn-radio, syn-radio-group, syn-switch, syn-textarea
- ✨ add Angular, React and Vue wrappers
