# PREDATOR: EXILE
**Unofficial, non-commercial fan-made third-person action-survival prototype.**

Inspired by the exile sequence and combat fantasy of *Predator: Concrete Jungle*. A disgraced Yautja hunter must endure two centuries on a hostile world. The current release focuses on the **first playable combat sandbox**, not a complete story campaign.

## Play
Open the deployed GitHub Pages site in a current desktop or mobile browser. For local development, serve the repository with a simple static server, for example:
```sh
python3 -m http.server 8000
```
Then visit http://localhost:8000 . The game imports Three.js as an ES module from jsDelivr; an internet connection is needed for the first load.

## Controls
| Action | Desktop | Mobile |
|---|---|---|
| Movement | WASD / arrow keys | Left virtual joystick |
| Look | Trackpad two-finger swipe, or click-drag on the game | Drag right side |
| Attack | Left mouse or F | ATTACK |
| Weapon swap | 1, 2, 3 | WEAPON |
| Cloak | C | CLOAK |
| Vision modes | V | VISION |
| Jump | Space | JUMP |
| Dodge | Shift | DODGE |
| Pause | Escape | Pause icon |

## Systems included
- Third-person follow camera and procedural armored hunter with biomask, mandibles, dreadlocks, wrist blades, shoulder plasma caster, gauntlet, armor, and dangling trophies.
- Action movement with articulated legs, three procedural full-arm melee swing variations, attack windup/follow-through, jump, dodge impulse, melee, auto-targeted plasma and spinning disc projectiles.
- Toggleable energy-draining cloaking; normal, thermal-tinted, and tech-tinted vision.
- Three types of articulated quadruped creatures with alternating leg gait, head movement, mouth strikes, tail movement, pursuit, melee damage, health and trophy rewards.
- Alien wilderness, rock spires, dead trees, ancient structures, fog and cinematic lighting.
- Increasing enemy waves; trophy progression displayed as exile years.
- Desktop mouse-and-keyboard and mobile touch interface with responsive HUD.

## Limitations / next milestones
This is **v0.1**, a handcrafted procedural prototype: enemies, hunter and environments use code-generated meshes, not sculpted or rigged production models. Animations are procedural, not professional motion-capture clips. Vision modes presently change visual atmosphere rather than providing full per-object thermal/EM signatures. No sound, save system, cutscenes, gamepad support, formal performance benchmarking or completed 200-year campaign yet. Mobile browsers vary; performance and touch tuning need device testing.

Planned expansion: detailed rigged character and animation sets, stalking/perch/stealth execution loop, creature behavior variety, biomask diagnostics, lock-on, thermal shaders, audio, terrain biomes, bosses, trophies/progression, save checkpoints, optimized mobile graphics, and multi-stage exile narrative.

## Hosting
A GitHub Pages deployment workflow lives at `.github/workflows/pages.yml`. On GitHub, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow deploys this static site on pushes to `main`. If Pages isn't enabled in the repository's settings, enable it first.

## Rights
This is a personal non-commercial fan project; *Predator*, *Yautja*, and *Predator: Concrete Jungle* are the property of their respective rights holders. This repository does not contain extracted game files, trademarked logos, ripped assets, or proprietary models. Do not present it as an official release.
