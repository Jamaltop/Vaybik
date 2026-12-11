import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const imageDirectory = fileURLToPath(
  new URL("../public/images/", import.meta.url),
);
const expectedImages = [
  "logo.jpeg",
  "psfoto1.jpeg",
  "psfoto2.jpeg",
  "uno.jpeg",
  "mafia.jpeg",
  "Lotto.jpeg",
  "connect4.jpeg",
  "Crocodile.jpeg",
  "xBuzzer.jpeg",
  "domino.jpeg",
  "Monopoly.jpeg",
  "activity-chess.jpg",
  "whoismostlikelyto.jpeg",
  "whoisit.jpeg",
  "truthordare.jpeg",
  "morskoyboy.jpeg",
  "moopokslingpok.jpeg",
  "krestikinoliki.jpeg",
  "howwelldoyouknowme.jpeg",
  "headbanfquesingword.jpeg",
  "guessaguess.jpeg",
  "findtheimposter.jpeg",
  "dontdoubdit.jpeg",
  "bottlecolormatching.jpeg",
  "daNoetodruqoe.jpeg",
  "dayotvet.jpeg",
];

test("the logo and game-card image assets are present", () => {
  const missingImages = expectedImages.filter(
    (filename) => !existsSync(join(imageDirectory, filename)),
  );

  assert.deepEqual(missingImages, []);
});
