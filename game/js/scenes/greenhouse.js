// Scene 2 — Clockwork Greenhouse: cream glass arches, monstera leaves, tea.
// drawGreenhouseScene paints either twin; `changed` holds the difference ids
// that should appear in their altered form on this panel.

import {
  INK, drawCircle, drawEllipse, drawPolygon, drawRoundedBox, drawThickLine,
  drawLeafShape, drawRoundFlower, drawTerracottaPot, drawStarShape, inkStroke,
} from '../scene-kit.js';

export const GREENHOUSE_DIFFERENCES = [
  { id: 'clock-hands', x: 304, y: 96, tier: 'story', label: 'the clock jumped ahead', chip: 'Clock' },
  { id: 'yellow-flower', x: 304, y: 360, tier: 'story', label: 'the big flower turned yellow', chip: 'Big flower' },
  { id: 'butterfly-wings', x: 128, y: 150, tier: 'story', label: 'the butterfly swapped its wings', chip: 'Butterfly' },
  { id: 'hanging-pot', x: 492, y: 150, tier: 'story', label: 'the hanging pot floated away', chip: 'Hanging pot' },
  { id: 'snail-shell', x: 96, y: 430, tier: 'story', label: 'the snail repainted its shell', chip: 'Snail' },
  { id: 'pot-stripe', x: 492, y: 430, tier: 'story', label: 'the big pot lost its stripe', chip: 'Pot stripe' },
  { id: 'monstera-hole', x: 170, y: 300, tier: 'story', label: 'a hole appeared in the leaf', chip: 'Leaf hole' },
  { id: 'watering-can', x: 400, y: 486, tier: 'classic', label: 'the watering can turned around', chip: 'Watering can' },
  { id: 'book-cover', x: 208, y: 486, tier: 'classic', label: 'the book cover traded sun for moon', chip: 'Book cover' },
  { id: 'tea-steam', x: 304, y: 486, tier: 'classic', label: 'the tea lost a curl of steam', chip: 'Tea steam' },
  { id: 'sprout-count', x: 420, y: 238, tier: 'expert', label: 'one sprout went back to sleep', chip: 'Sprouts' },
  { id: 'bee-stripes', x: 210, y: 210, tier: 'expert', label: 'the bee lost a stripe', chip: 'Bee' },
];

function drawArchedWindow(ctx, x, w) {
  const top = 34;
  const bottom = 308;
  ctx.beginPath();
  ctx.moveTo(x, bottom);
  ctx.lineTo(x, top + w / 2);
  ctx.arc(x + w / 2, top + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, bottom);
  ctx.closePath();
  ctx.fillStyle = '#cdeeda';
  ctx.fill();
  inkStroke(ctx, 5);
  ctx.stroke();
  ctx.save();
  ctx.clip();
  // garden blobs outside the glass
  drawCircle(ctx, x + 34, 250, 52, '#8fd6a4', 0);
  drawCircle(ctx, x + w - 30, 268, 58, '#6fc98f', 0);
  drawCircle(ctx, x + w / 2, 300, 62, '#a5e3b8', 0);
  drawCircle(ctx, x + 52, 120, 30, '#e8f7ee', 0);
  // sunbeam slanting through
  ctx.beginPath();
  ctx.moveTo(x + 18, 60);
  ctx.lineTo(x + 74, 60);
  ctx.lineTo(x + 30, bottom);
  ctx.lineTo(x - 10, bottom);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,240,180,0.5)';
  ctx.fill();
  ctx.restore();
  drawThickLine(ctx, x + w / 2, top + 6, x + w / 2, bottom, '#7a5c3e', 5);
  drawThickLine(ctx, x + 4, 196, x + w - 4, 196, '#7a5c3e', 5);
  drawRoundedBox(ctx, x - 8, bottom, w + 16, 16, 6, '#a97c50', 4);
}

