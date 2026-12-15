// Scene 1 — Lantern River Market: indigo night, three stalls, one sleepy cat.
// drawLanternMarketScene paints either twin; `changed` holds the difference
// ids that should appear in their altered form on this panel.

import {
  INK, seededPoints, drawCircle, drawEllipse, drawPolygon, drawRoundedBox,
  drawThickLine, drawSaggingString, pointOnSaggingString, drawPaperLantern,
  drawBuntingFlag, drawStripedAwning, drawStarShape, drawSparkleStar,
  drawLeafShape, drawSittingCat, drawWoodenCrate, inkStroke,
} from '../scene-kit.js';

export const LANTERN_MARKET_DIFFERENCES = [
  { id: 'moon-flip', x: 78, y: 78, tier: 'story', label: 'the moon turned around', chip: 'Moon' },
  { id: 'plum-lantern', x: 304, y: 124, tier: 'story', label: 'the plum lantern', chip: 'Plum lantern' },
  { id: 'leaf-sign', x: 304, y: 318, tier: 'story', label: 'the sign grew a leaf', chip: 'Leaf sign' },
  { id: 'cat-ribbon', x: 88, y: 446, tier: 'story', label: 'the cat lost its ribbon', chip: 'Cat ribbon' },
  { id: 'watermelon-oranges', x: 150, y: 372, tier: 'story', label: 'the watermelon became oranges', chip: 'Oranges' },
  { id: 'awning-stripes', x: 168, y: 272, tier: 'story', label: 'the awning lost a stripe', chip: 'Awning stripes' },
  { id: 'sail-patch', x: 452, y: 512, tier: 'story', label: 'the sail patch became a star', chip: 'Star patch' },
  { id: 'boat-lantern', x: 552, y: 452, tier: 'classic', label: 'the boat lantern went out', chip: 'Boat lantern' },
  { id: 'bowl-stack', x: 478, y: 372, tier: 'classic', label: 'one bowl wandered off', chip: 'Bowl stack' },
  { id: 'dark-window', x: 512, y: 196, tier: 'classic', label: 'the upstairs window went dark', chip: 'Dark window' },
  { id: 'bunting-flag', x: 182, y: 168, tier: 'expert', label: 'a bunting flag flew away', chip: 'Bunting flag' },
  { id: 'extra-ripple', x: 250, y: 556, tier: 'expert', label: 'an extra ripple in the river', chip: 'Extra ripple' },
];

const STARS = seededPoints(20261215, 46, 8, 8, 600, 210);
const FIREFLIES = seededPoints(777, 14, 20, 300, 590, 500);

function drawCrescentMoon(ctx, x, y, flipped) {
  ctx.save();
  ctx.translate(x, y);
  if (flipped) ctx.scale(-1, 1);
  ctx.beginPath();
  ctx.arc(0, 0, 38, Math.PI * 0.32, Math.PI * 1.68);
  ctx.quadraticCurveTo(26, 0, Math.cos(Math.PI * 0.32) * 38, Math.sin(Math.PI * 0.32) * 38);
  ctx.closePath();
  ctx.fillStyle = '#ffe9a8';
  ctx.fill();
  inkStroke(ctx, 4);
  ctx.stroke();
  drawSparkleStar(ctx, 34, -30, 11, '#ffd166');
  drawSparkleStar(ctx, 48, 6, 8, '#fff6e3');
  ctx.restore();
}

