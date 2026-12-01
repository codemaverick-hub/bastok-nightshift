// Character skins for studio.html. The music and albums are the same for every skin.
// No URL parameter = the default skin (clips.js + effects.js, unchanged).
// ?skin=alt = the alternate character: its own still (or clips), default effects and name.
//   still  = painted key art, shown with a slow "breathing" zoom when there are no clips
//   clips  = optional Kling clips (same format as clips.js); if set, they replace the still
//   fx     = default effect layout for the still (same format as effects.js, positions are
//            fractions of the art); "match" must match the still's file name
window.SKINS = {
  default: { name: "Elivira" },
  alt: {
    name: "Ayame",
    still: "art/ayame-window-seat.jpg",
    clips: [],
    fx: {
      match: /ayame-window-seat/i,
      aspect: 1672 / 941,
      fx: {
        emit: [
          { t: "steam", x: .372, y: .412, s: .7, a: .8 },   // mug
          { t: "glow",  x: .369, y: .080, s: .9, a: .6 },   // hanging lantern
          { t: "flame", x: .764, y: .522, s: .6, a: .7 },   // candle flame on the sill
          { t: "glow",  x: .764, y: .530, s: .8, a: .5 },   // candle light spill
        ],
        rain: [   // the still has no moving rain, so these are a little stronger than Elivira's
          { x: .447, y: .000, w: .091, h: .285, d: .7 },
          { x: .546, y: .000, w: .135, h: .285, d: .7 },
          { x: .447, y: .305, w: .091, h: .290, d: .7 },
          { x: .546, y: .305, w: .135, h: .290, d: .7 },
          { x: .695, y: .000, w: .145, h: .285, d: .7 },
          { x: .848, y: .000, w: .100, h: .240, d: .7 },
          { x: .695, y: .305, w: .043, h: .290, d: .7 },
          { x: .738, y: .305, w: .060, h: .190, d: .7 },
        ],
      },
      settings: { dust: 40, embers: 8, snow: 0 },
      metal: { settings: { dust: 45, embers: 30 }, glow: 1.35 },
      jazz: { settings: { dust: 22, embers: 3 }, glow: .8 },
    },
  },
};

// Pick the skin from ?skin=, then add a small Character switch at the top of the panel.
(() => {
  const params = new URLSearchParams(location.search);
  const key = window.SKINS[params.get("skin")] && params.get("skin") !== "default" ? params.get("skin") : "default";
  const skin = window.SKINS[key];
  window.SKIN = key;
  if (key !== "default") {
    if (skin.clips && skin.clips.length) window.CLIPS = skin.clips;
    else { window.CLIPS = []; window.SKIN_STILL = skin.still; }
    if (skin.fx) window.DEFAULT_FX = skin.fx;
  }
  const panel = document.querySelector(".panel");
  if (!panel) return;
  const row = document.createElement("div");
  row.className = "row"; row.style.marginBottom = "8px";
  const label = document.createElement("span"); label.textContent = "Character"; row.append(label);
  for (const k of Object.keys(window.SKINS)) {
    const b = document.createElement("button");
    b.textContent = window.SKINS[k].name;
    if (k === key) b.className = "on";
    b.onclick = () => {
      if (k === key) return;
      const p = new URLSearchParams(location.search);
      if (k === "default") p.delete("skin"); else p.set("skin", k);
      const q = p.toString();
      location.href = location.pathname + (q ? "?" + q : "") + location.hash;
    };
    row.append(b);
  }
  panel.prepend(row);
})();