function drawWallClock(ctx, changed) {
  drawCircle(ctx, 304, 96, 46, '#c96f4a', 5);
  drawCircle(ctx, 304, 96, 37, '#fff6e3', 3);
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? 27 : 31;
    drawThickLine(ctx,
      304 + Math.cos(angle) * inner, 96 + Math.sin(angle) * inner,
      304 + Math.cos(angle) * 34, 96 + Math.sin(angle) * 34, INK, i % 3 === 0 ? 4 : 2.5);
  }
  // ten past ten on one twin, twenty-five to five on the other
  const hourAngle = changed.has('clock-hands') ? (4.58 / 12) * Math.PI * 2 - Math.PI / 2 : (10.17 / 12) * Math.PI * 2 - Math.PI / 2;
  const minuteAngle = changed.has('clock-hands') ? (35 / 60) * Math.PI * 2 - Math.PI / 2 : (10 / 60) * Math.PI * 2 - Math.PI / 2;
  drawThickLine(ctx, 304, 96, 304 + Math.cos(hourAngle) * 20, 96 + Math.sin(hourAngle) * 20, INK, 7);
  drawThickLine(ctx, 304, 96, 304 + Math.cos(minuteAngle) * 30, 96 + Math.sin(minuteAngle) * 30, '#e63950', 5);
  drawCircle(ctx, 304, 96, 5, INK, 0);
  drawCircle(ctx, 304, 44, 7, '#ffd166', 3);
}

function drawButterfly(ctx, x, y, swapped, clock) {
  const flutter = Math.sin(clock * 6) * 0.16;
  const topColor = swapped ? '#9b5de5' : '#ff6b5e';
  const bottomColor = swapped ? '#ff6b5e' : '#9b5de5';
  ctx.save();
  ctx.translate(x, y + Math.sin(clock * 2.2) * 4);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.rotate(-flutter);
    drawEllipse(ctx, 34, -20, 36, 24, topColor, 4, -0.5);
    drawEllipse(ctx, 30, 20, 30, 20, bottomColor, 4, 0.55);
    drawCircle(ctx, 44, -26, 8, '#fff6e3', 0);
    drawCircle(ctx, 26, -12, 5.5, '#fff6e3', 0);
    drawCircle(ctx, 34, 22, 6, '#ffd166', 0);
    ctx.restore();
  }
  drawEllipse(ctx, 0, 0, 9, 30, INK, 3);
  drawCircle(ctx, 0, -32, 10, INK, 3);
  ctx.beginPath();
  ctx.moveTo(-4, -40);
  ctx.quadraticCurveTo(-20, -58, -30, -56);
  ctx.moveTo(4, -40);
  ctx.quadraticCurveTo(20, -58, 30, -56);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  drawCircle(ctx, -31, -56, 5, '#ffd166', 2.5);
  drawCircle(ctx, 31, -56, 5, '#ffd166', 2.5);
  ctx.restore();
}

function drawBee(ctx, x, y, stripeCount, clock) {
  const bobY = Math.sin(clock * 3.4) * 5;
  ctx.save();
  ctx.translate(x, y + bobY);
  ctx.rotate(-0.25);
  drawEllipse(ctx, -6, -22, 20, 11, 'rgba(220,240,255,0.9)', 3, -0.5);
  drawEllipse(ctx, 14, -24, 17, 10, 'rgba(220,240,255,0.9)', 3, 0.4);
  drawEllipse(ctx, 0, 0, 30, 21, '#ffd166', 4);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 21, 0, 0, Math.PI * 2);
  ctx.clip();
  const stripeXs = stripeCount === 3 ? [-14, 0, 14] : [-8, 8];
  for (const sx of stripeXs) {
    ctx.fillStyle = INK;
    ctx.fillRect(sx - 5, -22, 10, 44);
  }
  ctx.restore();
  drawCircle(ctx, 24, -4, 3.4, INK, 0);
  drawPolygon(ctx, [[-30, 0], [-42, -5], [-42, 6]], INK, 2.5);
  ctx.restore();
  // dotted flight trail, identical on both twins
  ctx.fillStyle = 'rgba(38,34,74,0.4)';
  for (let i = 0; i < 5; i++) {
    drawCircle(ctx, x - 52 - i * 17, y + 26 + Math.sin(i * 1.5) * 8, 3, 'rgba(38,34,74,0.4)', 0);
  }
}

