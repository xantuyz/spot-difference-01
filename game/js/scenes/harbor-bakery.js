// Scene 3 — Harbor Bakery: pastel morning, lighthouse, sailboat, warm bread.
// drawHarborBakeryScene paints either twin; `changed` holds the difference
// ids that should appear in their altered form on this panel.

import {
  INK, drawCircle, drawEllipse, drawPolygon, drawRoundedBox, drawThickLine,
  drawSaggingString, pointOnSaggingString, drawBuntingFlag, drawLeafShape,
  drawRoundFlower, drawSeagull, drawCloudPuff, drawWoodenCrate, inkStroke,
} from '../scene-kit.js';

export const HARBOR_BAKERY_DIFFERENCES = [
  { id: 'lighthouse-band', x: 96, y: 170, tier: 'story', label: 'the lighthouse changed its stripe', chip: 'Lighthouse' },
  { id: 'bakery-sign', x: 304, y: 300, tier: 'story', label: 'the sign traded pretzel for croissant', chip: 'Bakery sign' },
  { id: 'missing-gull', x: 408, y: 84, tier: 'story', label: 'a seagull flew off', chip: 'Seagull' },
  { id: 'sail-stripe', x: 500, y: 300, tier: 'story', label: 'the sail lost a stripe', chip: 'Sail stripe' },
  { id: 'basket-flowers', x: 84, y: 452, tier: 'story', label: 'the basket flowers turned purple', chip: 'Basket flowers' },
  { id: 'jam-label', x: 372, y: 404, tier: 'story', label: 'the jam label changed fruit', chip: 'Jam label' },
  { id: 'loaf-slashes', x: 252, y: 404, tier: 'story', label: 'the big loaf lost a slash', chip: 'Big loaf' },
  { id: 'awning-scallop', x: 304, y: 196, tier: 'classic', label: 'an awning scallop went missing', chip: 'Awning scallop' },
  { id: 'chimney-smoke', x: 196, y: 96, tier: 'classic', label: 'the chimney puffed once less', chip: 'Chimney smoke' },
  { id: 'bucket-fish', x: 512, y: 486, tier: 'classic', label: 'a fish hid in the bucket', chip: 'Bucket fish' },
  { id: 'sun-rays', x: 552, y: 64, tier: 'expert', label: 'the sun tucked in a ray', chip: 'Sun rays' },
  { id: 'boat-flag', x: 452, y: 182, tier: 'expert', label: 'the boat flag squared itself', chip: 'Boat flag' },
];

