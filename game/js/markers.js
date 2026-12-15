// Everything drawn over the twins: found rings, hint pulse, wrong-click
// ripple, sparkles, the magnifying lens and the keyboard reticle.

import { INK, drawCircle, drawStarShape, inkStroke } from './scene-kit.js';

export const HIT_RADIUS = 46;
export const MARKER_RADIUS = 32;

export function findDifferenceAtPoint(differences, foundIds, x, y) {
  let nearest = null;
  let nearestDistance = HIT_RADIUS;
  for (const difference of differences) {
    if (foundIds.has(difference.id)) continue;
    const distance = Math.hypot(difference.x - x, difference.y - y);
    if (distance <= nearestDistance) {
      nearest = difference;
      nearestDistance = distance;
    }
  }
  return nearest;
}

export function findFoundMarkerAtPoint(differences, foundIds, x, y) {
  for (const difference of differences) {
    if (!foundIds.has(difference.id)) continue;
    if (Math.hypot(difference.x - x, difference.y - y) <= MARKER_RADIUS + 8) return difference;
  }
  return null;
}

export function drawFoundMarker(ctx, x, y, popScale = 1) {
  const radius = MARKER_RADIUS * popScale;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#ff5347';
  ctx.lineWidth = 5.5;
  ctx.stroke();
  // gold check badge riding the top-right of the ring
  const badgeX = x + radius * 0.72;
  const badgeY = y - radius * 0.72;
  drawCircle(ctx, badgeX, badgeY, 13, '#ffd166', 3.5);
  ctx.beginPath();
  ctx.moveTo(badgeX - 6, badgeY);
  ctx.lineTo(badgeX - 1.5, badgeY + 5);
  ctx.lineTo(badgeX + 7, badgeY - 6);
  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

export function pulseHintRing(ctx, x, y, clock) {
  const pulse = 1 + Math.sin(clock * 4.2) * 0.13;
  const radius = 46 * pulse;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius + 7, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(38,34,74,0.75)';
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 6;
  ctx.setLineDash([16, 11]);
  ctx.lineDashOffset = -clock * 46;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

export function drawShowMeRing(ctx, x, y) {
  ctx.beginPath();
  ctx.arc(x, y, MARKER_RADIUS + 4, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, MARKER_RADIUS + 4, 0, Math.PI * 2);
  ctx.strokeStyle = '#8d99b8';
  ctx.lineWidth = 5;
  ctx.setLineDash([9, 7]);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function drawWrongRipple(ctx, x, y, ageSeconds, showPenalty = true) {
  const progress = Math.min(1, ageSeconds / 0.9);
  const alpha = 1 - progress;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(x, y, 14 + progress * 30, 0, Math.PI * 2);
  ctx.strokeStyle = '#ff5347';
  ctx.lineWidth = 5;
  ctx.stroke();
  const arm = 13;
  ctx.beginPath();
  ctx.moveTo(x - arm, y - arm);
  ctx.lineTo(x + arm, y + arm);
  ctx.moveTo(x + arm, y - arm);
  ctx.lineTo(x - arm, y + arm);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - arm, y - arm);
  ctx.lineTo(x + arm, y + arm);
  ctx.moveTo(x + arm, y - arm);
  ctx.lineTo(x - arm, y + arm);
  ctx.strokeStyle = '#ff5347';
  ctx.lineWidth = 5;
  ctx.stroke();
  if (!showPenalty) {
    ctx.restore();
    return;
  }
  // the penalty floater drifting up from the mistake
  ctx.font = '900 30px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 6;
  ctx.strokeStyle = INK;
  const floaterY = y - 34 - progress * 34;
  ctx.strokeText('-5s', x, floaterY);
  ctx.fillStyle = '#ffd166';
  ctx.fillText('-5s', x, floaterY);
  ctx.restore();
}

export function drawFoundSparkles(ctx, x, y, ageSeconds) {
  const progress = Math.min(1, ageSeconds / 0.7);
  ctx.save();
  ctx.globalAlpha = 1 - progress;
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + 0.4;
    const distance = 34 + progress * 30;
    drawStarShape(ctx, x + Math.cos(angle) * distance, y + Math.sin(angle) * distance,
      9 - progress * 4, 4, i % 2 ? '#ffd166' : '#ffffff', 4);
  }
  ctx.restore();
}

export function drawKeyboardReticle(ctx, x, y, clock) {
  const radius = 30 + Math.sin(clock * 5) * 2.5;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#12b5a5';
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = clock * 30;
  ctx.stroke();
  ctx.setLineDash([]);
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * (radius - 9), y + dy * (radius - 9));
    ctx.lineTo(x + dx * (radius + 11), y + dy * (radius + 11));
    ctx.strokeStyle = '#12b5a5';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  drawCircle(ctx, x, y, 4, '#12b5a5', 2);
  ctx.restore();
}

// The lens repaints the scene at double size inside a clipped circle, with
// the found markers scaled along so nothing looks out of place.
export function drawMagnifyingLens(ctx, lens, repaintPanel) {
  const radius = 92;
  ctx.save();
  ctx.beginPath();
  ctx.arc(lens.x, lens.y, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(lens.x, lens.y);
  ctx.scale(2, 2);
  ctx.translate(-lens.panelX, -lens.panelY);
  repaintPanel();
  ctx.restore();
  ctx.beginPath();
  ctx.arc(lens.x, lens.y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(lens.x, lens.y, radius, 0, Math.PI * 2);
  inkStroke(ctx, 5);
  ctx.stroke();
  // handle angled down-right like a real magnifier
  const handleAngle = Math.PI * 0.25;
  ctx.beginPath();
  ctx.moveTo(lens.x + Math.cos(handleAngle) * (radius - 4), lens.y + Math.sin(handleAngle) * (radius - 4));
  ctx.lineTo(lens.x + Math.cos(handleAngle) * (radius + 52), lens.y + Math.sin(handleAngle) * (radius + 52));
  ctx.strokeStyle = '#7a4a2b';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(lens.x + Math.cos(handleAngle) * (radius - 4), lens.y + Math.sin(handleAngle) * (radius - 4));
  ctx.lineTo(lens.x + Math.cos(handleAngle) * (radius + 52), lens.y + Math.sin(handleAngle) * (radius + 52));
  inkStroke(ctx, 3);
  ctx.stroke();
}
