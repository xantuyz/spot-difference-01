// Shared storybook drawing kit: thick outlines, big flat shapes, seeded decor.
// Every scene is painted from these pieces so both twin panels share one style.

export const PANEL_WIDTH = 608;
export const PANEL_HEIGHT = 600;
export const INK = '#26224a';

export function makeSeededRandom(seed) {
  let state = seed >>> 0;
  return function nextSeededValue() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function seededPoints(seed, count, x0, y0, x1, y1) {
  const random = makeSeededRandom(seed);
  const points = [];
  for (let i = 0; i < count; i++) {
    points.push({ x: x0 + random() * (x1 - x0), y: y0 + random() * (y1 - y0), r: 0.6 + random() * 0.9 });
  }
  return points;
}

export function inkStroke(ctx, width = 4) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
}

export function fillAndOutline(ctx, color, width = 4) {
  ctx.fillStyle = color;
  ctx.fill();
  if (width > 0) {
    inkStroke(ctx, width);
    ctx.stroke();
  }
}

export function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.arcTo(x + w, y, x + w, y + radius, radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius);
  ctx.lineTo(x + radius, y + h);
  ctx.arcTo(x, y + h, x, y + h - radius, radius);
  ctx.lineTo(x, y + radius);
  ctx.arcTo(x, y, x + radius, y, radius);
  ctx.closePath();
}

export function drawRoundedBox(ctx, x, y, w, h, r, color, outlineWidth = 4) {
  roundedRectPath(ctx, x, y, w, h, r);
  fillAndOutline(ctx, color, outlineWidth);
}

export function drawCircle(ctx, x, y, r, color, outlineWidth = 4) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  fillAndOutline(ctx, color, outlineWidth);
}

export function drawEllipse(ctx, x, y, rx, ry, color, outlineWidth = 4, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  fillAndOutline(ctx, color, outlineWidth);
}

export function drawPolygon(ctx, points, color, outlineWidth = 4) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  fillAndOutline(ctx, color, outlineWidth);
}

export function drawThickLine(ctx, x0, y0, x1, y1, color, width = 5) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function drawSaggingString(ctx, x0, y0, x1, y1, sag) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
}

export function pointOnSaggingString(x0, y0, x1, y1, sag, t) {
  const cx = (x0 + x1) / 2;
  const cy = Math.max(y0, y1) + sag;
  const u = 1 - t;
  return {
    x: u * u * x0 + 2 * u * t * cx + t * t * x1,
    y: u * u * y0 + 2 * u * t * cy + t * t * y1,
  };
}

export function drawPaperLantern(ctx, x, y, radius, color, sway = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway);
  drawThickLine(ctx, 0, -radius - 16, 0, -radius + 2, INK, 3);
  drawEllipse(ctx, 0, 0, radius * 0.82, radius, color, 4);
  ctx.beginPath();
  ctx.ellipse(0, 0, radius * 0.45, radius * 0.96, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(38,34,74,0.35)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  drawRoundedBox(ctx, -radius * 0.34, -radius - 6, radius * 0.68, 10, 4, '#ffd166', 3);
  drawRoundedBox(ctx, -radius * 0.34, radius - 4, radius * 0.68, 10, 4, '#ffd166', 3);
  drawThickLine(ctx, 0, radius + 6, 0, radius + 20, '#ffd166', 4);
  ctx.restore();
}

export function drawBuntingFlag(ctx, x, y, width, height, color) {
  drawPolygon(ctx, [[x - width / 2, y], [x + width / 2, y], [x, y + height]], color, 3);
}

