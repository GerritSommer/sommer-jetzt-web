`app.css` is the stylesheet entry point and contains imports only. Keep shared base styles before utilities, components, and page styles.

- `base/tokens.css`: shared spacing, radii, typography, and motion values.
- `base/colors.css`: literal palette colors used by the design color gallery.
- `base/theme.css`: semantic colors and shadows for light, dark, and system modes.
- `base/`: element styles and shared controls.
- `components/`: styles belonging to a component, including the drawer and sidebar.
- `pages/`: styles specific to a page, such as login or the color gallery.
- `utils/`: reusable classes and CSS functions. Palette background classes live in `utils/colors.css`.

Use `--color-*` variables for application colors. Literal palette colors are for swatches and defining theme values. Keep local contrast queries with the component that uses them.

Use `--space-*` for spacing that follows the element's font size (`em`). Use `--layout-space-*` for spacing measured against the root font size (`rem`). The two scales preserve the existing sizing behavior. Borders, control radii, and transitions also have shared tokens. Keep one-off dimensions local when a shared token would have no other use.