function drawHangingPlant(ctx, x, y, present, clock) {
  drawThickLine(ctx, x, 0, x, y - 34, '#7a5c3e', 4);
  ctx.beginPath();
  ctx.arc(x, y - 40, 8, 0, Math.PI * 2);
  inkStroke(ctx, 4);
  ctx.stroke();
  if (!present) return;
  const sway = Math.sin(clock * 1.2 + x) * 2;
  ctx.save();
  ctx.translate(sway, 0);
  drawThickLine(ctx, x - 34, y - 6, x, y - 38, '#7a5c3e', 3.5);
  drawThickLine(ctx, x + 34, y - 6, x, y - 38, '#7a5c3e', 3.5);
  drawTerracottaPot(ctx, x, y - 4, 84, 52, false);
  drawLeafShape(ctx, x - 8, y - 18, 62, 20, -2.5, '#2f9e5f');
  drawLeafShape(ctx, x + 8, y - 20, 66, 21, -0.6, '#3cb56b');
  drawLeafShape(ctx, x, y - 24, 54, 18, -1.55, '#57cc7a');
  // trailing vine with round leaves
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 20);
  ctx.quadraticCurveTo(x - 48, y + 70, x - 36, y + 112);
  ctx.strokeStyle = '#2f9e5f';
  ctx.lineWidth = 4;
  ctx.stroke();
  for (let i = 0; i < 4; i++) drawCircle(ctx, x - 40 + (i % 2) * 10, y + 44 + i * 24, 10, '#57cc7a', 3);
  ctx.restore();
}

function drawMonsteraAndSnail(ctx, changed) {
  // stems rising from a floor pot on the left
  drawTerracottaPot(ctx, 104, 500, 104, 66, false);
  drawThickLine(ctx, 104, 500, 66, 372, '#2f7d4a', 7);
  drawThickLine(ctx, 104, 500, 132, 356, '#2f7d4a', 7);
  drawThickLine(ctx, 104, 500, 178, 330, '#2f7d4a', 7);
  drawLeafShape(ctx, 30, 392, 96, 40, -2.75, '#2f9e5f');
  drawLeafShape(ctx, 92, 360, 104, 44, -2.2, '#3cb56b');
  // the big leaf that may gain a hole
  ctx.save();
  ctx.translate(170, 300);
  ctx.rotate(-0.5);
  ctx.beginPath();
  ctx.moveTo(-72, 0);
  ctx.quadraticCurveTo(-30, -56, 44, -34);
  ctx.quadraticCurveTo(84, -12, 72, 22);
  ctx.quadraticCurveTo(20, 58, -40, 38);
  ctx.quadraticCurveTo(-76, 24, -72, 0);
  ctx.fillStyle = '#2f9e5f';
  ctx.fill();
  inkStroke(ctx, 4);
  ctx.stroke();
  drawThickLine(ctx, -64, 4, 66, 2, 'rgba(38,34,74,0.4)', 3);
  for (const notch of [[-30, -34], [8, -42], [44, -26]]) {
    drawThickLine(ctx, notch[0], notch[1], notch[0] + 8, notch[1] + 26, '#f7ecd2', 7);
  }
  if (changed.has('monstera-hole')) {
    drawEllipse(ctx, 6, 12, 17, 12, '#f7ecd2', 3.5, 0.3);
  }
  ctx.restore();
  // a broad leaf for the snail to cross
  drawLeafShape(ctx, 18, 452, 150, 34, -0.12, '#57cc7a');
  const shellColor = changed.has('snail-shell') ? '#12b5a5' : '#ff6b5e';
  drawEllipse(ctx, 92, 440, 34, 13, '#a8d8a8', 3.5);
  drawCircle(ctx, 124, 428, 11, '#a8d8a8', 3.5);
  drawThickLine(ctx, 128, 420, 136, 402, '#7fb87f', 4);
  drawThickLine(ctx, 118, 419, 118, 400, '#7fb87f', 4);
  drawCircle(ctx, 137, 400, 5, INK, 0);
  drawCircle(ctx, 118, 398, 5, INK, 0);
  drawCircle(ctx, 82, 414, 27, shellColor, 4);
  ctx.beginPath();
  ctx.arc(82, 414, 17, 0.4, Math.PI * 1.9);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(82, 414, 8, 0.4, Math.PI * 1.9);
  ctx.stroke();
}