export function drawStripedAwning(ctx, x, y, w, h, colors, stripeCount, scallops = true) {
  const stripeWidth = w / stripeCount;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x + 14, y);
  ctx.lineTo(x + w - 14, y);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < stripeCount; i++) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(x + i * stripeWidth - 2, y - 2, stripeWidth + 3, h + 6);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x + 14, y);
  ctx.lineTo(x + w - 14, y);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  inkStroke(ctx, 4);
  ctx.stroke();
  if (scallops) {
    const scallopCount = Math.max(4, Math.round(w / 34));
    const scallopWidth = w / scallopCount;
    for (let i = 0; i < scallopCount; i++) {
      ctx.beginPath();
      ctx.arc(x + scallopWidth * (i + 0.5), y + h, scallopWidth / 2, 0, Math.PI);
      fillAndOutline(ctx, colors[i % colors.length], 3);
    }
  }
}

export function drawStarShape(ctx, x, y, outer, inner, color, points = 5, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = rotation + (i * Math.PI) / points;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  fillAndOutline(ctx, color, 3);
}

export function drawSparkleStar(ctx, x, y, size, color) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x, y, x + size, y);
  ctx.quadraticCurveTo(x, y, x, y + size);
  ctx.quadraticCurveTo(x, y, x - size, y);
  ctx.quadraticCurveTo(x, y, x, y - size);
  ctx.fillStyle = color;
  ctx.fill();
}

export function drawLeafShape(ctx, x, y, length, width, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.5, -width, length, 0);
  ctx.quadraticCurveTo(length * 0.5, width, 0, 0);
  fillAndOutline(ctx, color, 3.5);
  drawThickLine(ctx, 4, 0, length - 6, 0, 'rgba(38,34,74,0.4)', 2.5);
  ctx.restore();
}

export function drawRoundFlower(ctx, x, y, petalRadius, petalColor, centerColor, petals = 6) {
  for (let i = 0; i < petals; i++) {
    const angle = (i / petals) * Math.PI * 2;
    drawCircle(ctx, x + Math.cos(angle) * petalRadius, y + Math.sin(angle) * petalRadius, petalRadius * 0.72, petalColor, 3.5);
  }
  drawCircle(ctx, x, y, petalRadius * 0.62, centerColor, 3.5);
}

export function drawSittingCat(ctx, x, y, scale, furColor, withRibbon) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // tail curling around the crate
  ctx.beginPath();
  ctx.moveTo(26, 34);
  ctx.quadraticCurveTo(58, 40, 54, 12);
  ctx.strokeStyle = furColor;
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(26, 34);
  ctx.quadraticCurveTo(58, 40, 54, 12);
  ctx.strokeStyle = 'rgba(38,34,74,0.25)';
  ctx.lineWidth = 13;
  ctx.setLineDash([2, 14]);
  ctx.stroke();
  ctx.setLineDash([]);
  // body and head
  drawEllipse(ctx, 0, 16, 30, 32, furColor, 4);
  drawPolygon(ctx, [[-24, -34], [-28, -58], [-6, -44]], furColor, 4);
  drawPolygon(ctx, [[24, -34], [28, -58], [6, -44]], furColor, 4);
  drawPolygon(ctx, [[-21, -40], [-23, -52], [-11, -43]], '#ffb3ab', 2);
  drawPolygon(ctx, [[21, -40], [23, -52], [11, -43]], '#ffb3ab', 2);
  drawCircle(ctx, 0, -26, 27, furColor, 4);
  // back patch
  drawEllipse(ctx, -14, 6, 13, 18, 'rgba(38,34,74,0.18)', 0, 0.4);
  // sleepy closed eyes, nose, whiskers
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-11, -28, 6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  ctx.beginPath(); ctx.arc(11, -28, 6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  drawPolygon(ctx, [[-4, -18], [4, -18], [0, -13]], '#ff6b5e', 2);
  drawThickLine(ctx, -16, -16, -34, -19, INK, 2.5);
  drawThickLine(ctx, -16, -12, -33, -9, INK, 2.5);
  drawThickLine(ctx, 16, -16, 34, -19, INK, 2.5);
  drawThickLine(ctx, 16, -12, 33, -9, INK, 2.5);
  // front paws
  drawEllipse(ctx, -13, 44, 11, 7, furColor, 3.5);
  drawEllipse(ctx, 13, 44, 11, 7, furColor, 3.5);
  if (withRibbon) {
    drawPolygon(ctx, [[-4, -2], [-26, -14], [-24, 8]], '#e63950', 3.5);
    drawPolygon(ctx, [[4, -2], [26, -14], [24, 8]], '#e63950', 3.5);
    drawCircle(ctx, 0, -2, 7, '#ff6b5e', 3.5);
  }
  ctx.restore();
}

