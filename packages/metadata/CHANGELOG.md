# Changelog

## 4.31.0

### Minor Changes

- [#1436](https://github.com/synergy-design-system/synergy-design-system/pull/1436) [`5977fee`](https://github.com/synergy-design-system/synergy-design-system/commit/5977fee7e9dbd8cc3b1044e2840c32a1e0a0bc8e) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-12-03
  
  feat: ✨ Add icon data URL helper `getIconDataURL` for charts ([#1372](https://github.com/synergy-design-system/synergy-design-system/issues/1372))

## 4.30.0

### Minor Changes

- [#1432](https://github.com/synergy-design-system/synergy-design-system/pull/1432) [`f190c6c`](https://github.com/synergy-design-system/synergy-design-system/commit/f190c6c7dcabd7a9b8bf40a62916e716871658ac) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-11-27
  
  Add discoverable individual Storybook examples for components, styles, and templates while retaining combined examples for compatibility.
  Empty example IDs in MCP info tools are treated as omitted.

## 4.29.1

### Patch Changes

- [#1430](https://github.com/synergy-design-system/synergy-design-system/pull/1430) [`c231439`](https://github.com/synergy-design-system/synergy-design-system/commit/c231439358e2a4d1eabacad222d710824612c424) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-11-23
  
  fix: 🐛 dependency updates sprint 82 ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

## 4.29.0

### Patch Changes

- [#1429](https://github.com/synergy-design-system/synergy-design-system/pull/1429) [`239360c`](https://github.com/synergy-design-system/synergy-design-system/commit/239360c02bdff1d63f79195f0ff40dc87d0e5404) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-11-23
  
  fix: 🐛 New fixes for `<syn-select/>` and `<syn-combobox/>`([#1416](https://github.com/synergy-design-system/synergy-design-system/issues/1416)) ([#1415](https://github.com/synergy-design-system/synergy-design-system/issues/1415))
  
  **Fixes**
  - [#1416](https://github.com/synergy-design-system/synergy-design-system/issues/1416): Match syn-optgroup prefix and suffix icon sizes to child options in small and large syn-select / syn-combobox
  - [#1415](https://github.com/synergy-design-system/synergy-design-system/issues/1415): Hide the caret in the syn-select value in newer Chrome and Firefox versions

## 4.28.0

### Minor Changes

- [#1424](https://github.com/synergy-design-system/synergy-design-system/pull/1424) [`1d5808f`](https://github.com/synergy-design-system/synergy-design-system/commit/1d5808f465e2282223f8a51ee3ec9d09e3c5ec06) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-11-19
  
  feat: ✨ Adds bullet chart support to <syn-chart> ([#1213](https://github.com/synergy-design-system/synergy-design-system/issues/1213))
  
  **Features**
  - This release adds support for bullet charts via `synBullet` in `<syn-chart>` and adds a new preset function `seriesBullet`.
  - Add item tooltip support for `synSegment` and `synDonut` charts

## 4.27.0

### Minor Changes

- Released on: 2026-11-10
  
  chore: ✨ Update Metadata and MCP with latest metadata

## 4.26.0

### Minor Changes

- Released on: 2026-11-06
  
  chore: ✨ Update Metadata and MCP with latest metadata

## 4.25.1

### Patch Changes

- [#1408](https://github.com/synergy-design-system/synergy-design-system/pull/1408) [`3b54f0f`](https://github.com/synergy-design-system/synergy-design-system/commit/3b54f0ff6b141492454300afcce5c71d02e2c19b) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-11-04
  
  fix: 🐛 package updates sprint 81 ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

## 4.25.0

### Minor Changes

- [#1405](https://github.com/synergy-design-system/synergy-design-system/pull/1405) [`48eb9f9`](https://github.com/synergy-design-system/synergy-design-system/commit/48eb9f9c8d67a11da0874701fb43ee1eabb20820) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-11-03
  
  feat: ✨ Adds histogram chart support to <syn-chart> ([#1357](https://github.com/synergy-design-system/synergy-design-system/issues/1357))
  
  This release adds support for histogram chart in `<syn-chart>` and adds a new preset function `seriesHistogram`

## 4.24.0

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

## 4.23.0

### Minor Changes

- [#1401](https://github.com/synergy-design-system/synergy-design-system/pull/1401) [`79ca10c`](https://github.com/synergy-design-system/synergy-design-system/commit/79ca10c162ccfaa471bbfb518ae9a7bdfd83c905) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-10-27
  
  feat: ✨ Adds bar series support to <syn-chart> ([#1212](https://github.com/synergy-design-system/synergy-design-system/issues/1212))
  
  This release adds support for the `bar` series type in `<syn-chart>` to create single, grouped, and stacked bar charts.
  
  The chart configuration API now includes two new presets:
  
  - `seriesBar` appends bar series while preserving individual series options for single and grouped bar charts.
  - `seriesBarStacked` appends stacked bar series with a shared stack name and recommendations like borders and label defaults. Optional `stackName` and `orientation` settings customize the stack grouping and label placement. Individual series options override the defaults.

## 4.22.1

### Patch Changes

- [#1402](https://github.com/synergy-design-system/synergy-design-system/pull/1402) [`749e1c2`](https://github.com/synergy-design-system/synergy-design-system/commit/749e1c2a6d69dfe29be0d649b2ae8e8eda89136e) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-10-26
  
  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))
  
  This release upgrades all package dependencies to their latest stable versions.

## 4.22.0

### Minor Changes

- [#1400](https://github.com/synergy-design-system/synergy-design-system/pull/1400) [`1e73b72`](https://github.com/synergy-design-system/synergy-design-system/commit/1e73b720d16196fa5cf4308c9d0f1b21b839df21) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-10-13

  feat: ✨ Add new part `tag-limit` to `syn-combobox` and `syn-select` ([#1399](https://github.com/synergy-design-system/synergy-design-system/issues/1399))

  This release adds the ability to style the tag limit item that is displayed when using either `syn-combobox` and `syn-select` in `multiple` mode and the amount of selections overflows the provided `maxOptionsVisible`. The `tag-limit` item now also exports the already available `tag` part, making it easier to style all displayed tags. It also provides access to the `syn-tag` components inner parts.

## 4.21.0

### Minor Changes

- [#1366](https://github.com/synergy-design-system/synergy-design-system/pull/1366) [`8e87307`](https://github.com/synergy-design-system/synergy-design-system/commit/8e87307ed8688155e2927639f4dd7a8964cb385c) Thanks [@klaarseSICKAG](https://github.com/klaarseSICKAG)! - Released on: 2026-10-07

  feat: ✨ Adds segment series support to <syn-chart> ([#1355](https://github.com/synergy-design-system/synergy-design-system/issues/1355))

  This release introduces the new chart series type 'synSegment' and extends the chart configuration API with new presets seriesSegment

## 4.20.0

### Minor Changes

- [#1393](https://github.com/synergy-design-system/synergy-design-system/pull/1393) [`9c64334`](https://github.com/synergy-design-system/synergy-design-system/commit/9c64334e2729f9db70a561d7b51c6e4f9065a2dd) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-10-06

  feat: ✨ metadata optimization ([#1390](https://github.com/synergy-design-system/synergy-design-system/issues/1390))

  This release adds new features and adjustments to the Synergy metadata package:

  - Added the `--skills` option to `install-skills`, allowing developers to install `component`, `templates`, and `intents` skills individually or in comma-separated combinations. Without this option, all skills are installed.
  - Added the `/synergy-intent-policy` local skill for discovering intents, generating implementation starting points, and reviewing code without MCP. Install it with `npx @synergy-design-system/metadata install-skills --path .github/skills --skills intents`; the existing skills are available as `/synergy-component` and `/synergy-templates`.
  - Added `intent-discover` for hierarchical intent discovery. Call it without a category to list categories, then pass an exact category ID to retrieve registered intent IDs for validation, rendering options, and recommendations.
  - Added public metadata APIs and types for shared intent-policy documents: `getIntentPolicyDocument`, `getIntentPolicyDocuments`, `IntentPolicyDocument`, and related variant/preview types.
  - Extended skill generation. Generated skills report both the metadata package version and the Synergy version they represent.
  - Added the presence-only `required` intent property rule through `IntentRequiredPropRule`, allowing policies to require a property without enforcing a placeholder value through `requiredEquals`.
  - Added more rules for the distinction between `readonly` and `disabled` to all form fields.

## 4.19.0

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

## 4.18.0

### Minor Changes

- Released on: 2026-10-02

  chore: ✨ Update Metadata and MCP with latest metadata

## 4.17.0

## 4.16.0

### Minor Changes

- Released on: 2026-09-21

  chore: ✨ Update Metadata and MCP with latest metadata

## 4.15.1

### Patch Changes

- [#1388](https://github.com/synergy-design-system/synergy-design-system/pull/1388) [`023724e`](https://github.com/synergy-design-system/synergy-design-system/commit/023724e04450cd82a7046d34947ff610cdb47289) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-21

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

  This release updates dependencies for all packages.

  It also introduces some changes to Synergies build infrastructure:

  - `pnpm@12` as the default package manager.
  - `NPM Trusted Publishers` for automated releases for better security.

## 4.15.0

### Minor Changes

- [#1363](https://github.com/synergy-design-system/synergy-design-system/pull/1363) [`b69bc72`](https://github.com/synergy-design-system/synergy-design-system/commit/b69bc72ec441f2697c04011fbee599d8b60669b0) Thanks [@klaarseSICKAG](https://github.com/klaarseSICKAG)! - Released on: 2026-09-21

  feat: ✨ Add donut series support to `<syn-chart>` ([#1356](https://github.com/synergy-design-system/synergy-design-system/issues/1356))

  This release introduces the new chart series type 'synDonut' and extends the chart configuration API with new presets `seriesDonut`

## 4.14.0

### Minor Changes

- [#1341](https://github.com/synergy-design-system/synergy-design-system/pull/1341) [`1c5b8b0`](https://github.com/synergy-design-system/synergy-design-system/commit/1c5b8b0495b2315b38bf61f7d1f3b2b452f18df5) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-21

  feat: ✨ vue type only wrappers ([#1340](https://github.com/synergy-design-system/synergy-design-system/issues/1340))

  This release introduces typescript only wrappers in the `@synergy-design-system/vue` package.
  You now get type safety for Synergy Components without using the Vue wrappers components for less bundle size.

## 4.13.0

## 4.12.0

### Patch Changes

- [#1387](https://github.com/synergy-design-system/synergy-design-system/pull/1387) [`d4f88d6`](https://github.com/synergy-design-system/synergy-design-system/commit/d4f88d6c197e70fe5f94f328b12ac9a73eca8c7d) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-18

  fix: 🐛 `<syn-progress-ring>` renders twice during render and property updates ([#1328](https://github.com/synergy-design-system/synergy-design-system/issues/1328))

  This release fixes an issue with `<syn-progress-ring>` that triggered multiple render calls when inserting it into the DOM.

## 4.11.0

### Patch Changes

- [#1380](https://github.com/synergy-design-system/synergy-design-system/pull/1380) [`2625ba7`](https://github.com/synergy-design-system/synergy-design-system/commit/2625ba7c952c19f4b692a3aaf01e8242de7c9ae0) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-16

  fix: 🐛 `<syn-input>` does not apply the correct width when `noSpinButtons` is provided as property ([#1375](https://github.com/synergy-design-system/synergy-design-system/issues/1375))

  This release fixes an issue that could lead to wrong sizes for `syn-input` when `noSpinButtons` is provided as a property.

## 4.10.0

### Patch Changes

- [#1381](https://github.com/synergy-design-system/synergy-design-system/pull/1381) [`b950282`](https://github.com/synergy-design-system/synergy-design-system/commit/b950282c5be52c96419a67734268d5a6f4325547) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-09-16

  fix: 🐛 `<syn-alert>` may show artifacts when page is zoomed ([#1347](https://github.com/synergy-design-system/synergy-design-system/issues/1347))

  This release fixes an issue with `<syn-alert>` that may show border artifacts when zooming the page.

## 4.9.0

### Minor Changes

- Released on: 2026-09-14

  chore: ✨ Update Metadata and MCP with latest metadata

## 4.8.0

### Patch Changes

- [#1374](https://github.com/synergy-design-system/synergy-design-system/pull/1374) [`bab6db5`](https://github.com/synergy-design-system/synergy-design-system/commit/bab6db5ad18e5e17aeb69c74ee3795762102a6f0) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-09-14

  fix: 🐛 `<syn-combobox>` multiple issues ([#1358](https://github.com/synergy-design-system/synergy-design-system/issues/1358), [#1362](https://github.com/synergy-design-system/synergy-design-system/issues/1362))

  This release fixes multiple issues when using `<syn-combobox>`:
  - Keeps the current typed value when restricted options are loaded asynchronously while the user is typing.
  - Prevents automatic selection changes when options are added or updated asynchronously during user input.
  - Prevents the listbox from reopening after selecting an option from dynamically created on-demand options.
  - Shows all partial matches again when opening the combobox after the value was set programmatically.

## 4.7.0

### Minor Changes

- Released on: 2026-09-14

  chore: ✨ Update Metadata and MCP with latest metadata

## 4.6.0

### Minor Changes

- [#1359](https://github.com/synergy-design-system/synergy-design-system/pull/1359) [`23b16cb`](https://github.com/synergy-design-system/synergy-design-system/commit/23b16cb5ba645b48b34b2dbbfe44b4ad9200edd0) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-08-31

  feat: ✨ Adds gauge series support to `<syn-chart>` ([#1352](https://github.com/synergy-design-system/synergy-design-system/issues/1352))

  This release introduces the new chart series type 'synGauge' and extends the chart configuration API with new presets `seriesGauge`

## 4.5.0

### Minor Changes

- Released on: 2026-08-26

  chore: ✨ Update Metadata and MCP with latest metadata

## 4.4.0

### Minor Changes

- [#1353](https://github.com/synergy-design-system/synergy-design-system/pull/1353) [`2cc1f57`](https://github.com/synergy-design-system/synergy-design-system/commit/2cc1f57be40706d7a02eda06c1042037b6eb6f3d) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-08-25

  feat: ✨ full featured chart axes ([#1238](https://github.com/synergy-design-system/synergy-design-system/issues/1238))

  Added full featured axes theming and usage examples.
  Also added formatter utility functions for specific use cases (e.g. `numberShorthandFormatter` for abbreviation of numbers).

## 4.3.0

### Patch Changes

- [#1350](https://github.com/synergy-design-system/synergy-design-system/pull/1350) [`d7e8c2a`](https://github.com/synergy-design-system/synergy-design-system/commit/d7e8c2a77e6511733330c02f307abc8f7d4ca0b5) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-08-05

  fix: 🐛 Indentation of nested nav-items in side-nav was not shown correctly in newer Chrome versions (>149) ([#1348](https://github.com/synergy-design-system/synergy-design-system/issues/1348))

## 4.2.1

### Patch Changes

- [#1349](https://github.com/synergy-design-system/synergy-design-system/pull/1349) [`d918fd6`](https://github.com/synergy-design-system/synergy-design-system/commit/d918fd67909e19ee12f80ef71406aff31a2b4ad1) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-08-04

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

## 4.2.0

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

## 4.1.0

### Minor Changes

- [#1331](https://github.com/synergy-design-system/synergy-design-system/pull/1331) [`28e38f9`](https://github.com/synergy-design-system/synergy-design-system/commit/28e38f9eec536ca14b4f1ad597977500bc0d501a) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-24

  feat: ✨ Add new critical and error variants for `<syn-alert>` and `<syn-badge>` ([#1199](https://github.com/synergy-design-system/synergy-design-system/issues/1199))

  This release adds the new `critical` and `error` variants to alerts and badges.
  It also deprecates the `danger` variant. Please use `error` in the future.
  The `danger` variant will still be available in Synergy Version 3, but removed in Synergy 4.

## 4.0.0

### Major Changes

- [#1337](https://github.com/synergy-design-system/synergy-design-system/pull/1337) [`30fc766`](https://github.com/synergy-design-system/synergy-design-system/commit/30fc76608279713ce7d080eff1573963150e23f0) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-23

  major: 💥 Metadata and MCP adjustments ([#1334](https://github.com/synergy-design-system/synergy-design-system/issues/1334))

  This release adds some breaking changes to the Metadata and MCP packages:

  - Paths in the local filesystem do not include `:` anymore because of Windows incompatibilities (breaking!).
  - The Metadata Intent Engine now is no longer experimental

## 3.26.0

### Patch Changes

- [#1333](https://github.com/synergy-design-system/synergy-design-system/pull/1333) [`e3ca473`](https://github.com/synergy-design-system/synergy-design-system/commit/e3ca47322a563a06637e18823d8be7df08346dea) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-21

  fix: 🐛 `<syn-checkbox>` takes too much vertical space ([#1323](https://github.com/synergy-design-system/synergy-design-system/issues/1323))

  Removed an unneeded inner margin that caused `<syn-checkbox>` to use up too much vertical space.

## 3.25.0

### Patch Changes

- [#1332](https://github.com/synergy-design-system/synergy-design-system/pull/1332) [`36f8aa3`](https://github.com/synergy-design-system/synergy-design-system/commit/36f8aa38e885aece229481a161e01021bbdcf367) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-21

  fix: 🐛 `<syn-radio-button>` uses wrong spacings between items ([#1318](https://github.com/synergy-design-system/synergy-design-system/issues/1318))

  This release fixes an issue with `<syn-radio-button>` that used incorrect spacing values for all sizes.

## 3.24.0

### Minor Changes

- [#1319](https://github.com/synergy-design-system/synergy-design-system/pull/1319) [`977fd96`](https://github.com/synergy-design-system/synergy-design-system/commit/977fd96cd3ee302c05df6c838c57b23efa7ead29) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-07-21

  feat: ✨ Adds a Synergy-styled chart legend and a legend preset helper ([#1204](https://github.com/synergy-design-system/synergy-design-system/issues/1204))
  - The _legendShow_ preset helper makes it easier to show and position the legend.
  - The config merge behavior has been updated: arrays are no longer fully replaced by the latest value. For example, a _series_ array is now merged by index instead of being overwritten.

## 3.23.0

### Minor Changes

- [#1327](https://github.com/synergy-design-system/synergy-design-system/pull/1327) [`d660ae7`](https://github.com/synergy-design-system/synergy-design-system/commit/d660ae710f3ba94eda2263f1c3af71695e317b58) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-21

  feat: ✨ Enable support for Angular 22 ([#1326](https://github.com/synergy-design-system/synergy-design-system/issues/1326))

  This release adds support for `angular` version 22. It also updates typescript to version 6 for all packages.

## 3.22.0

### Minor Changes

- [#1314](https://github.com/synergy-design-system/synergy-design-system/pull/1314) [`e65eb05`](https://github.com/synergy-design-system/synergy-design-system/commit/e65eb057c399592b7c9e993158c80e6ccca2fe88) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-16

  feat: ✨ syn-fieldset, syn-checkbox-group ([#794](https://github.com/synergy-design-system/synergy-design-system/issues/794))

  #### `<syn-fieldset>`

  Adds a new `<syn-fieldset>` component for grouping related form controls with semantic markup and accessibility support.

  #### `<syn-radio-group>`

  Adds a new property `layout` to `<syn-radio-group>`. This can be used to display slotted `<syn-radio>` elements horizontally.

  #### `<syn-checkbox-group>`

  Adds a new `<syn-checkbox-group>` component for grouping related checkboxes with semantic markup.

## 3.21.0

### Minor Changes

- [#1329](https://github.com/synergy-design-system/synergy-design-system/pull/1329) [`0d302ad`](https://github.com/synergy-design-system/synergy-design-system/commit/0d302ad1f6316c04e08772ce366446e76ac7cf44) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-07-15

  feat: ✨ Add a new docker image to the mcp server ([#1321](https://github.com/synergy-design-system/synergy-design-system/issues/1321))

  This release adds more abilities to the Synergy MCP-Server:

  - Adds support to create docker containers
  - Allows middleware compression for mcp resources
  - Adds the ability to log to stdout for easier usage in k8s environments
  - Adds ability to silence log outputs

## 3.20.0

### Minor Changes

- Released on: 2026-07-10

  chore: ✨ Update Metadata and MCP with latest metadata

## 3.19.0

### Minor Changes

- Released on: 2026-07-01

  chore: ✨ Update Metadata and MCP with latest metadata

## 3.18.0

### Minor Changes

- [#1231](https://github.com/synergy-design-system/synergy-design-system/pull/1231) [`8a6cbf7`](https://github.com/synergy-design-system/synergy-design-system/commit/8a6cbf78fe5236b691815edfad12b34659937df9) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-30

  feat: ✨ `<syn-radio-button>` ([#1140](https://github.com/synergy-design-system/synergy-design-system/issues/1140))

  This release adds the new `<syn-radio-button>` component for single-selection controls with a more prominent, button-like appearance.

  Use `<syn-radio>` for classic form input patterns, and `<syn-radio-button>` when the same behavior should feel more like an immediate mode, view, or option switch.

## 3.17.0

### Minor Changes

- [#1291](https://github.com/synergy-design-system/synergy-design-system/pull/1291) [`363595e`](https://github.com/synergy-design-system/synergy-design-system/commit/363595ea1fde8baad6e11d69365732aa9f547c10) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-06-24

  feat: ✨ chart axes mvp ([#1203](https://github.com/synergy-design-system/synergy-design-system/issues/1203))

  This release introduces the first chart axis MVP for syn-chart.

  New features:
  - Adds and registers a Synergy ECharts light theme as default for syn-chart.
  - Provides a config callback API with preset methods like `axesShowSplitLines()`, `axesAddXLabelIcons()`, and `axesHideLabels()` as an alternative to raw ECharts configuration objects for the _config_ property. These methods support both method chaining and sequential calling patterns for maximum flexibility.

## 3.16.1

### Patch Changes

- [#1313](https://github.com/synergy-design-system/synergy-design-system/pull/1313) [`89a2022`](https://github.com/synergy-design-system/synergy-design-system/commit/89a2022e49b8f7aad3469ac392e5e5601b7238e8) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-24

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

## 3.16.0

### Minor Changes

- Released on: 2026-06-22

  chore: ✨ Update Metadata and MCP with latest metadata

## 3.15.0

### Patch Changes

- [#1302](https://github.com/synergy-design-system/synergy-design-system/pull/1302) [`77a02c1`](https://github.com/synergy-design-system/synergy-design-system/commit/77a02c15b4d9310dbb24ea945629c83a7a2e4e16) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-22

  fix: 🐛 Components should use correct headline styles ([#1290](https://github.com/synergy-design-system/synergy-design-system/issues/1290))

  This release fixes multiple typographic issues for headers in the following components:
  - `<syn-card>`
  - `<syn-dialog>`
  - `<syn-drawer>`
  - `<syn-header>`

## 3.14.0

### Patch Changes

- [#1306](https://github.com/synergy-design-system/synergy-design-system/pull/1306) [`b4494ba`](https://github.com/synergy-design-system/synergy-design-system/commit/b4494ba1bcaf1016c83bc03c44b1ece17b8a194a) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-06-16

  fix: 🐛 Focus Issues with new Chromium version ([#1304](https://github.com/synergy-design-system/synergy-design-system/issues/1304))

  This release fixes focus-related issues caused by changes in newer Chromium versions.
  Affected were `<syn-select />` and `<syn-dropdown />` in combination with `<syn-dialog />` or `<syn-drawer />`

## 3.13.0

### Patch Changes

- [#1294](https://github.com/synergy-design-system/synergy-design-system/pull/1294) [`7dd08e1`](https://github.com/synergy-design-system/synergy-design-system/commit/7dd08e1f2dc1cd9ca93fd0a3e0f2795677dec5d3) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-10

  fix: 🐛 `<syn-dialog>` Font looks blurry when the prevent close animation is run ([#1285](https://github.com/synergy-design-system/synergy-design-system/issues/1285))

  Fixes an issue introduced with [Synergy@3.11.1](https://synergy-design-system.github.io/?path=/docs/packages-components-changelog--docs#3111) that could lead to text looking blurry in `<syn-dialog>` in Chromium based browsers.

## 3.12.0

### Patch Changes

- [#1298](https://github.com/synergy-design-system/synergy-design-system/pull/1298) [`49e5b92`](https://github.com/synergy-design-system/synergy-design-system/commit/49e5b92f06c0600c5e8612834cb34e0f7c2a474a) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-08

  fix: 🐛 `<syn-select>` and `<syn-dropdown>` not opening correctly when slotted in `<syn-dialog>` or `<syn-drawer>` ([#1297](https://github.com/synergy-design-system/synergy-design-system/issues/1297))

  This release fixes an issue with multiple Synergy components automatically closing when opened in a `<syn-dialog>` or `<syn-drawer>` element in Chromium based browsers. This happens because Chromium now uses a more aggressive method of checking the active focused element when using `popover`.

## 3.11.1

### Patch Changes

- [#1293](https://github.com/synergy-design-system/synergy-design-system/pull/1293) [`513e931`](https://github.com/synergy-design-system/synergy-design-system/commit/513e931c88a46e1e71a3a4d8ca7ac3c3a85b2189) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-03

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

## 3.11.0

### Patch Changes

- [#1296](https://github.com/synergy-design-system/synergy-design-system/pull/1296) [`4fdb69a`](https://github.com/synergy-design-system/synergy-design-system/commit/4fdb69aec5ddb0ddfa76a948c87eaf84be6fd670) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-06-03

  fix: 🐛 `<syn-menu>` multiple issues ([#1295](https://github.com/synergy-design-system/synergy-design-system/issues/1295))

  This release fixes multiple issues when using `<syn-menu>`:
  - submenus no longer stay open when leaving the browser window ([#882](https://github.com/synergy-design-system/synergy-design-system/issues/882))
  - `<syn-menu-item>` wrapped in tooltip can now be used reliably (including navigation and selection) ([#1162](https://github.com/synergy-design-system/synergy-design-system/issues/1162))
  - `<syn-menu-item>` no longer steals focus on hover ([#1286](https://github.com/synergy-design-system/synergy-design-system/issues/1286))

## 3.10.0

### Minor Changes

- Released on: 2026-06-02

  chore: ✨ Update Metadata and MCP with latest metadata

## 3.9.0

### Minor Changes

- [#1271](https://github.com/synergy-design-system/synergy-design-system/pull/1271) [`74917ea`](https://github.com/synergy-design-system/synergy-design-system/commit/74917ea30e2d26780202c382c7f157c63e3833ef) Thanks [@kirchsuSICKAG](https://github.com/kirchsuSICKAG)! - Released on: 2026-05-28

  feat: ✨ `<syn-chart>` ([#1205](https://github.com/synergy-design-system/synergy-design-system/issues/1205))

  This release adds an experimental MVP for the new `<syn-chart>` component for data visualization based on [Apache ECharts](https://echarts.apache.org).
  It is available for Web Component, React, Angular and Vue

  > ⚠️ **Experimental:** The API or behavior may change in future releases without a major version bump.

## 3.8.0

### Minor Changes

- [#1276](https://github.com/synergy-design-system/synergy-design-system/pull/1276) [`a6b68f2`](https://github.com/synergy-design-system/synergy-design-system/commit/a6b68f2126ee0c63f2e9f5a91d96e97c2486e3c9) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-05-21

  feat: ✨ component context guidelines ([#1187](https://github.com/synergy-design-system/synergy-design-system/issues/1187))
  - Correct `@since` flags for all components
  - Updated component usage rules (beta)
  - Add missing rules files
  - Create overviews for all components

## 3.7.0

## 3.6.0

### Patch Changes

- [#1281](https://github.com/synergy-design-system/synergy-design-system/pull/1281) [`a4b0e11`](https://github.com/synergy-design-system/synergy-design-system/commit/a4b0e1139dfc644d5607b7bfd08fd20158ace570) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-05-06

  fix: 🐛 syn-range now emits syn-change after programmatic value updates ([#1272](https://github.com/synergy-design-system/synergy-design-system/issues/1272))

  This release fixes an issue where `syn-change` events where not fired for subsequent user interactions after a value was set in code.

## 3.5.0

### Patch Changes

- [#1279](https://github.com/synergy-design-system/synergy-design-system/pull/1279) [`de1f21e`](https://github.com/synergy-design-system/synergy-design-system/commit/de1f21e46ac3092e8bd3a1911e1284936b3354cf) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-05-06

  fix: 🐛 `<syn-select>` and `<syn-combobox>` have invalid selected value if the selected option changes ([#1265](https://github.com/synergy-design-system/synergy-design-system/issues/1265))

  This release ensures `<syn-select>` and `<syn-combobox>` always show the current selected option text.
  If a selected option name changes, the field now updates right away instead of showing outdated text.

## 3.4.0

### Minor Changes

- Released on: 2026-05-05

  chore: ✨ Update Metadata and MCP with latest metadata

## 3.3.0

### Patch Changes

- [#1278](https://github.com/synergy-design-system/synergy-design-system/pull/1278) [`e84b97a`](https://github.com/synergy-design-system/synergy-design-system/commit/e84b97ae70affae71afcc85725e56b3f690a445e) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-05-04

  fix: 🐛 `<syn-option>` slotted icons not visible on hover ([#1277](https://github.com/synergy-design-system/synergy-design-system/issues/1277))

  This release fixes a bug that accidentally set the color of slotted elements in `<syn-option>` to white which lead to the icons appear to be invisible.

## 3.2.0

### Patch Changes

- [#1267](https://github.com/synergy-design-system/synergy-design-system/pull/1267) [`2444517`](https://github.com/synergy-design-system/synergy-design-system/commit/2444517aaedc22b115d9572dd14d47c43189ec5d) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-04-29

  fix: 🐛 `<syn-icon-button>` is not visible when `disabled` in dark mode ([#1257](https://github.com/synergy-design-system/synergy-design-system/issues/1257))

  This release fixes an issue where disabled `<syn-icon-button>` components were appearing too light in dark mode, making them difficult to see. The disabled state styling now properly contrasts with the dark background.

## 3.1.0

### Minor Changes

- [#1273](https://github.com/synergy-design-system/synergy-design-system/pull/1273) [`930328a`](https://github.com/synergy-design-system/synergy-design-system/commit/930328af3af87ba91738b89984ad7b11edd78ec5) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-04-29

  feat: ✨ add new headline styles ([#1268](https://github.com/synergy-design-system/synergy-design-system/issues/1268))

  This Release adds missing typographic classes:
  - `.syn-heading--medium`
  - `.syn-heading--4x-large`
  - `.syn-body--2x-small`

## 3.0.1

### Patch Changes

- [#1263](https://github.com/synergy-design-system/synergy-design-system/pull/1263) [`f422a1f`](https://github.com/synergy-design-system/synergy-design-system/commit/f422a1f5e7c8d8970b086d914dbba3a5b3bb8d0b) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-04-28

  fix: 🐛 dependency updates ([#258](https://github.com/synergy-design-system/synergy-design-system/issues/258))

## 3.0.0

### Major Changes

- [#1255](https://github.com/synergy-design-system/synergy-design-system/pull/1255) [`6160660`](https://github.com/synergy-design-system/synergy-design-system/commit/6160660f497e0a791ea6794cd3ffeb657418b46c) Thanks [@schilchSICKAG](https://github.com/schilchSICKAG)! - Released on: 2026-04-27

  major: 💥 metadata package (#1241)