function drawCentreFlower(ctx, changed) {
  // plant stand
  drawThickLine(ctx, 272, 470, 262, 540, '#7a5c3e', 8);
  drawThickLine(ctx, 336, 470, 346, 540, '#7a5c3e', 8);
  drawRoundedBox(ctx, 252, 452, 104, 18, 7, '#a97c50', 4);
  drawTerracottaPot(ctx, 304, 404, 88, 52, false);
  drawThickLine(ctx, 304, 404, 304, 372, '#2f7d4a', 7);
  drawLeafShape(ctx, 302, 398, 58, 18, 2.75, '#3cb56b');
  drawLeafShape(ctx, 306, 392, 58, 18, 0.35, '#2f9e5f');
  const petalColor = changed.has('yellow-flower') ? '#ffd166' : '#ff6b9d';
  const centreColor = changed.has('yellow-flower') ? '#ff8a5e' : '#ffd166';
  drawRoundFlower(ctx, 304, 360, 27, petalColor, centreColor, 7);
  drawRoundFlower(ctx, 246, 392, 13, '#c39bff', '#fff6e3', 6);
  drawRoundFlower(ctx, 362, 392, 13, '#ff8a5e', '#fff6e3', 6);
}

function drawBigRightPot(ctx, changed) {
  drawThickLine(ctx, 492, 404, 448, 320, '#2f7d4a', 7);
  drawThickLine(ctx, 492, 404, 496, 308, '#2f7d4a', 7);
  drawThickLine(ctx, 492, 404, 544, 326, '#2f7d4a', 7);
  drawLeafShape(ctx, 452, 322, 88, 34, -2.6, '#2f9e5f');
  drawLeafShape(ctx, 496, 310, 92, 36, -1.65, '#3cb56b');
  drawLeafShape(ctx, 540, 330, 80, 32, -0.55, '#57cc7a');
  drawRoundFlower(ctx, 448, 356, 14, '#ff6b9d', '#ffd166', 6);
  drawRoundFlower(ctx, 548, 368, 14, '#c39bff', '#fff6e3', 6);
  drawTerracottaPot(ctx, 492, 400, 126, 96, !changed.has('pot-stripe'));
  // a small frog keeping watch on the rim
  drawEllipse(ctx, 540, 386, 17, 12, '#57cc7a', 3.5);
  drawCircle(ctx, 532, 374, 6, '#57cc7a', 3);
  drawCircle(ctx, 548, 374, 6, '#57cc7a', 3);
  drawCircle(ctx, 532, 374, 2.6, INK, 0);
  drawCircle(ctx, 548, 374, 2.6, INK, 0);
}

function drawSproutShelf(ctx, changed) {
  drawRoundedBox(ctx, 372, 262, 118, 14, 6, '#a97c50', 4);
  const potXs = [392, 420, 448];
  for (const [index, px] of potXs.entries()) {
    drawTerracottaPot(ctx, px, 238, 34, 26, false);
    const sprouts = index === 1 && changed.has('sprout-count') ? 2 : 3;
    for (let s = 0; s < sprouts; s++) {
      const sx = px - 9 + s * 9 + (sprouts === 2 ? 4 : 0);
      drawThickLine(ctx, sx, 232, sx, 216, '#2f7d4a', 3.5);
      drawLeafShape(ctx, sx, 218, 15, 6, s === 1 ? -1.5 : (s === 0 ? -2.4 : -0.7), '#57cc7a');
    }
  }
  // seed packets leaning on the shelf
  drawRoundedBox(ctx, 372, 226, 20, 36, 4, '#ffd166', 3);
  drawCircle(ctx, 382, 240, 6, '#ff6b5e', 0);
}

