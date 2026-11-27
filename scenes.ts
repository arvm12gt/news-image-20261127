// scenes.ts — hand-drawn flat illustrations for each panel, plus the world map.
// Every scene is drawn with the deterministic primitives in draw.ts.

import { Canvas, rgb, type RGB } from './draw.ts';

export const INK: RGB = rgb(26, 24, 20);
export const PAPER: RGB = rgb(247, 241, 227);
export const RED: RGB = rgb(178, 34, 28);
export const DARKRED: RGB = rgb(120, 20, 16);

function star(cv: Canvas, cx: number, cy: number, r: number, c: RGB): void {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    pts.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr]);
  }
  cv.polygon(pts, c);
}

function flame(cv: Canvas, x: number, y: number, w: number, h: number): void {
  // Layered teardrop flames: outer orange, mid yellow, core pale.
  cv.polygon(
    [
      [x, y + h],
      [x + w * 0.25, y + h * 0.35],
      [x + w * 0.5, y],
      [x + w * 0.75, y + h * 0.35],
      [x + w, y + h],
    ],
    rgb(232, 90, 20),
  );
  cv.polygon(
    [
      [x + w * 0.2, y + h],
      [x + w * 0.38, y + h * 0.5],
      [x + w * 0.5, y + h * 0.2],
      [x + w * 0.62, y + h * 0.5],
      [x + w * 0.8, y + h],
    ],
    rgb(245, 178, 40),
  );
  cv.polygon(
    [
      [x + w * 0.35, y + h],
      [x + w * 0.45, y + h * 0.6],
      [x + w * 0.5, y + h * 0.45],
      [x + w * 0.55, y + h * 0.6],
      [x + w * 0.65, y + h],
    ],
    rgb(250, 225, 120),
  );
}

function smoke(cv: Canvas, x: number, y: number, r: number, c: RGB): void {
  cv.circle(x, y, r, c);
  cv.circle(x + r * 0.7, y - r * 0.5, r * 0.8, c);
  cv.circle(x - r * 0.7, y - r * 0.4, r * 0.75, c);
  cv.circle(x + r * 0.2, y - r * 0.7, r * 0.7, c);
}

function smokeColumn(cv: Canvas, x: number, yTop: number, yBot: number, c: RGB): void {
  const steps = 5;
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const y = yBot + (yTop - yBot) * t;
    const r = 12 + t * 16;
    const drift = Math.sin(i * 1.3) * 8;
    smoke(cv, x + drift, y, r, c);
  }
}

function building(cv: Canvas, x: number, yBase: number, w: number, h: number, c: RGB, win: RGB): void {
  cv.fillRect(x, yBase - h, w, h, c);
  for (let wy = yBase - h + 6; wy < yBase - 6; wy += 10) {
    for (let wx = x + 5; wx < x + w - 5; wx += 10) {
      cv.fillRect(wx, wy, 4, 5, win);
    }
  }
}

function sun(cv: Canvas, x: number, y: number, r: number): void {
  cv.circle(x, y, r + 4, rgb(250, 200, 90));
  cv.circle(x, y, r, rgb(245, 165, 40));
}

export function drawScene(cv: Canvas, key: string, x: number, y: number, w: number, h: number): void {
  const x0 = x;
  const y0 = y;
  const x1 = x + w;
  const y1 = y + h;
  cv.setClip(x0, y0, w, h);
  try {
    drawSceneInner(cv, key, x0, y0, x1, y1, w, h);
  } finally {
    cv.clearClip();
  }
}

