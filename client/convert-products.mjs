import sharp from "sharp";
import fs from "fs";

const dir = "src/assets/Images Products";
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".png"));

for (const f of files) {
  const out = f.replace(".png", ".webp");
  await sharp(`${dir}/${f}`)
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(`${dir}/${out}`);
  console.log(out);
}
