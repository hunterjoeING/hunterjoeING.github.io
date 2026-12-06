import * as T from 'three';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';

export function signMaterial(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'));
  const texture = canvasToSafeDataTexture(T, canvas, {
    colorSpace: T.SRGBColorSpace,
    anisotropy: 4
  });
  return new T.MeshStandardMaterial({ map: texture, alphaTest: .32, roughness: .72, polygonOffset: true, polygonOffsetFactor: -1 });
}
export function tenderLettering() {
  return signMaterial(1024, 128, ctx => {
    ctx.font = '600 82px "Arial Narrow", sans-serif';
    ctx.fillStyle = '#ded9cc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('U N I O N   P A C I F I C', 512, 65, 980);
  });
}
export function shield() {
  return signMaterial(192, 224, c => {
    c.beginPath(); c.moveTo(12, 46); c.lineTo(45, 12); c.quadraticCurveTo(96, 34, 147, 12);
    c.lineTo(180, 46); c.quadraticCurveTo(157, 84, 175, 145);
    c.quadraticCurveTo(194, 192, 96, 212); c.quadraticCurveTo(-2, 192, 17, 145);
    c.quadraticCurveTo(35, 84, 12, 46); c.closePath();
    c.fillStyle = '#15171a'; c.fill(); c.strokeStyle = '#eee9dd'; c.lineWidth = 7; c.stroke();
    c.fillStyle = '#eee9dd'; c.textAlign = 'center'; c.font = 'bold 33px sans-serif';
    c.fillText('UNION', 96, 72); c.fillText('PACIFIC', 96, 106);
    c.font = 'bold 60px sans-serif'; c.fillText('4014', 96, 173);
  });
}
