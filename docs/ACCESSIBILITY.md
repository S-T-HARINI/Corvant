# Accessibility Standards

CORVANT is designed so essential anatomical education is never locked exclusively behind 3D WebGL pointer interaction:

- **Skip Navigation**: `SkipToContentLink` jumps directly to `#main-content`.
- **Keyboard Support**: Full tab order, visible cyan focus rings (`*:focus-visible`), `Escape` closes modals/drawers, `Ctrl/Cmd+K` opens global search.
- **Reduced Motion**: Honors `prefers-reduced-motion: reduce` across CSS transitions and 3D `useFrame` rotation/pulsing loops.
- **Non-WebGL Fallback**: `AtlasFallback2D` provides an interactive accessible SVG human body diagram with keyboard-selectable regions when WebGL is unavailable or lost.
- **Screen-Reader Friendly Data**: Every specimen exposes all 14 educational fields in semantic HTML `<dl>`, headings, and lists.
- **Contrast**: Deep charcoal surfaces (`#06090f`, `#0b111c`) paired with high-contrast text (`#e6edf6`) and cyan/teal highlights.
