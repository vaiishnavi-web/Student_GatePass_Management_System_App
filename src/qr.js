import qrcode from "qrcode-generator";
import jsQR from "jsqr";

// Returns a 2D array of booleans (true = dark module) for the given text.
export function qrMatrix(text) {
  const q = qrcode(0, "M");
  q.addData(text);
  q.make();
  const n = q.getModuleCount();
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => q.isDark(r, c)));
}

// Decodes RGBA pixel data. Returns { data } or null.
export const decodeQr = (pixels, width, height) => jsQR(pixels, width, height);