function drawTeaTable(ctx, changed, clock) {
  drawRoundedBox(ctx, 146, 510, 232, 16, 7, '#a97c50', 4);
  drawThickLine(ctx, 166, 526, 160, 578, '#7a5c3e', 9);
  drawThickLine(ctx, 358, 526, 364, 578, '#7a5c3e', 9);
  // the book with its sun-or-moon cover, propped upright
  ctx.save();
  ctx.translate(208, 486);
  ctx.rotate(-0.06);
  drawRoundedBox(ctx, -34, -42, 68, 86, 7, '#5b4b9e', 4);
  drawRoundedBox(ctx, -26, -34, 52, 70, 5, '#6f5fc0', 3);
  if (changed.has('book-cover')) {
    ctx.beginPath();
    ctx.arc(4, -8, 17, Math.PI * 0.35, Math.PI * 1.65);
    ctx.quadraticCurveTo(18, -8, Math.cos(Math.PI * 0.35) * 17 + 4, Math.sin(Math.PI * 0.35) * 17 - 8);
    ctx.closePath();
    ctx.fillStyle = '#ffe9a8';
    ctx.fill();
    inkStroke(ctx, 3);
    ctx.stroke();
    drawStarShape(ctx, 14, -24, 7, 3, '#ffd166', 5);
  } else {
    drawCircle(ctx, 0, -8, 15, '#ffd166', 3);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      drawThickLine(ctx, Math.cos(angle) * 19, -8 + Math.sin(angle) * 19, Math.cos(angle) * 26, -8 + Math.sin(angle) * 26, '#ffb03a', 4);
    }
  }
  drawThickLine(ctx, -18, 22, 18, 22, '#fff6e3', 4);
  drawThickLine(ctx, -12, 32, 12, 32, '#fff6e3', 4);
  ctx.restore();
  // teacup with its curls of steam
  drawEllipse(ctx, 304, 512, 34, 8, '#c39bff', 3.5);
  ctx.beginPath();
  ctx.moveTo(276, 478);
  ctx.lineTo(332, 478);
  ctx.quadraticCurveTo(330, 510, 304, 510);
  ctx.quadraticCurveTo(278, 510, 276, 478);
  ctx.closePath();
  ctx.fillStyle = '#fff6e3';
  ctx.fill();
  inkStroke(ctx, 4);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(338, 492, 13, -1.1, 1.1);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.stroke();
  drawEllipse(ctx, 304, 478, 28, 6, '#c97b4a', 3);
  drawRoundFlower(ctx, 304, 494, 6, '#ff6b9d', '#ffd166', 5);
  const steamCurls = changed.has('tea-steam') ? 2 : 3;
  for (let i = 0; i < steamCurls; i++) {
    const sx = 288 + i * 16 + (steamCurls === 2 ? 8 : 0);
    const wiggle = Math.sin(clock * 2.4 + i * 1.8) * 3;
    for (const [style, width] of [['rgba(255,255,255,0.9)', 9], ['rgba(90,94,158,0.85)', 4.5]]) {
      ctx.beginPath();
      ctx.moveTo(sx, 466);
      ctx.bezierCurveTo(sx - 8 + wiggle, 452, sx + 8 + wiggle, 444, sx + wiggle, 430);
      ctx.strokeStyle = style;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }
  // biscuits on a plate
  drawEllipse(ctx, 262, 512, 24, 7, '#9be7c4', 3);
  drawCircle(ctx, 254, 502, 11, '#e0a458', 3);
  drawCircle(ctx, 270, 500, 11, '#e0a458', 3);
  drawCircle(ctx, 254, 500, 2.4, '#7a4a2b', 0);
  drawCircle(ctx, 270, 498, 2.4, '#7a4a2b', 0);
}

