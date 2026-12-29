<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import NetworkWave from "@/components/Bases/NetworkWave.vue";
import type { createWave } from "@/components/Bases/particleWave";

const props = withDefaults(defineProps<{
  speed?: number;
  pointerRadius?: number;
  maxPixelRatio?: number;
}>(), { speed: 1, pointerRadius: 150, maxPixelRatio: 1.5 });

const host = ref<HTMLDivElement>();
const canvas = ref<HTMLCanvasElement>();
const active = ref(false);
const ready = ref(false);
let wave: ReturnType<typeof createWave> | undefined;
let motion: MediaQueryList;
let bounds: ResizeObserver;
let visibility: IntersectionObserver;
let section: HTMLElement;
let visible = false;
let loading = false;
let failed = false;
let frame = 0;
let last = 0;
let nextFrame = 0;
let top = 0;
let left = 0;

function updatePosition() {
  const rect = section.getBoundingClientRect();
  top = rect.top;
  left = rect.left;
  if (wave) wave.scroll = Math.max(0, -top);
}

function resize() {
  if (!wave || !canvas.value || !host.value) return;
  updatePosition();
  wave.resize(
    canvas.value.clientWidth, canvas.value.clientHeight,
    host.value.clientHeight, props.maxPixelRatio,
  );
}

function move(event: PointerEvent) {
  if (!wave || event.pointerType === "touch") return;
  wave.target.set(event.clientX - left, event.clientY - top, 1);
}

function leave() {
  if (wave) wave.target.z = 0;
}

function tick(now: number) {
  if (!wave || !active.value) return;
  frame = requestAnimationFrame(tick);
  // Carry fractional frame time forward on displays running above 60 Hz.
  if (now < nextFrame - 1) return;
  if (now - nextFrame >= wave.frameInterval) nextFrame = now;
  nextFrame += wave.frameInterval;
  const dt = last ? Math.min(now - last, 64) / 1000 : 0;
  last = now;
  wave.render(dt, props.speed, props.pointerRadius);
  ready.value = true;
}

function stop() {
  active.value = false;
  cancelAnimationFrame(frame);
  window.removeEventListener("scroll", updatePosition);
  section.removeEventListener("pointermove", move);
  section.removeEventListener("pointerleave", leave);
  leave();
  last = nextFrame = 0;
}

function fallback() {
  if (failed) return;
  failed = true;
  stop();
  ready.value = false;
  wave?.dispose();
  wave = undefined;
}

function canPlay() {
  return visible && !failed && !document.hidden && !motion.matches;
}

async function updatePlayback() {
  if (motion.matches) ready.value = false;
  if (!canPlay()) {
    stop();
    return;
  }
  if (active.value || loading) return;
  if (!wave) {
    // Defer Three.js until the banner is visible and motion is allowed.
    loading = true;
    try {
      const { createWave } = await import("./particleWave");
      if (!canvas.value || failed) return;
      wave = createWave(canvas.value);
      resize();
    } catch {
      fallback();
    } finally {
      loading = false;
    }
    if (!wave || !canPlay()) return;
  }
  active.value = true;
  updatePosition();
  window.addEventListener("scroll", updatePosition, { passive: true });
  section.addEventListener("pointermove", move, { passive: true });
  section.addEventListener("pointerleave", leave);
  frame = requestAnimationFrame(tick);
}

onMounted(() => {
  section = host.value!.parentElement!;
  if (!window.WebGL2RenderingContext) return;
  motion = matchMedia("(prefers-reduced-motion: reduce)");
  motion.addEventListener("change", updatePlayback);
  document.addEventListener("visibilitychange", updatePlayback);
  bounds = new ResizeObserver(resize);
  bounds.observe(canvas.value!);
  visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  });
  visibility.observe(canvas.value!);
});

onUnmounted(() => {
  failed = true;
  stop();
  bounds?.disconnect();
  visibility?.disconnect();
  motion?.removeEventListener("change", updatePlayback);
  document.removeEventListener("visibilitychange", updatePlayback);
  wave?.dispose();
});
</script>

<template>
  <div ref="host" class="hero-wave" :class="{ active }" aria-hidden="true">
    <NetworkWave v-if="!ready" />
    <canvas ref="canvas" class="mesh" :class="{ ready }" @webglcontextlost="fallback"></canvas>
  </div>
</template>

<style scoped>
.hero-wave {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.mesh {
  visibility: hidden;
  position: absolute;
  inset: 0 0 auto;
  width: 100%;
  height: calc(100% + var(--wave-tail, 0px));
  pointer-events: none;
}
.mesh.ready { visibility: visible; }
:root[data-bs-theme="light"] .mesh { opacity: .55; }
.hero-wave::before {
  content: "";
  position: absolute;
  inset: 24% 8% 0 24%;
  background: radial-gradient(ellipse closest-side, #22d3ee0c, #10b98108 50%, transparent);
  animation: aurora 14s ease-in-out infinite alternate paused;
}
.active::before { animation-play-state: running; }
@keyframes aurora {
  from { transform: translate(-18%, 8%); }
  to { transform: translate(10%, -12%); }
}
</style>