function drawMorningSun(ctx, changed, clock) {
  const rays = changed.has('sun-rays') ? 7 : 8;
  ctx.save();
  ctx.translate(552, 64);
  ctx.rotate(Math.sin(clock * 0.4) * 0.03);
  for (let i = 0; i < rays; i++) {
    const angle = (i / 8) * Math.PI * 2 + 0.2;
    drawThickLine(ctx, Math.cos(angle) * 40, Math.sin(angle) * 40, Math.cos(angle) * 56, Math.sin(angle) * 56, '#ffb03a', 8);
  }
  drawCircle(ctx, 0, 0, 34, '#ffd166', 4);
  drawCircle(ctx, -11, -4, 3.4, INK, 0);
  drawCircle(ctx, 11, -4, 3.4, INK, 0);
  ctx.beginPath();
  ctx.arc(0, 4, 13, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  drawCircle(ctx, -20, 8, 6, 'rgba(255,107,94,0.55)', 0);
  drawCircle(ctx, 20, 8, 6, 'rgba(255,107,94,0.55)', 0);
  ctx.restore();
}

function drawLighthouse(ctx, changed, clock) {
  // rocks
  drawPolygon(ctx, [[18, 372], [66, 330], [128, 330], [172, 372], [172, 396], [18, 396]], '#8d99b8', 4);
  drawPolygon(ctx, [[52, 372], [92, 344], [132, 372]], '#a7b2cc', 3);
  // tapered tower in bands; the wide middle band is the difference
  const bandColor = changed.has('lighthouse-band') ? '#12b5a5' : '#e63950';
  const bands = [
    { y0: 128, y1: 150, color: '#fff6e3' },
    { y0: 150, y1: 192, color: bandColor },
    { y0: 192, y1: 232, color: '#fff6e3' },
    { y0: 232, y1: 268, color: '#e63950' },
    { y0: 268, y1: 338, color: '#fff6e3' },
  ];
  for (const band of bands) {
    const inset0 = (band.y0 - 128) * 0.07;
    const inset1 = (band.y1 - 128) * 0.07;
    drawPolygon(ctx, [
      [66 - inset0, band.y0], [126 + inset0, band.y0],
      [126 + inset1, band.y1], [66 - inset1, band.y1],
    ], band.color, 3.5);
  }
  drawRoundedBox(ctx, 84, 288, 24, 50, 10, '#5b4b9e', 3.5);
  drawCircle(ctx, 96, 212, 11, '#ffd166', 3.5);
  // lamp room and roof
  drawRoundedBox(ctx, 62, 116, 68, 14, 6, INK, 3);
  drawRoundedBox(ctx, 74, 84, 44, 34, 6, '#ffe9a8', 4);
  drawThickLine(ctx, 96, 84, 96, 118, INK, 3.5);
  drawPolygon(ctx, [[66, 86], [96, 52], [126, 86]], '#e63950', 4);
  drawCircle(ctx, 96, 48, 6, '#ffd166', 3);
  // rotating light beams, same phase on both panels
  const beamSwing = Math.sin(clock * 0.7) * 0.12;
  ctx.save();
  ctx.translate(96, 100);
  ctx.rotate(beamSwing);
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.lineTo(150, -26);
  ctx.lineTo(150, 30);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,233,168,0.35)';
  ctx.fill();
  ctx.restore();
}

function drawChimneyHouse(ctx, changed, clock) {
  drawPolygon(ctx, [[140, 196], [206, 150], [272, 196]], '#c96f4a', 4);
  ctx.fillStyle = '#ffe3c2';
  ctx.fillRect(152, 194, 108, 96);
  inkStroke(ctx, 4);
  ctx.strokeRect(152, 194, 108, 96);
  drawRoundedBox(ctx, 184, 108, 26, 52, 4, '#a8573f', 4);
  drawRoundedBox(ctx, 180, 100, 34, 12, 4, '#8d4a34', 3.5);
  const puffs = changed.has('chimney-smoke') ? 2 : 3;
  const puffSpots = [[196, 82, 15], [182, 58, 19], [162, 34, 24]];
  for (let i = 0; i < puffs; i++) {
    const [px, py, pr] = puffSpots[i];
    const drift = Math.sin(clock * 1.1 + i * 1.6) * 3;
    drawCircle(ctx, px + drift, py, pr, 'rgba(255,255,255,0.92)', 3.5);
  }
  drawRoundedBox(ctx, 168, 216, 26, 32, 5, '#bfe8f7', 3.5);
  drawRoundedBox(ctx, 220, 216, 26, 32, 5, '#bfe8f7', 3.5);
  drawRoundFlower(ctx, 160, 262, 8, '#ff6b9d', '#ffd166', 5);
  drawRoundFlower(ctx, 252, 262, 8, '#ff8a5e', '#fff6e3', 5);
}

