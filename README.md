# Eyes in the Foliage (Next.js)
```
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```
- Copy: `src/content.ts` (all placeholders).
- Scroll choreography, blink shader and petals: `src/components/Experience.tsx`.
- Eye alignment / wipe direction: `CFG` object in that file. Images: `public/img`.
- Landing = open eyes blinking (open + closed frames, WebGL wipe). First scroll sends them to a softly blurred background; they return sharp in Contact.

## Eyes as background + falling figure
- Eyes: from the start of Scene 1 to the end of Scene 3 the strip is a dimmed, slightly blurred full-page backdrop (still blinking, still following the mouse). Tune in `src/config.ts` -> `BGC` (`bgBlur`, `bgDim`, `bgScale`, `bgMode`). Contact scrubs blur/dim back to sharp.
- Add poses: put 3-10 PNGs in `raw-assets/` named `fall-01-name.png`, `fall-02-...` (green #00FF00 background or transparent), or a 3x3 sheet `raw-assets/fall-sheet.png`. Run `pip install pillow numpy` then `npm run process-assets`. The build of poses fails if >0.5% green remains (tune `T0/T1` in `scripts/process-figure.py`).
- Waypoints: edit `FALL.poses` in `src/config.ts` (`file`, `at` 0-1, `x`, `scale`, `rotationDeg`, `blur`, `opacity`). With a different pose count, waypoints are reused and spaced evenly.
- Debug: open `/?debug=1` for a scrub slider, scroll progress, current pose pair and waypoints.
- Reduced motion: only the landing pose is shown, static, at Contact.

## Projects (scene 3)
- Edit `public/projects.json` (no rebuild needed): each entry has `name`, `icon`, `thumbnail`, `description`, `tags` (optional), `visit` (live link), `github` (repo link). Leave `visit` or `github` empty to hide that button; a missing `icon` shows the first letter.
- Put images in `public/img/projects/`. Thumbnails: 16:9 (e.g. 1280x720). The page length grows with the number of projects automatically.

## Contact form (Resend)
- `cp .env.example .env.local`, then fill in `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
- The form posts to `app/api/contact/route.ts`, which sends the email through the Resend REST API (no extra package).
- On Vercel/Netlify add the same three variables in the project's Environment Variables settings, then redeploy.
- Text copy (About + Contact) lives in `src/content.ts`; `UI.showText` in `src/config.ts` turns the text overlay on.