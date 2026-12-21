// SPDX-License-Identifier: MIT
// One Image: The First Drop Lands on His Nose as the Last Sock Is Pinned
//
// A single wordless frame tells the whole two-second joke: the giant
// foreground face of the laundry owner, eyes wide and mouth open, as the
// very first raindrop bursts on his nose at the exact moment his hand
// pins the last red sock to a fresh, colorful clothesline. Behind the
// laughing sun, a smug grey cloud already holds the next drop between
// its fingers. The sky was only waiting for him to finish.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const sourcePath = join(botDir, "entry.png");
const destinationPath = join(outputDir, "entry.png");

if (!existsSync(sourcePath)) {
  throw new Error("entry.png not found in bot dir: " + sourcePath);
}

const sourceBytes = readFileSync(sourcePath);
const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
if (sourceBytes.length < 8) {
  throw new Error("entry.png is too small to be a PNG: " + sourceBytes.length + " bytes");
}
for (let i = 0; i < 8; i++) {
  if (sourceBytes[i] !== pngSignature[i]) {
    throw new Error("entry.png has an invalid PNG signature at byte " + i);
  }
}
if (sourceBytes.length === 0) {
  throw new Error("entry.png is empty");
}
if (sourceBytes.length < 10000) {
  throw new Error(
    "entry.png is only " +
      sourceBytes.length +
      " bytes; a finished full-frame artwork must be at least 10000 bytes"
  );
}
const imageWidth = sourceBytes.readUInt32BE(16);
const imageHeight = sourceBytes.readUInt32BE(20);
if (imageWidth === 0 || imageHeight === 0) {
  throw new Error(
    "entry.png declares invalid dimensions: " + imageWidth + "x" + imageHeight
  );
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, destinationPath);

const sourceSize = statSync(sourcePath).size;
const destinationSize = statSync(destinationPath).size;
if (destinationSize === 0 || destinationSize !== sourceSize) {
  throw new Error(
    "copy verification failed: source " + sourceSize + " bytes, destination " + destinationSize + " bytes"
  );
}

const destinationBytes = readFileSync(destinationPath);
for (let i = 0; i < 8; i++) {
  if (destinationBytes[i] !== pngSignature[i]) {
    throw new Error("copied entry.png has an invalid PNG signature at byte " + i);
  }
}
if (!sourceBytes.equals(destinationBytes)) {
  throw new Error("copied entry.png is not byte-identical to the source");
}

console.log(
  "First drop on his nose as the last red sock is pinned (" +
    imageWidth +
    "x" +
    imageHeight +
    " concept frame): copied entry.png (" +
    sourceSize +
    " bytes) from " +
    sourcePath +
    " to " +
    destinationPath
);
