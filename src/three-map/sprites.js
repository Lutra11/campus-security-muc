import * as THREE from "three";

/**
 * 大屏标记 / 标签的 Canvas 贴图工具。
 */

/** 圆形指针图钉（可带单字） */
export function makePinSprite({
  text = "",
  color = "#00E4FF",
  ring = "#FFFFFF",
  size = 36,
} = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  ctx.beginPath();
  ctx.arc(64, 50, 34, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = ring;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(46, 72);
  ctx.lineTo(64, 120);
  ctx.lineTo(82, 72);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();

  if (text) {
    ctx.fillStyle = "#FFFFFF";
    ctx.font = 'bold 30px "Microsoft YaHei", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 64, 52);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(size, size, 1);
  return sprite;
}

/** 文本标签（带背景框） */
export function makeLabelSprite(
  text,
  { fontSize = 42, color = "#FFFFFF", bg = "rgba(4,62,109,0.78)", height = 12 } = {}
) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const font = `bold ${fontSize}px "Microsoft YaHei", sans-serif`;
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + 44;
  const h = fontSize + 26;
  canvas.width = w;
  canvas.height = h;

  ctx.font = font;
  ctx.fillStyle = bg;
  const r = 10;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(w - r, 0);
  ctx.quadraticCurveTo(w, 0, w, r);
  ctx.lineTo(w, h - r);
  ctx.quadraticCurveTo(w, h, w - r, h);
  ctx.lineTo(r, h);
  ctx.quadraticCurveTo(0, h, 0, h - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, w / 2, h / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set((height * w) / h, height, 1);
  return sprite;
}

/** 图片贴图精灵（广告牌） */
export function makeImageSprite(url, { width = 40, height = 40 } = {}) {
  const texture = new THREE.TextureLoader().load(url);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(width, height, 1);
  return sprite;
}
