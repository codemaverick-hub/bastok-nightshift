// Default effect layout for studio.html. It loads for the Elivira window-seat art and clips
// (any image or clip whose name matches "match") until you place your own effects with E;
// your saved per-image layout always wins. "Clear" in the panel goes back to an empty layout,
// and deleting the saved layout (localStorage key "bn-fx:<name>") brings these defaults back.
//
// Positions are fractions of the ART (0..1 of the 1672x941 still, same framing as the Kling
// clips), not of the screen, so they stay on the window and the mug at any window size.
// emit: t = steam | flame | glow, s = size, a = strength (1 = normal).
// rain: rain drops on the glass; x,y,w,h = the pane; d = density and opacity (1 = normal).
// The Kling clip already has rain outside and steam from the mug, so these are kept faint.
window.DEFAULT_FX = {
  match: /elivira-(window-seat|pose-b|a-to-b|b-to-a)/i,
  aspect: 1672 / 941,
  fx: {
    emit: [
      { t: "steam", x: .372, y: .412, s: .6, a: .55 },   // mug (thin extra wisp over Kling's steam)
      { t: "glow",  x: .369, y: .080, s: .9, a: .6 },    // hanging lantern
      { t: "flame", x: .764, y: .522, s: .6, a: .7 },    // candle flame on the sill
      { t: "glow",  x: .764, y: .530, s: .8, a: .5 },    // candle light spill
    ],
    rain: [   // glass panes, avoiding the mullions, the candle and the gramophone horn
      { x: .447, y: .000, w: .091, h: .285, d: .45 },
      { x: .546, y: .000, w: .135, h: .285, d: .45 },
      { x: .447, y: .305, w: .091, h: .290, d: .45 },
      { x: .546, y: .305, w: .135, h: .290, d: .45 },
      { x: .695, y: .000, w: .145, h: .285, d: .45 },
      { x: .848, y: .000, w: .100, h: .240, d: .45 },
      { x: .695, y: .305, w: .043, h: .290, d: .45 },
      { x: .738, y: .305, w: .060, h: .190, d: .45 },
    ],
  },
  settings: { dust: 35, embers: 6, snow: 0 },
  // Bastok Iron Metal albums: hotter forge. Metal mode also adds 80 embers and the furnace glow.
  metal: { settings: { dust: 45, embers: 30 }, glow: 1.35 },
  // Bastok After Hours jazz albums: warm and dim (less dust, almost no embers, softer glows).
  jazz: { settings: { dust: 22, embers: 3 }, glow: .8 },
};