function drawRooftopHouses(ctx, changed) {
  const houses = [
    { x: 6, w: 120, top: 168, color: '#2c2f6b' },
    { x: 140, w: 130, top: 148, color: '#34387a' },
    { x: 330, w: 120, top: 160, color: '#2c2f6b' },
    { x: 452, w: 150, top: 140, color: '#3a3e85' },
  ];
  for (const house of houses) {
    drawPolygon(ctx, [[house.x - 8, house.top + 34], [house.x + house.w / 2, house.top], [house.x + house.w + 8, house.top + 34]], '#1e2050', 4);
    ctx.fillStyle = house.color;
    ctx.fillRect(house.x, house.top + 32, house.w, 130);
    inkStroke(ctx, 4);
    ctx.strokeRect(house.x, house.top + 32, house.w, 130);
  }
  // lit windows, same on both twins except the one difference window
  const windows = [
    [34, 226], [78, 226], [176, 208], [222, 208], [176, 252], [362, 220], [404, 220], [482, 244], [540, 244],
  ];
  for (const [wx, wy] of windows) drawRoundedBox(ctx, wx, wy, 24, 30, 5, '#ffd166', 3.5);
  const dark = changed.has('dark-window');
  drawRoundedBox(ctx, 500, 181, 26, 32, 5, dark ? '#23255c' : '#ffd166', 3.5);
  drawThickLine(ctx, 513, 181, 513, 213, INK, 3);
}

function drawLanternStrings(ctx, changed, clock) {
  drawSaggingString(ctx, -12, 36, 620, 26, 74);
  const topLanterns = [
    { t: 0.2, r: 24, color: '#ff8a5e' },
    { t: 0.34, r: 27, color: '#ffd166' },
    { t: 0.69, r: 27, color: '#ff6b9d' },
    { t: 0.87, r: 24, color: '#2ec4b6' },
  ];
  for (const [index, lantern] of topLanterns.entries()) {
    const anchor = pointOnSaggingString(-12, 36, 620, 26, 74, lantern.t);
    const sway = Math.sin(clock * 1.1 + index * 1.7) * 0.045;
    drawPaperLantern(ctx, anchor.x, anchor.y + lantern.r + 14, lantern.r, lantern.color, sway);
  }
  // the biggest lantern of the festival, centre stage
  const bigAnchor = pointOnSaggingString(-12, 36, 620, 26, 74, 0.5);
  const bigColor = changed.has('plum-lantern') ? '#9b5de5' : '#12b5a5';
  drawPaperLantern(ctx, bigAnchor.x, bigAnchor.y + 52, 37, bigColor, Math.sin(clock * 1.1 + 3) * 0.04);

  drawSaggingString(ctx, -12, 128, 620, 116, 56);
  const lowLanterns = [
    { t: 0.07, r: 19, color: '#ffd166' },
    { t: 0.9, r: 19, color: '#ff8a5e' },
    { t: 0.97, r: 16, color: '#2ec4b6' },
  ];
  for (const [index, lantern] of lowLanterns.entries()) {
    const anchor = pointOnSaggingString(-12, 128, 620, 116, 56, lantern.t);
    drawPaperLantern(ctx, anchor.x, anchor.y + lantern.r + 12, lantern.r, lantern.color, Math.sin(clock * 1.3 + index) * 0.05);
  }
}

function drawBuntingRow(ctx, changed) {
  drawSaggingString(ctx, 16, 148, 308, 118, 48);
  const flagColors = ['#ff6b5e', '#ffd166', '#2ec4b6', '#ff6b9d', '#ffd166'];
  const spots = [0.16, 0.36, 0.56, 0.76, 0.93];
  for (const [index, t] of spots.entries()) {
    if (index === 2 && changed.has('bunting-flag')) continue;
    const anchor = pointOnSaggingString(16, 148, 308, 118, 48, t);
    drawBuntingFlag(ctx, anchor.x, anchor.y + 2, 30, 34, flagColors[index]);
  }
}

function drawStallFrame(ctx, x, awningColors, stripeCount) {
  drawThickLine(ctx, x + 10, 292, x + 10, 472, '#7a4a2b', 9);
  drawThickLine(ctx, x + 182, 292, x + 182, 472, '#7a4a2b', 9);
  ctx.fillStyle = '#4a2f5e';
  ctx.fillRect(x + 4, 296, 184, 104);
  inkStroke(ctx, 4);
  ctx.strokeRect(x + 4, 296, 184, 104);
  drawStripedAwning(ctx, x - 4, 238, 200, 54, awningColors, stripeCount);
  drawRoundedBox(ctx, x - 2, 398, 196, 76, 8, '#8a5a33', 4);
  drawThickLine(ctx, x + 6, 424, x + 186, 424, 'rgba(38,34,74,0.4)', 3);
  drawThickLine(ctx, x + 6, 450, x + 186, 450, 'rgba(38,34,74,0.4)', 3);
}