function drawBakeryStall(ctx, changed) {
  // stall body and posts
  drawThickLine(ctx, 206, 222, 206, 470, '#7a4a2b', 10);
  drawThickLine(ctx, 402, 222, 402, 470, '#7a4a2b', 10);
  ctx.fillStyle = '#fff1d6';
  ctx.fillRect(198, 226, 212, 172);
  inkStroke(ctx, 4);
  ctx.strokeRect(198, 226, 212, 172);
  // shelves of bread rolls behind the sign
  drawThickLine(ctx, 210, 352, 398, 352, '#a97c50', 7);
  for (let i = 0; i < 5; i++) {
    drawEllipse(ctx, 228 + i * 38, 340, 16, 12, '#e0a458', 3);
    drawThickLine(ctx, 220 + i * 38, 334, 236 + i * 38, 334, '#b07a45', 3);
  }
  // striped awning with a scalloped edge; one scallop may be missing
  const awningX = 188;
  const awningW = 232;
  const stripeCount = 8;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(awningX, 222);
  ctx.lineTo(awningX + 16, 164);
  ctx.lineTo(awningX + awningW - 16, 164);
  ctx.lineTo(awningX + awningW, 222);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < stripeCount; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#ff6b5e' : '#fff6e3';
    ctx.fillRect(awningX + (i * awningW) / stripeCount - 2, 160, awningW / stripeCount + 3, 66);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(awningX, 222);
  ctx.lineTo(awningX + 16, 164);
  ctx.lineTo(awningX + awningW - 16, 164);
  ctx.lineTo(awningX + awningW, 222);
  ctx.closePath();
  inkStroke(ctx, 4);
  ctx.stroke();
  const scallopCount = 8;
  const scallopW = awningW / scallopCount;
  for (let i = 0; i < scallopCount; i++) {
    if (i === 3 && changed.has('awning-scallop')) continue;
    ctx.beginPath();
    ctx.arc(awningX + scallopW * (i + 0.5), 222, scallopW / 2, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? '#ff6b5e' : '#fff6e3';
    ctx.fill();
    inkStroke(ctx, 3);
    ctx.stroke();
  }
  // hanging sign: pretzel on one twin, croissant on the other
  drawThickLine(ctx, 262, 238, 262, 254, INK, 3);
  drawThickLine(ctx, 346, 238, 346, 254, INK, 3);
  drawRoundedBox(ctx, 242, 252, 124, 84, 16, '#7a4a2b', 4);
  drawRoundedBox(ctx, 250, 260, 108, 68, 12, '#fff6e3', 3);
  if (changed.has('bakery-sign')) {
    // croissant: fat middle, tapered curled ends, scored bands
    drawEllipse(ctx, 304, 294, 34, 22, '#e0a458', 4);
    drawEllipse(ctx, 268, 302, 17, 12, '#d18f3e', 3.5, 0.6);
    drawEllipse(ctx, 340, 302, 17, 12, '#d18f3e', 3.5, -0.6);
    ctx.beginPath(); ctx.arc(290, 294, 18, -1.1, 1.1); ctx.strokeStyle = '#b07a45'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(318, 294, 18, Math.PI - 1.1, Math.PI + 1.1); ctx.stroke();
  } else {
    // pretzel: looped ring with crossed arms and salt
    ctx.beginPath();
    ctx.arc(304, 290, 27, 0, Math.PI * 2);
    ctx.strokeStyle = '#c47b3a';
    ctx.lineWidth = 15;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(304, 290, 27, 0, Math.PI * 2);
    inkStroke(ctx, 2.5);
    ctx.stroke();
    drawThickLine(ctx, 284, 308, 324, 278, '#c47b3a', 13);
    drawThickLine(ctx, 324, 308, 284, 278, '#c47b3a', 13);
    for (const [sx, sy] of [[288, 272], [318, 270], [304, 318], [280, 294], [328, 294]]) {
      drawCircle(ctx, sx, sy, 3, '#fff6e3', 0);
    }
  }
  // counter
  drawRoundedBox(ctx, 192, 424, 224, 52, 8, '#8a5a33', 4);
  drawThickLine(ctx, 202, 450, 406, 450, 'rgba(38,34,74,0.4)', 3);
}

function drawCounterGoods(ctx, changed) {
  // the big loaf with its slashes
  drawEllipse(ctx, 252, 404, 52, 30, '#e0a458', 4);
  drawEllipse(ctx, 252, 392, 44, 20, '#eebd7d', 0);
  const slashes = changed.has('loaf-slashes') ? 2 : 3;
  const slashXs = slashes === 3 ? [224, 252, 280] : [236, 268];
  for (const sx of slashXs) drawThickLine(ctx, sx - 9, 398, sx + 9, 382, '#fff1d6', 7);
  // croissants on a tray
  drawEllipse(ctx, 326, 420, 34, 9, '#9be7c4', 3);
  drawEllipse(ctx, 312, 408, 17, 11, '#d18f3e', 3, 0.3);
  drawEllipse(ctx, 340, 408, 17, 11, '#e0a458', 3, -0.3);
  // jam jars; the big one's label changes fruit
  const jars = [
    { x: 372, y: 404, r: 24, color: '#e63950', big: true },
  ];
  for (const jar of jars) {
    drawRoundedBox(ctx, jar.x - jar.r, jar.y - jar.r, jar.r * 2, jar.r * 2 + 8, 9, jar.color, 3.5);
    drawRoundedBox(ctx, jar.x - jar.r + 4, jar.y - jar.r - 10, jar.r * 2 - 8, 12, 5, '#ffd166', 3);
    if (jar.big) {
      drawCircle(ctx, jar.x, jar.y + 2, 15, '#fff6e3', 3);
      if (changed.has('jam-label')) {
        drawCircle(ctx, jar.x, jar.y + 2, 10, '#ff9f1c', 2.5);
        drawLeafShape(ctx, jar.x, jar.y - 8, 13, 5, -0.9, '#2f9e5f');
      } else {
        drawPolygon(ctx, [[jar.x - 9, jar.y - 4], [jar.x + 9, jar.y - 4], [jar.x, jar.y + 13]], '#e63950', 2.5);
        drawLeafShape(ctx, jar.x - 6, jar.y - 6, 13, 5, -0.4, '#2f9e5f');
        drawCircle(ctx, jar.x - 3, jar.y + 2, 1.8, '#fff6e3', 0);
        drawCircle(ctx, jar.x + 4, jar.y + 5, 1.8, '#fff6e3', 0);
      }
    }
  }
  // a pretzel hanging from the shelf edge, same on both twins
  ctx.beginPath();
  ctx.arc(216, 372, 15, 0, Math.PI * 2);
  ctx.strokeStyle = '#c47b3a';
  ctx.lineWidth = 9;
  ctx.stroke();
  drawThickLine(ctx, 206, 382, 226, 362, '#c47b3a', 7);
  drawThickLine(ctx, 226, 382, 206, 362, '#c47b3a', 7);
}

function drawSailboat(ctx, changed, clock) {
  const bob = Math.sin(clock * 1.3 + 1) * 3;
  ctx.save();
  ctx.translate(0, bob);
  drawThickLine(ctx, 452, 186, 452, 432, '#7a4a2b', 7);
  // flag at the masthead: triangle or square
  if (changed.has('boat-flag')) {
    drawPolygon(ctx, [[452, 166], [492, 166], [492, 198], [452, 198]], '#e63950', 3.5);
  } else {
    drawPolygon(ctx, [[452, 166], [498, 182], [452, 198]], '#e63950', 3.5);
  }
  // jib sail
  drawPolygon(ctx, [[444, 220], [444, 416], [386, 416]], '#fff6e3', 4);
  // mainsail with coral stripes; the middle stripe may vanish
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(460, 206);
  ctx.lineTo(460, 416);
  ctx.lineTo(582, 416);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#fff6e3';
  ctx.fillRect(458, 204, 128, 214);
  ctx.fillStyle = '#ff6b5e';
  ctx.fillRect(458, 238, 128, 30);
  if (!changed.has('sail-stripe')) ctx.fillRect(458, 298, 128, 30);
  ctx.fillRect(458, 358, 128, 30);
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(460, 206);
  ctx.lineTo(460, 416);
  ctx.lineTo(582, 416);
  ctx.closePath();
  inkStroke(ctx, 4);
  ctx.stroke();
  drawThickLine(ctx, 452, 190, 582, 416, 'rgba(38,34,74,0.5)', 2.5);
  // hull with portholes and a name stripe
  drawPolygon(ctx, [[410, 416], [594, 416], [564, 462], [438, 462]], '#2a7f9e', 4);
  drawThickLine(ctx, 418, 434, 586, 434, '#ffd166', 6);
  for (const px of [470, 508, 546]) drawCircle(ctx, px, 448, 8, '#fff6e3', 3);
  ctx.restore();
}

function drawBicycle(ctx, changed) {
  const wheel = (cx) => {
    drawCircle(ctx, cx, 532, 34, 'rgba(255,255,255,0.25)', 5);
    drawCircle(ctx, cx, 532, 5, INK, 0);
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI;
      drawThickLine(ctx, cx - Math.cos(angle) * 30, 532 - Math.sin(angle) * 30, cx + Math.cos(angle) * 30, 532 + Math.sin(angle) * 30, 'rgba(38,34,74,0.45)', 2.5);
    }
  };
  wheel(96);
  wheel(216);
  // coral frame
  drawThickLine(ctx, 96, 532, 152, 532, '#e63950', 7);
  drawThickLine(ctx, 152, 532, 118, 472, '#e63950', 7);
  drawThickLine(ctx, 118, 472, 196, 478, '#e63950', 7);
  drawThickLine(ctx, 196, 478, 152, 532, '#e63950', 7);
  drawThickLine(ctx, 196, 478, 216, 532, '#e63950', 7);
  drawThickLine(ctx, 118, 472, 96, 532, '#e63950', 7);
  drawEllipse(ctx, 200, 470, 20, 8, '#7a4a2b', 3.5);
  ctx.beginPath();
  ctx.arc(112, 462, 14, Math.PI * 0.9, Math.PI * 2.1);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.stroke();
  // basket of flowers on the handlebars
  const flowerColor = changed.has('basket-flowers') ? '#9b5de5' : '#e63950';
  drawLeafShape(ctx, 62, 458, 34, 12, -2.7, '#2f9e5f');
  drawLeafShape(ctx, 104, 456, 34, 12, -0.4, '#3cb56b');
  drawRoundFlower(ctx, 66, 444, 11, flowerColor, '#ffd166', 6);
  drawRoundFlower(ctx, 88, 434, 12, flowerColor, '#fff6e3', 6);
  drawRoundFlower(ctx, 106, 446, 10, flowerColor, '#ffd166', 6);
  drawPolygon(ctx, [[56, 458], [112, 458], [102, 496], [66, 496]], '#b07a45', 4);
  drawThickLine(ctx, 60, 472, 108, 472, 'rgba(38,34,74,0.45)', 3);
  drawThickLine(ctx, 63, 485, 105, 485, 'rgba(38,34,74,0.45)', 3);
}

