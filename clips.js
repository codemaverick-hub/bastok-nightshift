// Background clip sequence for studio.html. It plays top to bottom, then starts over.
// "repeat" = how many times that clip plays before moving on (each loop is 5 s).
// Clips that don't exist yet are skipped. You can also drop several clips on the page at once.
// Seconds of crossfade between clips, to hide small mismatches at the joins (0 = hard cut).
// Check the joins with:  python check-clips.py
window.CLIP_XFADE = 0.4;
window.CLIPS = [
  { src: "art/elivira-window-seat-loop-v3.mp4", repeat: 1 },  // pose A: one sip (B->A already has the first sip), one-handle mug
  { src: "art/elivira-a-to-b.mp4",              repeat: 1 },  // sets the mug down, leans back
  { src: "art/elivira-pose-b-loop.mp4",         repeat: 8 },  // pose B: ~40 s vibing, mug on the sill
  { src: "art/elivira-b-to-a.mp4",              repeat: 1 },  // picks the mug back up
];
