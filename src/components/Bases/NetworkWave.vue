<script setup>
import { onMounted, onUnmounted, ref } from "vue";

const canvas = ref(null);
let observer;

// Anchor the wave to the section edge, leaving room for the mesh to continue below it.
function draw() {
  const el = canvas.value;
  const w = el.clientWidth;
  const h = el.parentElement.clientHeight;
  const scale = Math.min(1.5, devicePixelRatio);
  el.width = w * scale;
  el.height = el.clientHeight * scale;
  const ctx = el.getContext("2d");
  ctx.scale(scale, scale);
  const depth = Math.min(h * .39, w * .2, 330);
  const gradient = ctx.createLinearGradient(0, 0, w, 0);
  gradient.addColorStop(0, "#12d9a1");
  gradient.addColorStop(.35, "#129aaf");
  gradient.addColorStop(.56, "#24bef7");
  gradient.addColorStop(.85, "#00f5cb");
  gradient.addColorStop(1, "#33f59d");
  ctx.fillStyle = ctx.strokeStyle = gradient;
  const hill = (x, center, width) => Math.exp(-(((x - center) / width) ** 2));
  const height = (x, z) =>
    .14 + .085 * Math.sin(16 * x + z * 5) +
    .33 * hill(x, -.02 + z * .08, .13) +
    .36 * hill(x, .61 + z * .11, .14) +
    .87 * hill(x, 1.04 - z * .23, .13 + .11 * z) -
    z * (.65 + .25 * Math.cos(x * 12 + 1.1));
  let seed = 88;
  function random() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  const columns = Math.ceil(w / 11);
  const rows = w < 640 ? 20 : 36;
  let previous;
  for (let i = 0; i <= rows; i++) {
    const z = i / rows;
    const row = [];
    for (let j = -4; j < columns + 4; j++) {
      const u = j / columns;
      const x = u + (u - .55) * z * .15 + Math.sin(u * 10 + z * 4) * z * .05;
      const y = h - depth * height(x, z);
      row.push([x * w, y]);
    }
    ctx.lineWidth = .7;
    ctx.beginPath();
    for (const [x, y] of row) ctx.lineTo(x, y);
    ctx.globalAlpha = .12 + .30 * (1 - z) ** 3;
    ctx.stroke();
    if (previous) {
      ctx.beginPath();
      row.forEach(([x, y], j) => {
        ctx.moveTo(x,y);
        ctx.lineTo(...previous[j]);
      });
      ctx.globalAlpha = .16;
      ctx.stroke();
    }
    for (const [x, y] of row) {
      const bright = random() < .025;
      ctx.globalAlpha = bright ? .98 : random() * .55 + .12;
      ctx.beginPath();
      ctx.arc(x,y,bright ? 1.65 : .8,0,7);
      ctx.fill();
      if (bright) {
        ctx.globalAlpha = .12;
        ctx.beginPath();
        ctx.arc(x,y,4,0,7);
        ctx.fill();
      }
    }
    previous = row;
  }
  for (let i = 0; i < w / 4; i++) {
    const x = random();
    const y = h - depth * height(x,0) - random() ** 3 * h;
    const radius = random() ** 4 * 1.4 + .4;
    ctx.globalAlpha = random() * .65 + .2;
    ctx.beginPath();
    ctx.arc(x * w, y, radius, 0, 7);
    ctx.fill();
  }
}

onMounted(() => {
  observer = new ResizeObserver(draw);
  observer.observe(canvas.value);
});
onUnmounted(() => observer.disconnect());
</script>

<template>
  <canvas ref="canvas" aria-hidden="true"></canvas>
</template>

<style scoped>
canvas {
  --edge: calc(100% - var(--wave-tail, 0px));
  position: absolute;
  inset: 0 0 auto;
  width: 100%;
  height: calc(100% + var(--wave-tail, 0px));
  z-index: -1;
  mask-image: linear-gradient(to bottom, #0003, #0004 calc(var(--edge) * .3),
    black calc(var(--edge) * .8), #000a var(--edge), transparent);
  opacity: .86;
  pointer-events: none;
}
:root[data-bs-theme="light"] canvas { opacity: .5; }
</style>
