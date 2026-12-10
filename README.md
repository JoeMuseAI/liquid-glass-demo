# Liquid Glass Demo

A one page demo of Liquid Glass UI (by bilalgursen, MIT): real WebGL2 glass components that refract the photo behind them. Built with React 19, Vite and Tailwind CSS v4.

Live: https://joemuseai.github.io/joe-study-co-demos/liquid-glass-demo/

## What is on the page

- GlassCard: a Northridge weather card and a distance card over a sunset photo
- GlassTabs: Day / Week / Month with the travelling lens
- RangeSlider, Switch, Checkbox: the kit's own WebGL controls
- GlassButton: clear and tinted, with the pull and stretch behaviour
- GlassSlideToConfirm: drag the thumb across to confirm

## Layout of this repo

- `src/App.tsx` — the demo page (the only file written for this demo)
- `src/main.tsx`, `src/index.css` — entry and styles (the CSS carries the kit's `dark:` custom variant, keyed to `data-theme="dark"` on the html element)
- `index.html`, `vite.config.ts`, `tsconfig.json`, `package.json` — project setup
- `public/bg.webp` — the background photo
- `liquid-glass-kit.zip` — the kit itself, copied verbatim from https://github.com/bilalgursen/liquid-glass (`src/components/liquid-glass/`). Unzip it into `src/components/` to rebuild. The kit's one rule: copy the files verbatim, customise through props and class names only.

## Build

```sh
bun install
bun run build
```

Set `BASE_PATH` when building for a subpath, as the live deploy does.
