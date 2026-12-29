# JC Remodeling website mockups

Ten interactive mockups with an AI receptionist and a WhatsApp booking funnel.
Static files, no build step: serve `site/` with any web server.

```bash
python3 -m http.server -d site 8080
```

Open `http://localhost:8080/`, or `/#m1` to `/#m10` for one mockup.

| # | Mockup | Idea |
|---|---|---|
| 1 | Project Worlds | Swipe between jobs, each its own colour world |
| 2 | Watch It Rise | Scroll builds the porch addition in 3D |
| 3 | Before / After | Liquid WebGL wipe |
| 4 | Walk the House | 3D hallway of projects |
| 5 | Tile Wall | The screen flips tile by tile |
| 6 | Shower Studio | 3D walk-in shower configurator |
| 7 | The Blueprint | Tap rooms on a floor plan to build a scope |
| 8 | Stories | Instagram-style viewer, phone first |
| 9 | Loud & Proud | Big type and a sideways gallery |
| 10 | Style Match | Swipe looks, send a style board |

## Before launch
- Confirm the WhatsApp number in `site/assets/core.js` (`BIZ.whatsapp`). It is set to the published business phone.
- AI receptionist: inside a claude.ai artifact it asks Claude. Anywhere else it uses the scripted answers in `core.js`. A live site needs a small server endpoint that calls a model.
- Booking sends a prefilled WhatsApp message. It does not check a calendar.
- Confirm license, insurance and service area wording. None is claimed today.

## Layout
- `site/assets/core.js`: router, smooth scroll, 3D helpers, funnel, receptionist
- `site/mocks/m01.js` to `m10.js`: one file per mockup
- `tools/`: asset preparation, screenshots at three sizes, flow test
- Libraries: GSAP, ScrollTrigger, Three.js, Lenis, bundled in `site/assets/vendor/vendor.js`
- Photos and video are the company's own, re-saved without camera or location metadata

## Mockups 11 to 20: 3D builds (added December 2026)

Scroll-driven 3D scenes built on `site/assets/rig.js`. The 3D models are illustrations; the photos beside them are job photos.

| # | Name | What builds |
|---|---|---|
| 11 | Tile by Tile | Shower, studs to glass |
| 12 | Kitchen Drop-In | Cabinets, counters, backsplash |
| 13 | Layer by Layer | A house comes apart and closes again |
| 14 | Plank by Plank | A floor, board by board |
| 15 | Raise the Fireplace | Stone feature wall with flame |
| 16 | Knock It Through | A wall comes down |
| 17 | Step Up | A staircase |
| 18 | Paint Day | Paint rolls on in the color chosen |
| 19 | Room to Room | One camera move across four rooms |
| 20 | You Build It | The visitor builds a room addition and sends the design |