function drawSceneInner(cv: Canvas, key: string, x0: number, y0: number, x1: number, y1: number, w: number, h: number): void {
  switch (key) {
    case 'bangkok': {
      cv.vgrad(x0, y0, w, h, rgb(255, 190, 110), rgb(214, 110, 50));
      sun(cv, x0 + w * 0.78, y0 + h * 0.2, 16);
      // refinery towers
      cv.fillRect(x0 + w * 0.06, y0 + h * 0.55, w * 0.2, h * 0.45, rgb(70, 60, 55));
      cv.fillRect(x0 + w * 0.3, y0 + h * 0.42, w * 0.16, h * 0.58, rgb(90, 78, 68));
      cv.fillRect(x0 + w * 0.5, y0 + h * 0.6, w * 0.24, h * 0.4, rgb(70, 60, 55));
      cv.fillRect(x0 + w * 0.08, y0 + h * 0.3, 7, h * 0.3, rgb(50, 44, 40));
      cv.fillRect(x0 + w * 0.34, y0 + h * 0.18, 7, h * 0.26, rgb(50, 44, 40));
      cv.fillRect(x0 + w * 0.62, y0 + h * 0.35, 7, h * 0.25, rgb(50, 44, 40));
      smokeColumn(cv, x0 + w * 0.42, y0 + h * 0.22, y0 + h * 0.5, rgb(45, 40, 38));
      smokeColumn(cv, x0 + w * 0.66, y0 + h * 0.26, y0 + h * 0.52, rgb(60, 52, 48));
      flame(cv, x0 + w * 0.3, y0 + h * 0.78, w * 0.42, h * 0.22);
      // fire truck
      cv.fillRect(x0 + w * 0.05, y0 + h * 0.86, w * 0.2, h * 0.09, RED);
      cv.fillRect(x0 + w * 0.2, y0 + h * 0.83, w * 0.07, h * 0.12, RED);
      cv.circle(x0 + w * 0.1, y0 + h * 0.96, 5, INK);
      cv.circle(x0 + w * 0.21, y0 + h * 0.96, 5, INK);
      cv.line(x0 + w * 0.22, y0 + h * 0.86, x0 + w * 0.34, y0 + h * 0.72, rgb(200, 200, 200), 3);
      break;
    }
    case 'cairo': {
      cv.vgrad(x0, y0, w, h, rgb(58, 52, 66), rgb(150, 84, 52));
      sun(cv, x0 + w * 0.82, y0 + h * 0.18, 13);
      // highway
      cv.fillRect(x0, y0 + h * 0.68, w, h * 0.32, rgb(40, 38, 42));
      cv.fillRect(x0, y0 + h * 0.68, w, 3, rgb(220, 200, 120));
      for (let i = 0; i < 6; i++) cv.fillRect(x0 + 8 + i * 52, y0 + h * 0.84, 26, 3, rgb(240, 230, 180));
      // overturned tanker
      cv.polygon(
        [
          [x0 + w * 0.3, y0 + h * 0.72],
          [x0 + w * 0.62, y0 + h * 0.6],
          [x0 + w * 0.66, y0 + h * 0.66],
          [x0 + w * 0.34, y0 + h * 0.78],
        ],
        rgb(190, 180, 160),
      );
      cv.circle(x0 + w * 0.64, y0 + h * 0.63, 12, rgb(150, 140, 120));
      cv.circle(x0 + w * 0.64, y0 + h * 0.63, 6, rgb(90, 84, 74));
      flame(cv, x0 + w * 0.34, y0 + h * 0.42, w * 0.3, h * 0.26);
      flame(cv, x0 + w * 0.6, y0 + h * 0.5, w * 0.2, h * 0.18);
      smokeColumn(cv, x0 + w * 0.48, y0 + h * 0.2, y0 + h * 0.45, rgb(35, 32, 30));
      // charred cars
      cv.fillRect(x0 + w * 0.06, y0 + h * 0.74, w * 0.16, h * 0.08, rgb(20, 18, 18));
      cv.fillRect(x0 + w * 0.72, y0 + h * 0.76, w * 0.18, h * 0.08, rgb(20, 18, 18));
      cv.fillRect(x0 + w * 0.76, y0 + h * 0.7, w * 0.1, h * 0.06, rgb(20, 18, 18));
      break;
    }
    case 'macys': {
      cv.vgrad(x0, y0, w, h, rgb(70, 82, 110), rgb(140, 155, 175));
      // rain
      for (let i = 0; i < 26; i++) {
        const rx = x0 + ((i * 37) % w);
        const ry = y0 + ((i * 53) % h);
        cv.line(rx, ry, rx - 6, ry + 14, rgb(200, 212, 225), 1);
      }
      // buildings
      building(cv, x0 + w * 0.02, y1, w * 0.18, h * 0.42, rgb(52, 56, 68), rgb(250, 220, 120));
      building(cv, x0 + w * 0.8, y1, w * 0.18, h * 0.5, rgb(44, 48, 60), rgb(250, 220, 120));
      building(cv, x0 + w * 0.62, y1, w * 0.14, h * 0.3, rgb(60, 64, 76), rgb(250, 220, 120));
      // big balloon
      cv.ellipse(x0 + w * 0.46, y0 + h * 0.34, w * 0.2, h * 0.2, rgb(214, 48, 40));
      cv.ellipse(x0 + w * 0.46, y0 + h * 0.3, w * 0.13, h * 0.12, rgb(232, 90, 70));
      cv.circle(x0 + w * 0.4, y0 + h * 0.3, 5, INK);
      cv.circle(x0 + w * 0.52, y0 + h * 0.3, 5, INK);
      cv.line(x0 + w * 0.36, y0 + h * 0.48, x0 + w * 0.3, y0 + h * 0.72, rgb(240, 230, 200), 2);
      cv.line(x0 + w * 0.56, y0 + h * 0.48, x0 + w * 0.62, y0 + h * 0.72, rgb(240, 230, 200), 2);
      // small balloons
      cv.ellipse(x0 + w * 0.16, y0 + h * 0.22, 16, 20, rgb(245, 190, 40));
      cv.ellipse(x0 + w * 0.74, y0 + h * 0.18, 14, 17, rgb(60, 130, 200));
      // 100 banner (integer geometry so the 2px border stays 2px)
      const bY = y0 + Math.round(h * 0.76);
      const bH = 22;
      cv.fillRect(x0 + w * 0.3, bY, w * 0.4, bH, rgb(247, 241, 227));
      cv.rect(x0 + w * 0.3, bY, w * 0.4, bH, RED, 2);
      cv.drawTextCentered('100TH', x0 + w * 0.5, bY + 4, 2, RED);
      break;
    }
    case 'hormuz': {
      cv.vgrad(x0, y0, w, h, rgb(255, 200, 120), rgb(230, 130, 60));
      cv.fillRect(x0, y0 + h * 0.55, w, h * 0.45, rgb(28, 78, 110));
      for (let i = 0; i < 4; i++) cv.fillRect(x0, y0 + h * (0.6 + i * 0.1), w, 2, rgb(90, 150, 185));
      // tanker silhouette
      cv.fillRect(x0 + w * 0.12, y0 + h * 0.5, w * 0.6, h * 0.14, rgb(30, 30, 34));
      cv.fillRect(x0 + w * 0.62, y0 + h * 0.38, w * 0.12, h * 0.12, rgb(30, 30, 34));
      cv.fillRect(x0 + w * 0.2, y0 + h * 0.42, w * 0.08, h * 0.08, rgb(30, 30, 34));
      // explosion starburst
      star(cv, x0 + w * 0.78, y0 + h * 0.42, 26, rgb(245, 140, 30));
      star(cv, x0 + w * 0.78, y0 + h * 0.42, 15, rgb(250, 210, 90));
      smoke(cv, x0 + w * 0.78, y0 + h * 0.2, 14, rgb(40, 38, 36));
      // mine
      cv.circle(x0 + w * 0.16, y0 + h * 0.78, 9, rgb(20, 20, 22));
      for (let a = 0; a < 8; a++) {
        const ang = (a * Math.PI) / 4;
        cv.line(
          x0 + w * 0.16 + Math.cos(ang) * 9,
          y0 + h * 0.78 + Math.sin(ang) * 9,
          x0 + w * 0.16 + Math.cos(ang) * 15,
          y0 + h * 0.78 + Math.sin(ang) * 15,
          rgb(20, 20, 22),
          2,
        );
      }
      break;
    }
    case 'kim': {
      cv.vgrad(x0, y0, w, h, rgb(30, 34, 52), rgb(90, 60, 80));
      for (let i = 0; i < 14; i++) {
        const sx = x0 + ((i * 47) % w);
        const sy = y0 + ((i * 31) % Math.floor(h * 0.4));
        star(cv, sx, sy, 2, rgb(240, 230, 200));
      }
      // launcher + missile
      cv.line(x0 + w * 0.3, y0 + h * 0.85, x0 + w * 0.55, y0 + h * 0.3, rgb(120, 120, 125), 6);
      cv.line(x0 + w * 0.22, y0 + h * 0.88, x0 + w * 0.62, y0 + h * 0.88, rgb(70, 70, 75), 5);
      cv.polygon(
        [
          [x0 + w * 0.52, y0 + h * 0.24],
          [x0 + w * 0.6, y0 + h * 0.32],
          [x0 + w * 0.56, y0 + h * 0.4],
          [x0 + w * 0.48, y0 + h * 0.34],
        ],
        rgb(225, 225, 220),
      );
      cv.fillRect(x0 + w * 0.48, y0 + h * 0.34, 10, 26, rgb(200, 200, 195));
      // flag
      cv.line(x0 + w * 0.82, y0 + h * 0.3, x0 + w * 0.82, y0 + h * 0.85, rgb(220, 210, 190), 3);
      cv.polygon(
        [
          [x0 + w * 0.82, y0 + h * 0.3],
          [x0 + w * 0.97, y0 + h * 0.36],
          [x0 + w * 0.82, y0 + h * 0.43],
        ],
        RED,
      );
      star(cv, x0 + w * 0.87, y0 + h * 0.365, 4, rgb(250, 240, 220));
      break;
    }
    case 'tariff': {
      cv.vgrad(x0, y0, w, h, rgb(150, 190, 220), rgb(210, 225, 235));
      // crane
      cv.line(x0 + w * 0.1, y0 + h * 0.15, x0 + w * 0.9, y0 + h * 0.15, rgb(60, 60, 66), 4);
      cv.line(x0 + w * 0.12, y0 + h * 0.15, x0 + w * 0.12, y0 + h * 0.85, rgb(60, 60, 66), 4);
      cv.line(x0 + w * 0.55, y0 + h * 0.15, x0 + w * 0.55, y0 + h * 0.3, rgb(60, 60, 66), 2);
      // containers
      const cols = [rgb(200, 70, 50), rgb(50, 110, 160), rgb(220, 160, 40), rgb(60, 140, 90), rgb(180, 90, 120)];
      for (let r = 0; r < 3; r++) {
        for (let cI = 0; cI < 4 - r; cI++) {
          const cx0 = x0 + w * 0.08 + cI * w * 0.22;
          const cy0 = y0 + h * (0.82 - r * 0.16);
          const base = cols[(r * 2 + cI) % cols.length];
          cv.fillRect(cx0, cy0, w * 0.2, h * 0.14, base);
          const shade: RGB = [Math.floor(base[0] * 0.7), Math.floor(base[1] * 0.7), Math.floor(base[2] * 0.7)];
          for (let k = 1; k < 5; k++) cv.fillRect(cx0 + k * (w * 0.04), cy0, 2, h * 0.14, shade);
        }
      }
      // big % badge
      cv.circle(x0 + w * 0.78, y0 + h * 0.3, 22, RED);
      cv.ring(x0 + w * 0.78, y0 + h * 0.3, 22, rgb(247, 241, 227), 2);
      cv.drawTextCentered('%', x0 + w * 0.78, y0 + h * 0.3 - 7, 3, rgb(247, 241, 227));
      break;
    }
    case 'shenzhou': {
      cv.fillRect(x0, y0, w, h, rgb(12, 14, 30));
      for (let i = 0; i < 26; i++) {
        const sx = x0 + ((i * 53) % w);
        const sy = y0 + ((i * 41) % h);
        star(cv, sx, sy, i % 5 === 0 ? 3 : 1.5, rgb(240, 235, 210));
      }
      // Earth arc
      cv.ellipse(x0 + w * 0.5, y0 + h * 1.28, w * 0.75, h * 0.42, rgb(50, 110, 180));
      cv.ellipse(x0 + w * 0.5, y0 + h * 1.28, w * 0.62, h * 0.34, rgb(90, 160, 210));
      // rocket
      cv.fillRect(x0 + w * 0.42, y0 + h * 0.25, w * 0.14, h * 0.42, rgb(235, 235, 230));
      cv.polygon(
        [
          [x0 + w * 0.42, y0 + h * 0.25],
          [x0 + w * 0.49, y0 + h * 0.08],
          [x0 + w * 0.56, y0 + h * 0.25],
        ],
        RED,
      );
      cv.polygon(
        [
          [x0 + w * 0.42, y0 + h * 0.6],
          [x0 + w * 0.34, y0 + h * 0.72],
          [x0 + w * 0.42, y0 + h * 0.67],
        ],
        RED,
      );
      cv.polygon(
        [
          [x0 + w * 0.56, y0 + h * 0.6],
          [x0 + w * 0.64, y0 + h * 0.72],
          [x0 + w * 0.56, y0 + h * 0.67],
        ],
        RED,
      );
      flame(cv, x0 + w * 0.44, y0 + h * 0.67, w * 0.1, h * 0.2);
      // station
      cv.fillRect(x0 + w * 0.68, y0 + h * 0.2, w * 0.26, h * 0.06, rgb(180, 190, 200));
      cv.fillRect(x0 + w * 0.74, y0 + h * 0.14, w * 0.14, h * 0.18, rgb(200, 205, 210));
      break;
    }
    case 'spacex': {
      cv.fillRect(x0, y0, w, h, rgb(10, 18, 44));
      for (let i = 0; i < 22; i++) {
        const sx = x0 + ((i * 61) % w);
        const sy = y0 + ((i * 37) % h);
        star(cv, sx, sy, i % 6 === 0 ? 3 : 1.5, rgb(240, 235, 210));
      }
      cv.ellipse(x0 + w * 0.5, y0 + h * 1.3, w * 0.7, h * 0.4, rgb(40, 90, 150));
      // orbit rings
      cv.ring(x0 + w * 0.5, y0 + h * 0.55, 52, rgb(140, 180, 220), 1);
      cv.ring(x0 + w * 0.5, y0 + h * 0.55, 72, rgb(110, 150, 200), 1);
      // satellites
      const sats: Array<[number, number]> = [
        [0.2, 0.3],
        [0.72, 0.28],
        [0.85, 0.55],
        [0.3, 0.62],
        [0.55, 0.2],
      ];
      for (const [fx, fy] of sats) {
        const sx = x0 + w * fx;
        const sy = y0 + h * fy;
        cv.fillRect(sx - 12, sy - 2, 24, 4, rgb(150, 170, 200));
        cv.fillRect(sx - 3, sy - 5, 6, 10, rgb(220, 220, 215));
      }
      break;
    }
    case 'kingtide': {
      cv.vgrad(x0, y0, w, h, rgb(120, 180, 210), rgb(220, 235, 240));
      // wave: stacked arcs
      for (let i = 0; i < 4; i++) {
        cv.ellipse(x0 + w * 0.5, y0 + h * (0.95 - i * 0.06), w * (0.42 + i * 0.06), h * (0.3 + i * 0.05), rgb(30 + i * 18, 110 + i * 12, 150 + i * 10));
      }
      cv.ellipse(x0 + w * 0.5, y0 + h * 0.62, w * 0.5, h * 0.22, rgb(235, 245, 250));
      // houses on stilts
      cv.fillRect(x0 + w * 0.08, y0 + h * 0.62, w * 0.16, h * 0.12, rgb(200, 150, 90));
      cv.polygon(
        [
          [x0 + w * 0.06, y0 + h * 0.62],
          [x0 + w * 0.16, y0 + h * 0.52],
          [x0 + w * 0.26, y0 + h * 0.62],
        ],
        rgb(150, 60, 40),
      );
      cv.fillRect(x0 + w * 0.76, y0 + h * 0.66, w * 0.16, h * 0.12, rgb(180, 130, 80));
      cv.polygon(
        [
          [x0 + w * 0.74, y0 + h * 0.66],
          [x0 + w * 0.84, y0 + h * 0.56],
          [x0 + w * 0.94, y0 + h * 0.66],
        ],
        rgb(150, 60, 40),
      );
      // spray dots
      for (let i = 0; i < 12; i++) {
        cv.circle(x0 + w * (0.2 + i * 0.05), y0 + h * (0.4 + (i % 3) * 0.06), 2, rgb(240, 248, 252));
      }
      break;
    }
    case 'storm': {
      cv.vgrad(x0, y0, w, h, rgb(80, 88, 105), rgb(150, 158, 170));
      // storm cloud
      smoke(cv, x0 + w * 0.5, y0 + h * 0.3, 26, rgb(52, 56, 66));
      smoke(cv, x0 + w * 0.3, y0 + h * 0.34, 18, rgb(62, 66, 76));
      smoke(cv, x0 + w * 0.7, y0 + h * 0.34, 18, rgb(62, 66, 76));
      // lightning
      cv.polygon(
        [
          [x0 + w * 0.52, y0 + h * 0.42],
          [x0 + w * 0.44, y0 + h * 0.62],
          [x0 + w * 0.52, y0 + h * 0.62],
          [x0 + w * 0.44, y0 + h * 0.82],
          [x0 + w * 0.6, y0 + h * 0.58],
          [x0 + w * 0.52, y0 + h * 0.58],
        ],
        rgb(250, 220, 80),
      );
      // rain
      for (let i = 0; i < 22; i++) {
        const rx = x0 + ((i * 41) % w);
        const ry = y0 + h * 0.45 + ((i * 29) % Math.floor(h * 0.4));
        cv.line(rx, ry, rx - 5, ry + 12, rgb(210, 220, 235), 1);
      }
      // house
      cv.fillRect(x0 + w * 0.12, y0 + h * 0.74, w * 0.22, h * 0.2, rgb(190, 140, 90));
      cv.polygon(
        [
          [x0 + w * 0.09, y0 + h * 0.74],
          [x0 + w * 0.23, y0 + h * 0.62],
          [x0 + w * 0.37, y0 + h * 0.74],
        ],
        rgb(120, 50, 35),
      );
      cv.fillRect(x0 + w * 0.72, y0 + h * 0.78, w * 0.18, h * 0.16, rgb(170, 120, 80));
      break;
    }
    case 'eu': {
      cv.fillRect(x0, y0, w, h, rgb(20, 50, 120));
      // circle of stars
      for (let i = 0; i < 12; i++) {
        const ang = -Math.PI / 2 + (i * Math.PI) / 6;
        star(cv, x0 + w * 0.5 + Math.cos(ang) * w * 0.28, y0 + h * 0.45 + Math.sin(ang) * h * 0.28, 7, rgb(250, 210, 60));
      }
      // building base
      cv.fillRect(x0 + w * 0.2, y0 + h * 0.78, w * 0.6, h * 0.22, rgb(200, 205, 210));
      for (let i = 0; i < 8; i++) cv.fillRect(x0 + w * (0.23 + i * 0.07), y0 + h * 0.82, 6, 10, rgb(40, 70, 130));
      break;
    }
    case 'mine': {
      cv.vgrad(x0, y0, w, h, rgb(200, 170, 120), rgb(150, 110, 70));
      // mountain
      cv.polygon(
        [
          [x0, y0 + h],
          [x0 + w * 0.5, y0 + h * 0.12],
          [x1, y0 + h],
        ],
        rgb(110, 80, 55),
      );
      cv.polygon(
        [
          [x0 + w * 0.38, y0 + h * 0.3],
          [x0 + w * 0.5, y0 + h * 0.12],
          [x0 + w * 0.62, y0 + h * 0.3],
        ],
        rgb(240, 235, 225),
      );
      // tunnel
      cv.polygon(
        [
          [x0 + w * 0.42, y0 + h],
          [x0 + w * 0.42, y0 + h * 0.78],
          [x0 + w * 0.58, y0 + h * 0.78],
          [x0 + w * 0.58, y0 + h],
        ],
        rgb(25, 20, 18),
      );
      cv.circle(x0 + w * 0.5, y0 + h * 0.78, w * 0.08, rgb(25, 20, 18));
      // helmet
      cv.ellipse(x0 + w * 0.78, y0 + h * 0.82, 16, 10, rgb(245, 190, 40));
      cv.fillRect(x0 + w * 0.78 - 18, y0 + h * 0.82, 36, 4, rgb(245, 190, 40));
      // lamp glow
      cv.circle(x0 + w * 0.5, y0 + h * 0.68, 8, rgb(250, 220, 120));
      break;
    }
    case 'wildfire': {
      cv.vgrad(x0, y0, w, h, rgb(255, 170, 80), rgb(200, 80, 30));
      smokeColumn(cv, x0 + w * 0.7, y0 + h * 0.22, y0 + h * 0.52, rgb(60, 50, 45));
      // trees
      for (const [fx, fh] of [
        [0.14, 0.5],
        [0.3, 0.62],
        [0.85, 0.55],
      ] as Array<[number, number]>) {
        const tx = x0 + w * fx;
        cv.fillRect(tx - 3, y0 + h * (1 - fh * 0.5), 6, h * fh * 0.5, rgb(90, 60, 35));
        cv.circle(tx, y0 + h * (1 - fh * 0.62), 16, rgb(60, 110, 60));
        cv.circle(tx - 10, y0 + h * (1 - fh * 0.55), 11, rgb(75, 125, 65));
        cv.circle(tx + 10, y0 + h * (1 - fh * 0.55), 11, rgb(50, 100, 55));
      }
      flame(cv, x0 + w * 0.05, y0 + h * 0.72, w * 0.9, h * 0.28);
      break;
    }
    default:
      cv.fillRect(x0, y0, w, h, rgb(200, 200, 200));
  }
}

