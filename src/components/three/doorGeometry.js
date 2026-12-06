import * as THREE from 'three';

export const DOOR_W = 1.2;
export const DOOR_H = 2.8;
export const DOOR_DEPTH = 0.085;
export const ARCH_RADIUS = DOOR_W / 2;
export const STRAIGHT_H = DOOR_H - ARCH_RADIUS;

/**
 * Creates an arched door leaf geometry whose left edge sits cleanly at x = 0
 * so rotating the parent group around Y pivots directly on the left hinges.
 */
export function createArchedDoorGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(DOOR_W, 0);
  shape.lineTo(DOOR_W, STRAIGHT_H);
  shape.absarc(DOOR_W / 2, STRAIGHT_H, ARCH_RADIUS, 0, Math.PI, false);
  shape.lineTo(0, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: DOOR_DEPTH,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 3,
    curveSegments: 40,
  });

  // Center thickness around z = 0
  geo.translate(0, 0, -DOOR_DEPTH / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates an arched architectural wall surround centered around x = 0.
 */
export function createArchedFrameGeometry() {
  const innerW = DOOR_W + 0.03;
  const innerR = innerW / 2;
  const outerPad = 0.14;
  const outerW = innerW + outerPad * 2;
  const outerR = outerW / 2;

  const outerShape = new THREE.Shape();
  outerShape.moveTo(-outerW / 2, 0);
  outerShape.lineTo(outerW / 2, 0);
  outerShape.lineTo(outerW / 2, STRAIGHT_H);
  outerShape.absarc(0, STRAIGHT_H, outerR, 0, Math.PI, false);
  outerShape.lineTo(-outerW / 2, 0);

  const holePath = new THREE.Path();
  holePath.moveTo(-innerW / 2, 0);
  holePath.lineTo(-innerW / 2, STRAIGHT_H);
  holePath.absarc(0, STRAIGHT_H, innerR, Math.PI, 0, true);
  holePath.lineTo(innerW / 2, 0);
  holePath.lineTo(-innerW / 2, 0);
  outerShape.holes.push(holePath);

  const geo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 3,
    curveSegments: 40,
  });

  geo.translate(0, 0, -0.14);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a flat arched portal geometry centered around x = 0 with clean 0..1 UVs.
 */
export function createArchedPortalGeometry() {
  const w = DOOR_W + 0.02;
  const r = w / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0);
  shape.lineTo(w / 2, 0);
  shape.lineTo(w / 2, STRAIGHT_H);
  shape.absarc(0, STRAIGHT_H, r, 0, Math.PI, false);
  shape.lineTo(-w / 2, 0);

  const geo = new THREE.ShapeGeometry(shape, 40);

  // Normalize UVs to [0..1] across bounding box for smooth GLSL gradients
  geo.computeBoundingBox();
  const min = geo.boundingBox.min;
  const max = geo.boundingBox.max;
  const rangeX = max.x - min.x || 1;
  const rangeY = max.y - min.y || 1;
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) - min.x) / rangeX;
    uvs[i * 2 + 1] = (pos.getY(i) - min.y) / rangeY;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return geo;
}

/**
 * Generates a crisp brushed-gold plaque CanvasTexture (#E5BE46) with engraved dark text.
 */
export function createPlaqueTexture(title) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  // Brushed gold gradient (#E5BE46)
  const grad = ctx.createLinearGradient(0, 0, 512, 128);
  grad.addColorStop(0, '#F1CE5E');
  grad.addColorStop(0.5, '#E5BE46');
  grad.addColorStop(1, '#CFA530');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  // Subtle metallic hairline border
  ctx.strokeStyle = 'rgba(113, 63, 18, 0.45)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 496, 112);

  // Tiny corner rivets
  ctx.fillStyle = 'rgba(92, 51, 14, 0.55)';
  [
    [24, 24],
    [488, 24],
    [24, 104],
    [488, 104],
  ].forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Crisp centered category text (larger & high-contrast)
  ctx.fillStyle = '#111318';
  ctx.font = '800 38px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.toUpperCase(), 256, 66);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft radial alpha-falloff texture for floor light spill.
 */
export function createRadialFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
  grad.addColorStop(0, 'rgba(255, 243, 196, 1)');
  grad.addColorStop(0.35, 'rgba(255, 226, 138, 0.55)');
  grad.addColorStop(0.7, 'rgba(246, 211, 101, 0.16)');
  grad.addColorStop(1, 'rgba(246, 211, 101, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