function drawFishBucket(ctx, changed) {
  // fish tails flipping out of the bucket; one may hide
  const tails = changed.has('bucket-fish') ? 1 : 2;
  const tailSpots = [[494, 452, -0.5], [530, 448, 0.55]];
  for (let i = 0; i < tails; i++) {
    const [tx, ty, tilt] = tailSpots[i];
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(tilt);
    drawPolygon(ctx, [[0, 22], [-19, -18], [0, -5], [19, -18]], '#4aa3c7', 3.5);
    drawThickLine(ctx, 0, 20, 0, -2, 'rgba(38,34,74,0.4)', 3);
    ctx.restore();
  }
  drawPolygon(ctx, [[472, 470], [552, 470], [542, 540], [482, 540]], '#2a7f9e', 4);
  drawEllipse(ctx, 512, 470, 40, 10, '#bfe8f7', 3.5);
  drawThickLine(ctx, 476, 500, 548, 500, 'rgba(255,246,227,0.7)', 5);
  ctx.beginPath();
  ctx.arc(512, 468, 38, Math.PI * 1.08, Math.PI * 1.92);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.stroke();
  // a crab admiring the bucket
  drawEllipse(ctx, 570, 548, 20, 13, '#ff6b5e', 3.5);
  drawCircle(ctx, 562, 534, 4, INK, 0);
  drawCircle(ctx, 578, 534, 4, INK, 0);
  drawCircle(ctx, 544, 538, 10, '#ff8a5e', 3);
  drawCircle(ctx, 596, 538, 10, '#ff8a5e', 3);
}

