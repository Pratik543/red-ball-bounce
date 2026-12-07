# Red Ball Bounce

[![CI/CD](https://github.com/Pratik543/red-ball-bounce/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Pratik543/red-ball-bounce/actions/workflows/ci-cd.yml)

A five-level, Breakout-style arcade game in a single HTML file. It has no install, no build step, no dependencies, and makes no network requests. Open it and play.

**▶ Play it here: https://pratik543.github.io/red-ball-bounce/**

## Features

- **Paddle control that matters.** Where the ball hits the paddle sets its rebound angle. Hits near the edge send it off at a sharper angle.
- **Five hand-built levels:** *Opening Serve*, *The Ladder*, *The Gate*, *Pyramid* and *The Vault*.
- **Bricks with 1–6 hit points**, plus steel bricks that can't be broken.
- **Power-up capsules** that drop from broken bricks:

  | Capsule | Effect |
  |:-:|---|
  | **G** | Grow: a wider paddle |
  | **S** | Slow: a slower ball |
  | **F** | Fire: the ball destroys any brick it touches |
  | **E** | Extra life |
  | **X** | Shrink: a narrower paddle (this one is a penalty) |

- **Three lives.** Your score includes bonuses for clearing levels, and your best score is saved in `localStorage`.
- **Sound effects** are generated in the browser with the Web Audio API. There are no audio files.
- **Arcade cabinet look.** The cabinet, marquee and LED display are all drawn in CSS, SVG and Canvas.
- **Accessibility.** You can play with the keyboard alone, the game respects `prefers-reduced-motion`, and no information is shown by colour alone.

## Controls

| Action | Mouse / Touch | Keyboard |
|---|---|---|
| Move paddle | Move the mouse / drag | `←` `→` or `A` `D` |
| Launch ball | Click / tap | `Space` |
| Pause / resume | Hold button | `P` |

## Running locally

Just double-click `index.html`, or open it in any modern browser. If you'd rather serve it:

```bash
npx serve .        # or: python -m http.server
```

## Project structure

```
.
├── index.html                 # the entire game: markup, styles, and logic
├── PRODUCT.md                 # product brief: audience, principles, constraints
└── .github/
    ├── scripts/check.mjs      # CI checks for the project's constraints
    └── workflows/ci-cd.yml    # CI + GitHub Pages deployment
```

## CI/CD

GitHub Actions runs [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml):

1. **Check** runs on every push and pull request. [`check.mjs`](.github/scripts/check.mjs) needs no dependencies and confirms that:
   - the document is well formed (doctype, `lang`, title, viewport);
   - there are no external scripts, stylesheets, imports or remote URLs;
   - there are no network APIs (`fetch`, `XMLHttpRequest`, `WebSocket`, …);
   - the inline JavaScript parses (`node --check`).
2. **Deploy** runs on pushes to `main`, after Check passes. It publishes `index.html` to GitHub Pages.

To run the checks yourself:

```bash
node .github/scripts/check.mjs
```

## Design constraints

These rules are deliberate. See [`PRODUCT.md`](PRODUCT.md) for the full brief.

- **One file.** `index.html` runs on its own. There is no build step, server, CDN, npm or external asset.
- **No network requests** of any kind.
- **The ball is the product.** How the ball feels comes before decoration.

## Credits

The game belongs to the family of *Breakout*, *Arkanoid* and *DX-Ball* (1996). All of its art and sound is created in code.
