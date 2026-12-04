# Changelog

## 1.0.3 (2026-12-04)

### Changed

- Targets Experience Builder 1.22 (Maps SDK 5.2). `exbVersion` is 1.22.0.
- Interface and settings text translated into the 39 Experience Builder languages listed in `manifest.json`.
- README and maintainer handover name Experience Builder 1.22 and Maps SDK 5.2.
- The map divider is placed in the Experience Builder map component (`arcgis-map`) with `referenceElement`, instead of the view UI that Maps SDK 5.x deprecates and 6.0 removes. `view.ui` is kept only for a map without a component. New `tests/swipe.test.cjs` covers both paths.
- Added `docs/esri-guidance.md`: Esri's Maps SDK, authentication and accessibility guidance checked against the widget.

## 1.0.2 (2026-10-07)

### Changed

- First public release on GitHub (github.com/brianmcleer/layer-compare-widget). README install and feedback steps point to the release and issues page.
- Removed the fixed title from the panel. Help stays beside the introductory line, and the first-time hint appears immediately below it.
- Prepare both comparison sides concurrently, with up to four preparation jobs at a time.
- Keep existing copies when their selected layers are unchanged, including during a side swap.
- Avoid loading every hidden MapServer sublayer and table when preparing a comparison copy.
- Refresh retains the current selections and active divider. Empty collection events and repeated callbacks for the same map no longer reset comparison.
- Display selection totals directly from current checkbox choices, outside the shared generic count translation.

## 1.0.1 (2026-10-07)

### Changed

- Removed the Left / Right and Top / Bottom label boxes from the map.
- Removed the corresponding builder setting. Side names remain in the widget's layer list and the divider's accessible name.

## 1.0.0 (2026-10-07)

### Added

- Generic per-side layer choices with group and map-image sublayer support.
- Native Esri Swipe divider, Calcite slider, left/right and top/bottom modes.
- Swap, clear, center, reset, shared context, and original-visibility restoration.
- Builder controls for layer availability, default selections, labels, and Help.
- Shared theme, help presentation, first-run hint, and optional telemetry patterns.
- Behavior checks, development handoff, and a standardized publishing script.
- Clean install archive without editor shims, caches, dependency folders, or tests.
