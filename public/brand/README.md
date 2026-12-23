# Global brand assets

Place licensed local font binaries here:
- `Inter-Variable.woff2`
- `JetBrainsMono-Variable.woff2`

Then import `src/design-system/theme/fonts.css` from `src/styles.css`. The default build intentionally uses system fallbacks until these optional binaries exist, so a fresh clone remains bundleable.

Global SFX (whoosh, click, pop) also belong here. Include license files for all third-party assets.