export function drawHarborBakeryScene(ctx, changed, clock) {
  // pastel morning sky in flat bands
  ctx.fillStyle = '#a8dcf2';
  ctx.fillRect(0, 0, 608, 150);
  ctx.fillStyle = '#cdeefb';
  ctx.fillRect(0, 150, 608, 130);
  ctx.fillStyle = '#ffe3c2';
  ctx.fillRect(0, 280, 608, 60);
  drawCloudPuff(ctx, 318, 42, 0.72, '#ffffff');
  drawMorningSun(ctx, changed, clock);
  if (!changed.has('missing-gull')) drawSeagull(ctx, 408, 84, 0.95, clock * 5);
  drawSeagull(ctx, 282, 66, 0.62, clock * 5 + 2);
  drawSeagull(ctx, 512, 140, 0.55, clock * 5 + 4);

  // sea behind the quay, with a distant sailboat
  ctx.fillStyle = '#3aa6c2';
  ctx.fillRect(0, 372, 608, 106);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (let i = 0; i < 10; i++) {
    const wx = 20 + i * 62 + Math.sin(clock * 1.6 + i * 2.2) * 5;
    ctx.fillRect(wx, 392 + (i % 3) * 26, 34, 4);
  }
  // mooring posts rising from the harbour water
  for (const postX of [186, 584]) {
    drawRoundedBox(ctx, postX, 404, 14, 58, 6, '#7a4a2b', 3.5);
    drawThickLine(ctx, postX - 4, 420, postX + 18, 420, '#ffd166', 5);
  }

  drawChimneyHouse(ctx, changed, clock);
  drawLighthouse(ctx, changed, clock);
  drawSailboat(ctx, changed, clock);
  drawBakeryStall(ctx, changed);
  drawCounterGoods(ctx, changed);

  // bunting from the lighthouse to the stall roof
  drawSaggingString(ctx, 128, 120, 212, 168, 30);
  const flagColors = ['#ff6b5e', '#ffd166', '#2ec4b6'];
  for (const [index, t] of [0.25, 0.52, 0.79].entries()) {
    const anchor = pointOnSaggingString(128, 120, 212, 168, 30, t);
    drawBuntingFlag(ctx, anchor.x, anchor.y + 2, 24, 26, flagColors[index]);
  }

  // stone quay
  ctx.fillStyle = '#e8dcc4';
  ctx.fillRect(0, 478, 608, 122);
  ctx.fillStyle = 'rgba(169,124,80,0.35)';
  for (let i = 0; i < 6; i++) ctx.fillRect(i * 104 + 8, 478, 5, 122);
  drawThickLine(ctx, 0, 478, 608, 478, INK, 4);
  drawThickLine(ctx, 0, 540, 608, 540, 'rgba(169,124,80,0.5)', 4);

  drawBicycle(ctx, changed);
  drawFishBucket(ctx, changed);

  // crates, barrel and flower pots along the quay
  drawWoodenCrate(ctx, 262, 512, 64, 48);
  drawEllipse(ctx, 282, 506, 17, 12, '#e0a458', 3);
  drawEllipse(ctx, 308, 504, 17, 12, '#eebd7d', 3);
  drawRoundedBox(ctx, 352, 500, 44, 60, 12, '#a97c50', 4);
  drawThickLine(ctx, 352, 518, 396, 518, INK, 4);
  drawThickLine(ctx, 352, 542, 396, 542, INK, 4);
  drawPolygon(ctx, [[424, 528], [456, 528], [450, 562], [430, 562]], '#c96f4a', 3.5);
  drawRoundFlower(ctx, 440, 516, 11, '#ff6b9d', '#ffd166', 6);
  drawLeafShape(ctx, 428, 528, 28, 10, -2.6, '#2f9e5f');
  drawLeafShape(ctx, 452, 528, 28, 10, -0.5, '#3cb56b');
}
