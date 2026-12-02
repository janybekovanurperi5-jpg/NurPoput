const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const wwwDir = path.join(rootDir, "www");

const webFiles = [
  "index.html",
  "200.html",
  "404.html",
  "offline.html",
  "privacy.html",
  "manifest.json",
  "robots.txt",
  "sitemap.xml",
  "script.js",
  "style.css",
  "sw.js",
  "apple-touch-icon.png",
  "apple-touch-icon-180x180.png",
  "icon-192.png",
  "icon-192.svg",
  "icon-512.png",
  "icon-512.svg",
  "screenshot-desktop.png",
  "screenshot-mobile.png"
];

if (fs.existsSync(wwwDir)) {
  fs.rmSync(wwwDir, { recursive: true, force: true });
}
fs.mkdirSync(wwwDir, { recursive: true });

let copied = 0;
for (const file of webFiles) {
  const src = path.join(rootDir, file);
  const dest = path.join(wwwDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    copied++;
  }
}

console.log(`Prepared www/ with ${copied} web assets.`);
