// main.ts — "The World in One Picture": Friday 27 November 2026.
// Node 22, standard library only. Draws the whole front page deterministically
// and writes it to $MAKEFUN_OUTPUT_DIR/entry.png (or /output/entry.png).
// Run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Canvas, rgb, type RGB } from './draw.ts';
import { BIG, MED, TICKER, PINS, TOTAL_STORIES, ILLUSTRATED } from './content.ts';
import { drawScene, drawMap, INK, PAPER, RED, DARKRED } from './scenes.ts';

const W = 1024;
const H = 1024;
const M = 14; // outer margin
const CW: RGB = rgb(90, 90, 90); // caption grey
const RULE: RGB = rgb(60, 56, 48);

function main(): void {
  const cv = new Canvas(W, H, PAPER);

  // ---- frame ----
  cv.rect(4, 4, W - 8, H - 8, INK, 5);
  cv.rect(12, 12, W - 24, H - 24, RULE, 1);

  // ---- masthead ----
  let y = 22;
  cv.drawTextCentered('THE WORLD IN ONE PICTURE', W / 2, y, 4, INK);
  y += 34;
  cv.drawTextCentered('FRIDAY 27 NOVEMBER 2026', W / 2, y, 3, RED);
  y += 26;
  cv.drawTextCentered('ONE DAY - EVERY STORY THAT MATTERED - DRAWN FROM THE WIRES', W / 2, y, 1, CW);
  y += 12;
  cv.fillRect(M + 4, y, W - 2 * (M + 4), 2, INK);
  y += 6;

  // ---- lead headline strip ----
  cv.drawTextCentered('BANGKOK REFINERY IN FLAMES', W / 2, y, 4, DARKRED);
  y += 32;
  cv.drawTextCentered('BLAST AT BANGCHAK PLANT INJURES NINE AS BLACK SMOKE TOWERS OVER THE CITY', W / 2, y, 1, INK);
  y += 10;
  cv.fillRect(M + 4, y, W - 2 * (M + 4), 2, INK);
  y += 8;

  // ---- three big panels ----
  const bigY = y;
  const bigH = 232;
  const bigW = Math.floor((W - 2 * M - 2 * 10) / 3);
  BIG.forEach((story, i) => {
    const x = M + i * (bigW + 10);
    const sceneH = 140;
    drawScene(cv, story.scene, x, bigY, bigW, sceneH);
    cv.rect(x, bigY, bigW, sceneH, INK, 2);
    // number badge
    cv.circle(x + 16, bigY + 16, 12, RED);
    cv.drawTextCentered(String(story.n), x + 16, bigY + 9, 2, rgb(255, 255, 255));
    // caption
    let cy = bigY + sceneH + 8;
    const headLines = cv.wrap(story.head, bigW, 2);
    for (const line of headLines.slice(0, 2)) {
      cv.drawText(line, x, cy, 2, INK);
      cy += 16;
    }
    const subLines = cv.wrap(story.sub, bigW, 1);
    for (const line of subLines.slice(0, 3)) {
      cv.drawText(line, x, cy, 1, CW);
      cy += 9;
    }
    const srcW = cv.textWidth('✓ ' + story.src, 1);
    cv.drawText('✓ ' + story.src, x + bigW - srcW, bigY + bigH - 10, 1, RED);
  });
  y = bigY + bigH + 8;
  cv.fillRect(M + 4, y, W - 2 * (M + 4), 1, RULE);
  y += 6;

  // ---- world map ----
  const mapY = y;
  const mapH = 100;
  cv.drawText('THE WORLD TODAY - WHERE IT HAPPENED', M, mapY, 1, INK);
  const mapLabelW = cv.textWidth('THE WORLD TODAY - WHERE IT HAPPENED', 1);
  cv.drawText('12 PINNED STORIES', M + mapLabelW + 12, mapY, 1, RED);
  drawMap(cv, M, mapY + 12, W - 2 * M, mapH - 12, PINS);
  cv.rect(M, mapY + 12, W - 2 * M, mapH - 12, INK, 2);
  y = mapY + mapH + 6;
  cv.drawText(
    'PINNED: 1 BANGKOK  2 CAIRO  3 NEW YORK  4 HORMUZ  5 PYONGYANG  6 NEW DELHI  7 BEIJING  8 CALIFORNIA  9 BRUSSELS  10 JAKARTA  11 SYDNEY  12 KINSHASA',
    M,
    y,
    1,
    CW,
  );
  y += 11;
  cv.fillRect(M + 4, y, W - 2 * (M + 4), 1, RULE);
  y += 6;

  // ---- ten medium illustrated stories ----
  cv.drawText('TEN MORE STORIES IN PICTURES', M, y, 2, INK);
  y += 18;
  const medY = y;
  const medW = Math.floor((W - 2 * M - 4 * 8) / 5);
  const medH = 122;
  MED.forEach((story, i) => {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const x = M + col * (medW + 8);
    const py = medY + row * (medH + 8);
    const sceneH = 70;
    drawScene(cv, story.scene, x, py, medW, sceneH);
    cv.rect(x, py, medW, sceneH, INK, 1);
    cv.fillRect(x, py, 18, 14, RED);
    cv.drawTextCentered(String(story.n), x + 9, py + 4, 1, rgb(255, 255, 255));
    let cy = py + sceneH + 5;
    const headLines = cv.wrap(story.head, medW, 1);
    for (const line of headLines.slice(0, 2)) {
      cv.drawText(line, x, cy, 1, INK);
      cy += 9;
    }
    const subLines = cv.wrap(story.sub, medW, 1);
    for (const line of subLines.slice(0, 1)) {
      cv.drawText(line, x, cy, 1, CW);
      cy += 9;
    }
    cv.drawText('✓ ' + story.src, x, py + medH - 9, 1, RED);
  });
  y = medY + 2 * medH + 8 + 6;
  cv.fillRect(M + 4, y, W - 2 * (M + 4), 1, RULE);
  y += 6;

  // ---- ticker: the rest of the day ----
  cv.drawText('THE REST OF THE DAY', M, y, 2, INK);
  y += 16;
  const tickY = y;
  const colW = Math.floor((W - 2 * M - 16) / 2);
  const rows = Math.ceil(TICKER.length / 2);
  TICKER.forEach((item, i) => {
    const col = i < rows ? 0 : 1;
    const row = i % rows;
    const x = M + col * (colW + 16);
    const ty = tickY + row * 9;
    const num = String(item.n) + '.';
    cv.drawText(num, x, ty, 1, RED);
    const lx = x + cv.textWidth(num, 1) + 6;
    const srcTag = ' ✓ ' + item.src;
    const maxLine = colW - (lx - x) - cv.textWidth(srcTag, 1);
    let line = item.line;
    while (line.length > 1 && cv.textWidth(line, 1) > maxLine) line = line.slice(0, -1);
    if (line !== item.line) line = line.slice(0, -2).trimEnd() + '..';
    cv.drawText(line, lx, ty, 1, INK);
    cv.drawText(srcTag, lx + cv.textWidth(line, 1), ty, 1, RED);
  });
  y = tickY + rows * 9 + 6;

  // ---- footer number bar ----
  cv.fillRect(M + 4, y, W - 2 * (M + 4), 2, INK);
  y += 7;
  cv.drawTextCentered(
    TOTAL_STORIES + ' STORIES  •  ' + ILLUSTRATED + ' ILLUSTRATED SCENES  •  12 MAP PINS  •  6 CONTINENTS',
    W / 2,
    y,
    2,
    INK,
  );
  y += 16;
  cv.drawTextCentered(
    'EVERY STORY HERE WAS REPORTED ON FRIDAY 27 NOVEMBER 2026  •  SOURCES: AP REUTERS AFP CNN AL JAZEERA NBC PTI XINHUA WHO BBC',
    W / 2,
    y,
    1,
    CW,
  );

  // ---- paper grain (deterministic; lifts PNG size and texture) ----
  cv.grain(0, 0, W, H, 20261127, 3);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const png = cv.toPNG();
  writeFileSync(join(outDir, 'entry.png'), png);
  console.log('wrote entry.png bytes=' + png.length);
}
main();