function drawWateringCan(ctx, changed) {
  const flipped = changed.has('watering-can');
  ctx.save();
  ctx.translate(400, 486);
  if (flipped) ctx.scale(-1, 1);
  // spout reaching left with its rose head, handle on the right
  drawPolygon(ctx, [[-24, 6], [-66, -30], [-54, -42], [-16, -12]], '#12b5a5', 4);
  drawEllipse(ctx, -64, -38, 13, 9, '#0e9488', 3.5, -0.7);
  ctx.beginPath();
  ctx.arc(34, -6, 24, -1.25, 1.25);
  ctx.strokeStyle = '#0e9488';
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(34, -6, 24, -1.25, 1.25);
  inkStroke(ctx, 2.5);
  ctx.stroke();
  drawRoundedBox(ctx, -30, -26, 62, 58, 12, '#2ec4b6', 4);
  drawEllipse(ctx, 0, -26, 20, 7, '#0e9488', 3.5);
  drawRoundFlower(ctx, 0, 4, 9, '#fff6e3', '#ffd166', 6);
  ctx.restore();
}

export function drawGreenhouseScene(ctx, changed, clock) {
  ctx.fillStyle = '#f7ecd2';
  ctx.fillRect(0, 0, 608, 600);
  drawArchedWindow(ctx, 30, 166);
  drawArchedWindow(ctx, 221, 166);
  drawArchedWindow(ctx, 412, 166);
  // tiled floor
  ctx.fillStyle = '#e8b98a';
  ctx.fillRect(0, 540, 608, 60);
  ctx.fillStyle = 'rgba(201,111,74,0.5)';
  for (let i = 0; i < 8; i++) if (i % 2 === 0) ctx.fillRect(i * 76, 540, 76, 60);
  drawThickLine(ctx, 0, 540, 608, 540, INK, 4);
  // wall trim and a trailing vine in the corner
  drawThickLine(ctx, 0, 336, 608, 336, 'rgba(169,124,80,0.6)', 5);
  ctx.beginPath();
  ctx.moveTo(596, 0);
  ctx.quadraticCurveTo(566, 90, 588, 180);
  ctx.strokeStyle = '#2f9e5f';
  ctx.lineWidth = 4;
  ctx.stroke();
  for (let i = 0; i < 5; i++) drawLeafShape(ctx, 584 - (i % 2) * 12, 34 + i * 36, 34, 13, i % 2 ? 0.5 : 2.6, '#57cc7a');

  drawWallClock(ctx, changed);
  drawHangingPlant(ctx, 492, 150, !changed.has('hanging-pot'), clock);
  drawSproutShelf(ctx, changed);
  drawMonsteraAndSnail(ctx, changed);
  drawCentreFlower(ctx, changed);
  drawBigRightPot(ctx, changed);
  drawTeaTable(ctx, changed, clock);
  drawWateringCan(ctx, changed);

  // mushroom cluster and a watering puddle for the floor corners
  for (const [mx, my, ms] of [[36, 566, 1], [62, 576, 0.7]]) {
    drawRoundedBox(ctx, mx - 6 * ms, my, 12 * ms, 18 * ms, 5, '#fff6e3', 3);
    ctx.beginPath();
    ctx.arc(mx, my + 2, 20 * ms, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#e63950';
    ctx.fill();
    inkStroke(ctx, 3.5);
    ctx.stroke();
    drawCircle(ctx, mx - 8 * ms, my - 8 * ms, 3.4 * ms, '#fff6e3', 0);
    drawCircle(ctx, mx + 7 * ms, my - 11 * ms, 2.8 * ms, '#fff6e3', 0);
  }
  drawEllipse(ctx, 452, 566, 44, 10, 'rgba(46,196,182,0.45)', 0);

  drawButterfly(ctx, 128, 150, changed.has('butterfly-wings'), clock);
  drawBee(ctx, 210, 210, changed.has('bee-stripes') ? 2 : 3, clock);
}
