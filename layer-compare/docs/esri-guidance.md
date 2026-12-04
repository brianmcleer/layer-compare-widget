# Esri guidance check

Checked on 4 December 2026 against Esri's developer guidance for the ArcGIS Maps SDK for JavaScript, authentication and accessibility. Target: Experience Builder 1.22, Maps SDK 5.2.0 (from the client `pnpm-lock.yaml`).

Not checked in a running app during this review. The automated checks below ran on a copy of the widget folder.

## Maps SDK for JavaScript

| Esri's point | What the widget does | How it was checked |
| --- | --- | --- |
| No Core API widgets (`esri/widgets/...`) | Uses the `arcgis-swipe` component and Calcite. No `esri/widgets` import. | Source search |
| Watch with `reactiveUtils`, not `Accessor.watch()` | Map scale is read with `reactiveUtils.watch`. | Source search |
| No `__esri` types in new code | Widget code uses its own types; `src/runtime/esri.d.ts` is an editor-only shim left out of the release zip. | Source search |
| Use current `arcgis-swipe` properties | Sets `startLayers`, `endLayers` and `position`. The deprecated `leadingLayers`, `trailingLayers` and `swipePosition` are only a fallback when the current names are missing. | Source read against the `arcgis-swipe` reference |
| Popups and highlights | The widget does not change the view popup or highlight settings. Copies keep the source layer's `popupEnabled`. | Source search |
| Queries keep `definitionExpression` and quote values | No queries. Copies keep each layer's `definitionExpression` and layer-view filters. | Source read, `copy.test.cjs` |
| Cancel old work | A request counter discards slow work after a newer selection, a stop or a close, and removes the copies it made. | `session.test.cjs` |
| Layers saved not visible | Selecting a layer shows it on its side even if it was off; original visibility is restored on stop. | `session.test.cjs` |
| No view UI (`view.ui`), deprecated in 5.x and removed in 6.0 | The divider goes in the map component's default slot with `referenceElement` set to it. `view.ui` is used only when the map has no component. | `swipe.test.cjs`; not yet checked in a running app |

### To check in a running app

`src/runtime/swipe.ts` now puts `arcgis-swipe` inside the map component (`jimuMapView.mapComponent`) instead of `view.ui`. In Experience Builder 1.22, confirm the divider covers the map, can be dragged, the map still pans and zooms around it, and the divider is gone after Stop and after closing the widget.

## Authentication

| Esri's point | What the widget does | How it was checked |
| --- | --- | --- |
| No secrets in browser code or `config.json` | None. The widget saves layer keys, labels and options only. | Source and `config.json` read |
| Protected data runs as the signed-in user | Copies are created from the same service URLs and portal items, so the Maps SDK's IdentityManager supplies the user's token. An `apiKey` or `customParameters` already on a source layer is copied to its comparison copy, never saved. | Source read |
| Nothing made public as a workaround | No sharing or item changes. | Source read |

## Accessibility and language

| Esri's point | What the widget does | How it was checked |
| --- | --- | --- |
| Accessible names | Icon-only buttons have `aria-label` and `title`; each side checkbox is named for its layer and side; the slider and divider have labels. | Source read |
| Status announced | A polite `aria-live` region reports start, stop, swap, clear and errors. | Source read |
| Visible focus | Buttons and checkboxes have a focus outline from the theme colour. | Source read |
| Reduced motion | The widget adds no animation. | Source search |
| Strings from translation files | All interface text comes from `translations/default.ts` and the 39 language files. Internal `Error` messages are English but only go to telemetry; the panel shows translated text. | Source search |
