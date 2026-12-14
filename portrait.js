// Settings for your portrait. All positions are fractions of the photo:
// x: 0 = left edge, 1 = right edge   y: 0 = top, 1 = bottom.
//
// To calibrate: open index.html, choose your photo, press C and click your eyes and chin.
// Press D any time to see the calibration shapes drawn over your photo.
// Your photo is not stored here. `node tools/embed-photo.js my-photo.jpg` writes it
// to my-portrait.js, which .gitignore keeps out of the repository.
window.PORTRAIT_SETTINGS = {
  // Eye centres and sizes, used for blinking and eyes that follow the cursor.
  eyes: [
    { x: 0.40, y: 0.36, w: 0.07, h: 0.04 },
    { x: 0.56, y: 0.36, w: 0.07, h: 0.04 }
  ],
  // Rough face oval (centre and half-size). Dark areas outside it are treated as hair.
  face: { x: 0.48, y: 0.45, w: 0.16, h: 0.28 },
  // Which way the wind blows the hair: x 1 = right, -1 = left; y -0.2 = slightly up.
  wind: { x: 1, y: -0.2 },
  // Optional dark clothing areas (polygons) so they breathe instead of blowing like hair.
  body: [],
  // Optional hand outline (polygon) and finger lines from knuckle to fingertip.
  hand: [],
  fingers: []
};

window.PORTRAIT_SRC = ""; // filled in by my-portrait.js (your photo stays on your computer)
