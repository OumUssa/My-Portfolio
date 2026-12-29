/// <reference types="vite/client" />

import {
  BufferAttribute, BufferGeometry, Camera, LineSegments, Points,
  Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer,
} from "three";
import vertexShader from "./wave.vert.glsl?raw";
import fragmentShader from "./wave.frag.glsl?raw";

// The lines and points share surface coordinates, so both follow the same deformation.
function geometry(columns: number, rows: number) {
  const positions: number[] = [];
  const indices: number[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const index = row * columns + col;
      positions.push(1.06 * col / (columns - 1) - .03, row / (rows - 1), 0);
      if (col) indices.push(index - 1, index);
      if (row) indices.push(index - columns, index);
    }
  }

  // The third attribute selects ambient dots, packet trails and the pointer glow.
  for (let i = 0; i < columns * 2; i++) positions.push(Math.random(), Math.random(), 1);
  for (let row = 2; row < rows; row += 6) {
    for (let i = 0; i < 12; i++) positions.push(i / 12, row / (rows - 1), 2);
  }
  positions.push(0, 0, 3);

  const position = new BufferAttribute(new Float32Array(positions), 3);
  const points = new BufferGeometry().setAttribute("position", position);
  const lines = new BufferGeometry().setAttribute("position", position);
  lines.setIndex(indices);
  return { points, lines };
}

export function createWave(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: true, depth: false, antialias: true, powerPreference: "low-power",
  });
  if (!context) throw new Error("WebGL 2 unavailable");
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new Camera();
  const uniforms = {
    size: { value: new Vector2() },
    edge: { value: 0 },
    ratio: { value: 1 },
    time: { value: 0 },
    parallax: { value: 0 },
    pointer: { value: new Vector3() },
    radius: { value: 150 },
  };
  const material = {
    uniforms, vertexShader, fragmentShader,
    transparent: true, depthTest: false, depthWrite: false,
  };
  const lines = new LineSegments(new BufferGeometry(), new ShaderMaterial(material));
  const points = new Points(new BufferGeometry(), new ShaderMaterial({
    ...material, defines: { DOTS: 1 },
  }));
  lines.frustumCulled = points.frustumCulled = false;
  points.renderOrder = 1;
  scene.add(lines, points);
  let columns = 0;

  function releaseGeometry() {
    lines.geometry.dispose();
    points.geometry.dispose();
  }

  return {
    target: new Vector3(),
    scroll: 0,
    frameInterval: 1000 / 60,

    resize(width: number, height: number, edge: number, maxRatio: number) {
      if (!width || !height) return;
      const mobile = width < 640;
      const count = mobile ? 56 : width < 1024 ? 94 : Math.min(144, Math.round(width / 11));
      if (count !== columns) {
        columns = count;
        releaseGeometry();
        const mesh = geometry(columns, mobile ? 22 : width < 1024 ? 32 : 38);
        lines.geometry = mesh.lines;
        points.geometry = mesh.points;
      }
      this.frameInterval = 1000 / (mobile ? 30 : 60);
      // Bound the drawing buffer even on high-density and ultrawide displays.
      const ratio = Math.min(devicePixelRatio, maxRatio, Math.sqrt(2400000 / (width * height)));
      uniforms.size.value.set(width, height);
      uniforms.edge.value = edge;
      uniforms.ratio.value = ratio;
      renderer.setSize(Math.round(width * ratio), Math.round(height * ratio), false);
    },

    render(dt: number, speed: number, radius: number) {
      const blend = 1 - Math.exp(-7 * dt);
      const cursor = uniforms.pointer.value;
      if (!cursor.z && this.target.z) cursor.copy(this.target).setZ(0);
      cursor.lerp(this.target, blend);
      uniforms.radius.value = radius;
      uniforms.time.value += dt * speed;
      uniforms.parallax.value += (this.scroll * .045 - uniforms.parallax.value) * blend;
      renderer.render(scene, camera);
    },

    dispose() {
      releaseGeometry();
      lines.material.dispose();
      points.material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
