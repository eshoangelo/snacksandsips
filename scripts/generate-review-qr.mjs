// Generates the printable QR code that opens the Leave a Review page.
// Run from the project root: node scripts/generate-review-qr.mjs
import { mkdirSync } from "node:fs";
import QRCode from "qrcode";

const url = "https://snacksnsips.com/reviews";
const outDir = "public/qr";

// Dark-on-white with a quiet zone scans most reliably on printed material.
const options = {
  errorCorrectionLevel: "Q",
  margin: 4,
  color: { dark: "#1a1a1aff", light: "#ffffffff" },
};

mkdirSync(outDir, { recursive: true });
await QRCode.toFile(`${outDir}/reviews-qr.png`, url, { ...options, width: 1200 });
await QRCode.toFile(`${outDir}/reviews-qr.svg`, url, { ...options, type: "svg" });

console.log(`QR code for ${url} written to ${outDir}/reviews-qr.png and .svg`);