function drawFruitStallGoods(ctx, changed) {
  // apple pyramid, identical on both twins
  const apples = [[58, 384], [84, 384], [71, 362]];
  for (const [ax, ay] of apples) {
    drawCircle(ctx, ax, ay, 15, '#e63950', 3.5);
    drawLeafShape(ctx, ax, ay - 14, 16, 6, -0.7, '#57cc7a');
  }
  drawWoodenCrate(ctx, 40, 398, 66, 30, '#a06a3a');
  // the watermelon that becomes a pile of oranges
  if (changed.has('watermelon-oranges')) {
    const oranges = [[126, 384], [152, 384], [178, 384], [139, 362], [165, 362], [152, 342]];
    for (const [ox, oy] of oranges) {
      drawCircle(ctx, ox, oy, 15, '#ff9f1c', 3.5);
      drawCircle(ctx, ox - 5, oy - 6, 4, '#ffc46b', 0);
    }
  } else {
    drawEllipse(ctx, 152, 374, 42, 27, '#2f9e5f', 4);
    ctx.beginPath();
    ctx.ellipse(152, 366, 34, 19, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = '#ff5d73';
    ctx.fill();
    inkStroke(ctx, 3.5);
    ctx.stroke();
    for (const seedX of [132, 152, 172]) drawEllipse(ctx, seedX, 358, 3.4, 5, INK, 0);
    drawThickLine(ctx, 122, 388, 128, 366, 'rgba(38,34,74,0.45)', 4);
    drawThickLine(ctx, 182, 388, 176, 366, 'rgba(38,34,74,0.45)', 4);
  }
  drawWoodenCrate(ctx, 112, 398, 84, 30, '#a06a3a');
  // hanging garlic braid
  for (let i = 0; i < 3; i++) drawEllipse(ctx, 214, 322 + i * 24, 11, 14, '#fff6e3', 3);
}

function drawCentreStallGoods(ctx, changed) {
  // hanging sign: a fish on one twin, a leaf on the other
  drawThickLine(ctx, 268, 292, 268, 306, INK, 3);
  drawThickLine(ctx, 340, 292, 340, 306, INK, 3);
  drawRoundedBox(ctx, 248, 304, 112, 56, 12, '#fff6e3', 4);
  if (changed.has('leaf-sign')) {
    drawLeafShape(ctx, 272, 344, 62, 24, -0.5, '#2f9e5f');
    drawThickLine(ctx, 280, 352, 268, 362, '#2f9e5f', 5);
  } else {
    drawEllipse(ctx, 298, 332, 34, 17, '#2ec4b6', 3.5);
    drawPolygon(ctx, [[328, 332], [350, 316], [350, 348]], '#12b5a5', 3.5);
    drawCircle(ctx, 282, 328, 4, INK, 0);
    ctx.beginPath();
    ctx.arc(298, 332, 16, -0.9, 0.9);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // spice jars along the counter
  const jarColors = ['#e63950', '#ff9f1c', '#9b5de5', '#57cc7a'];
  for (const [index, color] of jarColors.entries()) {
    const jx = 252 + index * 34;
    drawRoundedBox(ctx, jx, 368, 26, 32, 7, color, 3.5);
    drawRoundedBox(ctx, jx + 3, 360, 20, 10, 4, '#ffd166', 3);
  }
  drawPaperLantern(ctx, 362, 356, 17, '#ff6b9d', 0);
}

function drawStallShelfExtras(ctx) {
  // jars and bottles filling the pottery stall's left shelf
  drawThickLine(ctx, 396, 352, 452, 352, '#7a4a2b', 6);
  const shelfColors = ['#2ec4b6', '#ff6b9d', '#ffd166'];
  for (const [index, color] of shelfColors.entries()) {
    drawRoundedBox(ctx, 400 + index * 19, 326, 15, 26, 5, color, 3);
    drawRoundedBox(ctx, 403 + index * 19, 318, 9, 9, 3, '#fff6e3', 2.5);
  }
  // paper stars dangling inside the centre stall
  for (const [sx, sy] of [[232, 330], [376, 330]]) {
    drawThickLine(ctx, sx, 300, sx, sy - 14, 'rgba(255,246,227,0.7)', 2.5);
    drawStarShape(ctx, sx, sy, 14, 6, '#ffd166', 5);
  }
  // stacked crates beside the fruit stall
  drawWoodenCrate(ctx, 196, 428, 34, 44, '#a06a3a');
  drawCircle(ctx, 206, 420, 10, '#ff9f1c', 3);
  drawCircle(ctx, 222, 420, 10, '#e63950', 3);
}

function drawPotteryStallGoods(ctx, changed) {
  // stack of bowls that loses one
  const bowlCount = changed.has('bowl-stack') ? 3 : 4;
  const bowlColors = ['#2ec4b6', '#ffd166', '#ff6b5e', '#9b5de5'];
  for (let i = 0; i < bowlCount; i++) {
    const by = 392 - i * 17;
    ctx.beginPath();
    ctx.arc(478, by, 30, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = bowlColors[i];
    ctx.fill();
    inkStroke(ctx, 3.5);
    ctx.stroke();
    drawEllipse(ctx, 478, by, 30, 7, '#fff6e3', 3);
  }
  // teapot and cups
  drawEllipse(ctx, 414, 378, 24, 19, '#ff8a5e', 3.5);
  drawPolygon(ctx, [[434, 372], [454, 362], [436, 384]], '#ff8a5e', 3.5);
  drawCircle(ctx, 414, 358, 6, INK, 0);
  drawRoundedBox(ctx, 524, 374, 30, 24, 6, '#fff6e3', 3.5);
  drawRoundedBox(ctx, 524, 346, 30, 24, 6, '#9be7c4', 3.5);
  // vases on the shelf
  drawPolygon(ctx, [[402, 344], [410, 316], [424, 316], [432, 344]], '#9b5de5', 3.5);
  drawPolygon(ctx, [[532, 344], [540, 320], [552, 320], [560, 344]], '#2ec4b6', 3.5);
}

function drawRiverBoat(ctx, changed, clock) {
  const bob = Math.sin(clock * 1.4) * 2.5;
  ctx.save();
  ctx.translate(0, bob);
  drawThickLine(ctx, 478, 448, 478, 552, '#7a4a2b', 7);
  // sail with its patch
  drawPolygon(ctx, [[472, 456], [472, 544], [400, 544]], '#fff6e3', 4);
  drawPolygon(ctx, [[486, 470], [486, 544], [540, 544]], '#ffe3a3', 4);
  if (changed.has('sail-patch')) {
    drawStarShape(ctx, 452, 512, 21, 9, '#ff6b5e', 5);
  } else {
    drawCircle(ctx, 452, 512, 19, '#2ec4b6', 3.5);
    drawCircle(ctx, 452, 512, 10, '#9be7c4', 0);
  }
  drawBuntingFlag(ctx, 478, 448, 26, 24, '#e63950');
  // hull
  drawPolygon(ctx, [[398, 544], [572, 544], [546, 582], [424, 582]], '#8a5a33', 4);
  drawThickLine(ctx, 406, 560, 562, 560, 'rgba(38,34,74,0.45)', 3);
  drawCircle(ctx, 452, 562, 8, '#ffd166', 3);
  drawCircle(ctx, 498, 562, 8, '#ffd166', 3);
  // stern lantern on its pole, with a reflection that leaves with it
  drawThickLine(ctx, 556, 548, 556, 474, '#7a4a2b', 6);
  if (!changed.has('boat-lantern')) {
    drawPaperLantern(ctx, 552, 452, 19, '#ffd166', Math.sin(clock * 1.6) * 0.05);
  }
  ctx.restore();
  if (!changed.has('boat-lantern')) {
    ctx.fillStyle = 'rgba(255,209,102,0.5)';
    for (let i = 0; i < 3; i++) {
      const wobble = Math.sin(clock * 2 + i * 1.4) * 4;
      ctx.fillRect(540 + wobble, 586 + i * 5, 26 - i * 5, 3);
    }
  }
}

export function drawLanternMarketScene(ctx, changed, clock) {
  // indigo night sky in two flat bands, warm glow at the rooftops
  ctx.fillStyle = '#23255c';
  ctx.fillRect(0, 0, 608, 150);
  ctx.fillStyle = '#2e3170';
  ctx.fillRect(0, 150, 608, 110);
  ctx.fillStyle = '#6b3a6e';
  ctx.fillRect(0, 238, 608, 34);
  for (const star of STARS) drawSparkleStar(ctx, star.x, star.y, 3.4 * star.r, 'rgba(255,246,227,0.85)');
  drawCrescentMoon(ctx, 78, 78, changed.has('moon-flip'));
  drawRooftopHouses(ctx, changed);

  // promenade and river
  ctx.fillStyle = '#3d3a6e';
  ctx.fillRect(0, 472, 608, 46);
  ctx.fillStyle = '#17556b';
  ctx.fillRect(0, 518, 608, 82);
  ctx.fillStyle = 'rgba(255,246,227,0.16)';
  for (let i = 0; i < 9; i++) ctx.fillRect(18 + i * 68, 486, 40, 5);
  // lantern reflections shimmering on the water, same clock on both panels
  const reflectionColors = ['rgba(255,138,94,0.55)', 'rgba(255,209,102,0.55)', 'rgba(46,196,182,0.5)', 'rgba(255,107,157,0.5)'];
  for (let i = 0; i < 12; i++) {
    const rx = 26 + i * 50 + Math.sin(clock * 1.8 + i * 2.1) * 5;
    ctx.fillStyle = reflectionColors[i % reflectionColors.length];
    ctx.fillRect(rx, 530 + (i % 3) * 18, 30 - (i % 3) * 6, 4);
  }
  // ordinary ripples, plus the one extra ripple on the twin
  const rippleSpots = [[96, 544], [340, 570], [150, 578]];
  if (changed.has('extra-ripple')) rippleSpots.push([250, 556]);
  for (const [rx, ry] of rippleSpots) {
    for (const ring of [26, 17, 8]) {
      ctx.beginPath();
      ctx.ellipse(rx, ry, ring, ring * 0.36, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(155,231,196,0.8)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }

  // three festival stalls
  const leftStripes = changed.has('awning-stripes') ? 6 : 8;
  drawStallFrame(ctx, 36, ['#ff6b5e', '#fff6e3'], leftStripes);
  drawStallFrame(ctx, 212, ['#2ec4b6', '#fff6e3'], 8);
  drawStallFrame(ctx, 388, ['#9b5de5', '#ffd166'], 8);
  drawFruitStallGoods(ctx, changed);
  drawCentreStallGoods(ctx, changed);
  drawPotteryStallGoods(ctx, changed);
  drawStallShelfExtras(ctx);

  drawRiverBoat(ctx, changed, clock);

  // dock, crate and the festival cat
  ctx.fillStyle = '#6e4a2f';
  ctx.fillRect(10, 502, 176, 16);
  inkStroke(ctx, 4);
  ctx.strokeRect(10, 502, 176, 16);
  drawThickLine(ctx, 34, 518, 34, 552, '#54371f', 9);
  drawThickLine(ctx, 160, 518, 160, 552, '#54371f', 9);
  drawWoodenCrate(ctx, 40, 466, 96, 38);
  drawSittingCat(ctx, 88, 430, 1.02, '#f4a259', !changed.has('cat-ribbon'));

  drawBuntingRow(ctx, changed);
  drawLanternStrings(ctx, changed, clock);

  for (const [index, fly] of FIREFLIES.entries()) {
    const driftX = Math.sin(clock * 0.9 + index * 2.4) * 7;
    const driftY = Math.cos(clock * 1.2 + index * 1.9) * 5;
    drawCircle(ctx, fly.x + driftX, fly.y + driftY, 3.2, 'rgba(255,233,168,0.9)', 0);
  }
}