// ---- world map ----

const CONTINENTS: Array<Array<[number, number]>> = [
  // North America
  [
    [-168, 66], [-150, 70], [-135, 70], [-125, 71], [-115, 68], [-100, 69], [-90, 68], [-85, 66], [-80, 73],
    [-65, 60], [-55, 52], [-60, 46], [-70, 42], [-75, 35], [-81, 26], [-86, 21], [-90, 14], [-95, 16],
    [-105, 20], [-114, 28], [-122, 37], [-125, 49], [-135, 58], [-150, 59], [-162, 58],
  ],
  // Greenland
  [[-55, 60], [-45, 60], [-38, 64], [-30, 68], [-25, 70], [-32, 76], [-52, 76], [-58, 70]],
  // South America
  [
    [-80, 9], [-75, 11], [-62, 10], [-52, 5], [-50, 0], [-44, -3], [-35, -8], [-39, -15], [-40, -21],
    [-48, -28], [-57, -34], [-65, -41], [-68, -50], [-74, -54], [-73, -44], [-72, -30], [-72, -18], [-78, -5], [-81, 3],
  ],
  // Africa
  [
    [-17, 15], [-11, 6], [-8, 5], [0, 6], [9, 4], [13, -1], [12, -6], [13, -12], [12, -18], [16, -28],
    [20, -35], [28, -33], [32, -26], [36, -18], [40, -10], [42, -1], [48, 11], [51, 12], [44, 13], [39, 18],
    [35, 22], [32, 31], [25, 32], [19, 33], [11, 34], [10, 37], [0, 36], [-6, 35], [-10, 31], [-17, 21],
  ],
  // Europe
  [
    [-10, 36], [-9, 43], [-2, 44], [-1, 46], [0, 49], [3, 51], [5, 53], [8, 57], [10, 59], [6, 62],
    [12, 65], [18, 69], [25, 71], [30, 70], [28, 65], [24, 60], [21, 55], [18, 56], [12, 54], [8, 57],
    [5, 58], [3, 51], [-2, 50], [-5, 48], [-10, 44], [-9, 38],
  ],
  // Asia
  [
    [30, 70], [40, 68], [55, 68], [68, 73], [80, 73], [95, 76], [110, 77], [130, 72], [150, 70],
    [170, 67], [178, 65], [170, 60], [162, 56], [158, 52], [150, 59], [142, 55], [140, 45], [135, 43],
    [130, 35], [127, 33], [122, 30], [120, 22], [110, 20], [105, 10], [100, 8], [98, 15], [95, 16],
    [90, 22], [85, 20], [80, 13], [77, 8], [72, 20], [66, 25], [60, 25], [55, 26], [52, 28], [48, 30],
    [44, 29], [40, 32], [36, 36], [33, 41], [30, 46], [28, 45],
  ],
  // Australia
  [
    [114, -22], [114, -30], [115, -35], [120, -34], [124, -33], [129, -32], [132, -32], [136, -35],
    [140, -38], [145, -38], [150, -37], [153, -32], [153, -27], [150, -22], [146, -19], [142, -15],
    [142, -11], [136, -12], [132, -12], [130, -13], [126, -14], [122, -17], [118, -20],
  ],
];

