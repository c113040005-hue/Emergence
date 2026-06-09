const canvas = document.getElementById("foldCanvas");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let ratio = 1;

function resize() {
  ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function draw(t) {
  const time = t * 0.001;
  ctx.clearRect(0, 0, width, height);

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#050709");
  bg.addColorStop(0.52, "#111719");
  bg.addColorStop(1, "#1a120f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const horizon = height * 0.47;
  for (let layer = 0; layer < 4; layer += 1) {
    ctx.save();
    ctx.translate(width * (0.54 + layer * 0.018), horizon + layer * 22);
    ctx.rotate(-0.32 + layer * 0.11 + Math.sin(time * 0.35 + layer) * 0.025);
    ctx.strokeStyle = layer % 2 ? "rgba(245, 184, 93, 0.22)" : "rgba(119, 217, 222, 0.26)";
    ctx.lineWidth = 1;

    for (let y = -height; y < height; y += 34) {
      ctx.beginPath();
      for (let x = -width; x < width; x += 24) {
        const warp = Math.sin(x * 0.012 + time + layer) * 18 + Math.sin((x + y) * 0.006 - time) * 26;
        const px = x + Math.sin(y * 0.01 + time) * 20;
        const py = y + warp;
        if (x === -width) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    for (let x = -width; x < width; x += 42) {
      ctx.beginPath();
      for (let y = -height; y < height; y += 28) {
        const warp = Math.cos(y * 0.013 - time * 0.9 + layer) * 20 + Math.sin((x - y) * 0.007 + time) * 18;
        const px = x + warp;
        const py = y + Math.cos(x * 0.008 + time) * 18;
        if (y === -height) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  const cx = width * 0.69;
  const cy = height * 0.43;
  const pulse = 1 + Math.sin(time * 1.5) * 0.04;

  for (let i = 0; i < 5; i += 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(time * 0.12 + i * 0.65);
    ctx.scale(pulse + i * 0.16, 0.42 + i * 0.08);
    ctx.strokeStyle = i % 2 ? "rgba(245, 184, 93, 0.24)" : "rgba(119, 217, 222, 0.32)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 120 + i * 46, 120 + i * 46, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(width, height) * 0.42);
  glow.addColorStop(0, "rgba(232, 249, 250, 0.24)");
  glow.addColorStop(0.22, "rgba(119, 217, 222, 0.16)");
  glow.addColorStop(0.5, "rgba(245, 184, 93, 0.06)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(247, 243, 232, 0.72)";
  for (let i = 0; i < 90; i += 1) {
    const seed = i * 991;
    const x = (Math.sin(seed) * 0.5 + 0.5) * width;
    const y = (Math.cos(seed * 1.7) * 0.5 + 0.5) * height;
    const alpha = 0.15 + Math.sin(time + i) * 0.08;
    ctx.globalAlpha = Math.max(0.04, alpha);
    ctx.fillRect(x, y, 1.2, 1.2);
  }
  ctx.globalAlpha = 1;

  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize, { passive: true });
resize();
requestAnimationFrame(draw);
