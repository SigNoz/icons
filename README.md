# @signoz/icons

## Description

`@signoz/icons` is a collection of SVG-based React icon components. This package provides a set of customizable icons that can be easily integrated into your React projects.

## Features

- SVG-based icons for high-quality rendering
- Customizable via React props (`size`, `color`)
- Easy integration with React projects

---

## Adding a New Icon

1. **Place the SVG file in the `assets/` folder** (repo root).  
   Only files in `assets/` are turned into React components; other folders (e.g. `assets2/`) are not used by the build.

2. **Naming**
   - Use lowercase, hyphenated names (e.g. `arrow-right.svg`, `user-profile.svg`).
   - Avoid spaces and special characters so component names stay valid (e.g. `arrow-right.svg` → `ArrowRight`).

3. **Generate the React component and build:**
   ```bash
   pnpm run svgr   # converts assets/*.svg → lib/icons/*.tsx and updates lib/index.ts
   pnpm run build  # lint + type-check + rollup → dist/
   ```

4. **Verify in Storybook** — the icon appears in the gallery automatically:
   ```bash
   pnpm run storybook
   ```
   Open **Icons → Gallery**, search for your icon name, resize, and copy the usage snippet.

5. **Commit and open a PR** — add a changelog entry in `.shiplog/` for the new icon, as [RELEASE.md](./RELEASE.md#changelog-entries) explains. No manual README edits are needed when adding icons.

---

## Steps to run

**Prerequisites:** Node.js, [pnpm](https://pnpm.io/) (recommended; npm works too).

```bash
# Install dependencies
pnpm install

# Generate React components from assets/*.svg → src/
pnpm run svgr

# Build the package (svgr + rollup) → dist/
pnpm run build

# Run the icon gallery (Storybook) on http://localhost:6006
pnpm run storybook
```

- **`pnpm run svgr`** — Converts each SVG in `assets/` to a TypeScript React component in `src/` and updates `src/index.ts`. Safe to run anytime; it clears `src/` first.
- **`pnpm run build`** — Runs `svgr` then Rollup to produce `dist/` (ESM + types). Use this before publishing or testing the built package locally.

---

## Validation

Before committing or publishing, run:

```bash
# Lint and type-check (prebuild runs these before build)
pnpm run lint
pnpm run type-check

# Full build (includes clean, lint, svgr, rollup)
pnpm run build
```

Optionally open the gallery to visually confirm icons:

```bash
pnpm run storybook
```

Then open **Icons → Gallery**: search, resize, toggle light/dark, and click an icon to copy its usage snippet.

---

## Publish

A PR that users can see adds a changelog entry in `.shiplog/`, and merging the release PR publishes the package to npm. [RELEASE.md](./RELEASE.md) explains how to add an entry and how to release.

---

## Installation (consumers)

```bash
npm install @signoz/icons
# or
pnpm add @signoz/icons
```

## Usage

```jsx
import { IconName } from '@signoz/icons';

const MyComponent = () => (
  <IconName size="lg" color="#2A2E37" />
);
```

Replace `IconName` with the actual export (e.g. `Logs`, `Value`). Props:

- **`size`** — Preset: `'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'`, or a number (pixels).
- **`color`** — CSS color (default `'currentColor'`).

---

## Contributing

If you find issues or have suggestions, open an issue or submit a pull request.