export function drawMap(
  cv: Canvas,
  x: number,
  y: number,
  w: number,
  h: number,
  pins: Array<{ n: number; lon: number; lat: number }>,
): void {
  const toX = (lon: number): number => x + ((lon + 180) / 360) * w;
  const toY = (lat: number): number => y + ((90 - lat) / 150) * h;
  cv.setClip(x, y, w, h);
  cv.fillRect(x, y, w, h, rgb(178, 210, 228));
  // graticule
  for (let lon = -150; lon <= 150; lon += 30) {
    cv.fillRect(toX(lon), y, 1, h, rgb(150, 190, 212));
  }
  for (let lat = 60; lat >= -30; lat -= 30) {
    cv.fillRect(x, toY(lat), w, 1, rgb(150, 190, 212));
  }
  // continents
  for (const poly of CONTINENTS) {
    cv.polygon(
      poly.map(([lon, lat]): [number, number] => [toX(lon), toY(lat)]),
      rgb(222, 200, 150),
    );
  }
  // pins
  for (const pin of pins) {
    const px = toX(pin.lon);
    const py = toY(pin.lat);
    cv.circle(px, py, 10, RED);
    cv.ring(px, py, 10, rgb(247, 241, 227), 2);
    const label = String(pin.n);
    cv.drawText(label, px - Math.floor(cv.textWidth(label, 1) / 2), py - 4, 1, rgb(255, 255, 255));
  }
  cv.clearClip();
}
