# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Single-file static HTML/CSS/JS — one `index.html`, no build step, no server, no dependencies. Confirmed as a hard constraint by the user, not merely an existing accident.

## Users

Someone at a desktop keyboard taking a two-to-three minute break between tasks. Mouse-driven, wide viewport, one hand on the mouse and the other free. They did not come to read instructions; they came to play something immediately and leave satisfied. They may arrive at any level of arcade familiarity — from "I played this in 1996" to "I have never played Breakout."

## Product Purpose

A browser Breakout-style arcade game that fills a short break completely. It exists to be opened, understood, and enjoyed within seconds, with no install, account, or setup. Success is a player finishing a session — cleared, won, or lost — and immediately wanting one more.

## Positioning

A hand-made five-level arcade cabinet that lives in a single file you can double-click. Its durability comes from the level design and the feel of the ball, not from a framework, an asset pipeline, or a service.

## Operating Context

Desktop browser, mouse-primary with keyboard parity. The entire session happens in one tab with no navigation. Sessions are short and interruptible — the player must be able to pause, walk away, and resume. High score persists locally in the browser between sessions. Audio is synthesized in-browser; there are no audio files.

## Capabilities and Constraints

Confirmed working behaviour that must survive:

- Paddle deflects a ball; angle varies with where the ball strikes the paddle (edge = sharper angle).
- Breakable bricks with hit points (1–6) plus indestructible bricks; clearing every breakable brick advances the level.
- Five power-up capsules fall from destroyed bricks: **G**row paddle, **S**low ball, **F**ire (ball destroys on contact), **E**xtra life, and **X** shrink (a penalty).
- Five levels, three lives, running score with level-clear bonuses, and a best score in `localStorage`.
- Synthesized blip audio via WebAudio; no audio files.
- Input parity: mouse, touch, arrow keys / A-D, Space to launch, P to pause.

Hard constraints:

- One `index.html` that runs by double-clicking. No build step, no server, no CDN, no npm, no external asset files.
- No network requests of any kind.

Explicitly undecided (the user released these, do not treat as fixed): the exact level maps, the number of levels, the power-up roster, and the high-score storage mechanism.

## Brand Commitments

- **Modern-retro, executed properly.** The user's binding direction: keep the arcade DNA, rebuild it with real typography, depth, motion, and craft instead of CSS-gradient chrome. This pins the family, not a specific world — the arcade world's full material range stays in play.
- The game's lineage is DX-Ball (1996) / Breakout / Arkanoid, credited in the current build. The red ball is the product's name and its protagonist.

## Evidence on Hand

None. There are no logos, photographs, fonts, or audio files in the project — every visual and audible element is authored in code and must remain so. Future work must not fabricate testimonials, player counts, awards, or press.

## Product Principles

1. **Playable in one click, understood in one screen.** Nothing stands between opening the file and the first bounce.
2. **The ball is the product.** Feel — response, weight, fairness, readability of trajectory — outranks decoration in every trade-off.
3. **The break is the unit of design.** Every screen, session, and animation is sized to a two-to-three minute visit.
4. **One file is the format.** Craft is proven inside the constraint, never by escaping it.

## Accessibility & Inclusion

Keyboard-only play must remain fully possible with no mouse (arrow keys or A-D, Space, P). Respect `prefers-reduced-motion` for decorative motion. Nothing may rely on colour alone to carry meaning.
