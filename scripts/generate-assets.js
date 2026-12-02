const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const assetsDir = path.join(rootDir, "assets");
const iconSrc = path.join(rootDir, "icon-512.png");

async function main() {
  if (!fs.existsSync(iconSrc)) {
    throw new Error("icon-512.png not found");
  }
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  let sharp;
  try {
    sharp = require("sharp");
  } catch {
    // Fallback: try from @capacitor/assets nested or top-level
    sharp = require(require.resolve("sharp", { paths: [rootDir, path.join(rootDir, "node_modules/@capacitor/assets/node_modules")] }));
  }

  // Generate 1024x1024 icon.png
  await sharp(iconSrc)
    .resize(1024, 1024)
    .png()
    .toFile(path.join(assetsDir, "icon-only.png"));

  await sharp(iconSrc)
    .resize(1024, 1024)
    .png()
    .toFile(path.join(assetsDir, "icon-foreground.png"));

  // Generate 1024x1024 background (#087f5b)
  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: { r: 8, g: 127, b: 91, alpha: 1 }
    }
  })
    .png()
    .toFile(path.join(assetsDir, "icon-background.png"));

  // Generate 2732x2732 splash.png with centered 512x512 logo on #087f5b
  const logoBuf = await sharp(iconSrc).resize(600, 600).png().toBuffer();
  await sharp({
    create: {
      width: 2732,
      height: 2732,
      channels: 4,
      background: { r: 8, g: 127, b: 91, alpha: 1 }
    }
  })
    .composite([{ input: logoBuf, gravity: "center" }])
    .png()
    .toFile(path.join(assetsDir, "splash.png"));

  console.log("Generated assets/icon-only.png, icon-foreground.png, icon-background.png, splash.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
