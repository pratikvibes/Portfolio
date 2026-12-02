// All tunables for the eyes background and the falling figure. Scroll time t runs 0..4 (scene n = t in [n-1,n]).
export const BGC = {
  bgBlur: 0,        // eyes backdrop blur (0 = sharp, no blur on any page)
  bgDim: 0.78,      // brightness multiplier while in background
  bgEdge: 0.2,      // black fade at the top AND bottom edge of the eye strip on pages 2-3 (0 = hard edge, higher = longer fade; 0.15 = landing/contact)
  bgScale: 1.06,     // backdrop scale
  bgMode: 'strip' as 'strip' | 'cover', // 'cover' scales up until the strip fills the viewport height
  contactBlur: 0,   // eyes blur on the Contact page (0 = sharp, no blur)
  contactDim: 0.78, // eyes brightness on the Contact page (same as bgDim; 1 = full)
  contactVig: 0.45, // shader vignette on the Contact page (same as pages 2-3; 0 = none)
}
export const FALL = {
  enabled: false,         // falling figure OFF for now; set true to bring it back
  t0: 0, t1: 4,           // fall starts/ends at these scroll times (0 = first scroll, 4 = contact)
  heightFrac: 0.5,        // pose height as a fraction of viewport height at scale 1
  fade: 0.2,              // crossfade width as a fraction of one waypoint section
  sway: 0.012, tumbleDeg: 4,
  projScale: 0.55, projBlur: 2.2, projDim: 0.35, // Projects scene: smaller, blurred, dimmed (drawn behind the cards)
  landY: 0.8,             // landing height (viewport fraction), bottom centre
  zOrder: { about: 'behind-text', projects: 'behind-cards', contact: 'below-eyes' }, // documentation of the depth per scene
  // file = pose number NN (1-based, sorted), at = 0..1 across the fall, x = viewport fraction
  poses: [
    { file: 1, at: 0.000, x: 0.5,  scale: 0.50, rotationDeg: 0,  blur: 0,   opacity: 1 },
    { file: 2, at: 0.125, x: 0.5,  scale: 0.75, rotationDeg: -4, blur: 0,   opacity: 1 },
    { file: 3, at: 0.250, x: 0.2,  scale: 0.85, rotationDeg: 6,  blur: 0,   opacity: 1 }, // About: opposite the text
    { file: 4, at: 0.375, x: 0.2,  scale: 0.90, rotationDeg: -8, blur: 0,   opacity: 1 },
    { file: 5, at: 0.500, x: 0.22, scale: 0.90, rotationDeg: 10, blur: 0.5, opacity: 1 },
    { file: 6, at: 0.625, x: 0.5,  scale: 0.95, rotationDeg: -6, blur: 1,   opacity: 1 }, // Projects
    { file: 7, at: 0.750, x: 0.5,  scale: 0.95, rotationDeg: 4,  blur: 1.5, opacity: 1 },
    { file: 8, at: 0.875, x: 0.5,  scale: 0.92, rotationDeg: -3, blur: 0.5, opacity: 1 },
    { file: 9, at: 1.000, x: 0.5,  scale: 0.90, rotationDeg: 0,  blur: 0,   opacity: 1 }, // soft landing
  ],
}

// Text / UI overlay (About, Projects, Contact). ON: About, Projects and Contact text is shown.
export const UI = { showText: true }
// Eye blink loop: open -> mid-blink -> closed -> mid-blink -> open, repeating by default
// Endless close/open loop (also runs while the eyes are the dimmed backdrop). Lower gapMin/gapMax = faster loop.
export const EYES = { closeMs: 240, holdMs: 140, openMs: 360, gapMin: 1.2, gapMax: 2.4, doubleChance: 0.12 }