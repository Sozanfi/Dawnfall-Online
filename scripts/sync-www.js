const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const out  = path.join(root, "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "icons"), { recursive: true });

for (const file of ["index.html", "config.js", "manifest.json", "sw.js"]) {
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}
for (const icon of ["icon-192.png", "icon-512.png", "icon-512-maskable.png"]) {
  fs.copyFileSync(path.join(root, "icons", icon), path.join(out, "icons", icon));
}
const modelsSrc = path.join(root, "assets", "models");
if (fs.existsSync(modelsSrc)) {
  const modelsOut = path.join(out, "assets", "models");
  fs.mkdirSync(modelsOut, { recursive: true });
  for (const f of fs.readdirSync(modelsSrc)) {
    if (/\.(glb|gltf|bin|png|jpg|webp)$/i.test(f)) {
      fs.copyFileSync(path.join(modelsSrc, f), path.join(modelsOut, f));
    }
  }
}
console.log("Synced PWA & model assets into www/ successfully.");