export function drawSeagull(ctx, x, y, scale, flap) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const lift = Math.sin(flap) * 7;
  drawEllipse(ctx, 0, 0, 30, 15, '#ffffff', 4);
  ctx.beginPath();
  ctx.moveTo(-6, -6);
  ctx.quadraticCurveTo(-34, -26 - lift, -56, -12 - lift);
  ctx.quadraticCurveTo(-30, -2, -4, 2);
  ctx.closePath();
  fillAndOutline(ctx, '#e8f2fb', 3.5);
  ctx.beginPath();
  ctx.moveTo(6, -6);
  ctx.quadraticCurveTo(32, -28 - lift, 54, -16 - lift);
  ctx.quadraticCurveTo(28, -2, 6, 2);
  ctx.closePath();
  fillAndOutline(ctx, '#ffffff', 3.5);
  drawCircle(ctx, 30, -8, 12, '#ffffff', 4);
  drawPolygon(ctx, [[40, -10], [58, -5], [40, -1]], '#ffb03a', 3);
  drawCircle(ctx, 33, -11, 2.6, INK, 0);
  drawPolygon(ctx, [[-28, -2], [-48, -8], [-46, 6], [-28, 6]], '#cfe3f5', 3.5);
  ctx.restore();
}

export function drawCloudPuff(ctx, x, y, scale, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.arc(-34, 8, 24, Math.PI * 0.5, Math.PI * 1.5);
  ctx.arc(-12, -8, 30, Math.PI * 0.95, Math.PI * 1.95);
  ctx.arc(20, -6, 26, Math.PI * 1.1, Math.PI * 2.05);
  ctx.arc(38, 8, 20, Math.PI * 1.5, Math.PI * 0.5);
  ctx.closePath();
  fillAndOutline(ctx, color, 3.5);
  ctx.restore();
}

export function drawWoodenCrate(ctx, x, y, w, h, color = '#b07a45') {
  drawRoundedBox(ctx, x, y, w, h, 6, color, 4);
  drawThickLine(ctx, x + 4, y + h / 3, x + w - 4, y + h / 3, 'rgba(38,34,74,0.45)', 3);
  drawThickLine(ctx, x + 4, y + (2 * h) / 3, x + w - 4, y + (2 * h) / 3, 'rgba(38,34,74,0.45)', 3);
  drawThickLine(ctx, x + 6, y + 6, x + w - 6, y + h - 6, 'rgba(38,34,74,0.3)', 3);
}

export function drawTerracottaPot(ctx, x, y, w, h, withStripe) {
  drawPolygon(ctx, [[x - w / 2 + 6, y], [x + w / 2 - 6, y], [x + w / 2 - 16, y + h], [x - w / 2 + 16, y + h]], '#c96f4a', 4);
  drawRoundedBox(ctx, x - w / 2, y - 16, w, 22, 7, '#d97f55', 4);
  if (withStripe) {
    ctx.beginPath();
    ctx.moveTo(x - w / 2 + 12, y + h * 0.45);
    ctx.lineTo(x + w / 2 - 12, y + h * 0.45);
    ctx.lineTo(x + w / 2 - 15, y + h * 0.45 + 14);
    ctx.lineTo(x - w / 2 + 15, y + h * 0.45 + 14);
    ctx.closePath();
    fillAndOutline(ctx, '#ffd166', 3);
  }
}
