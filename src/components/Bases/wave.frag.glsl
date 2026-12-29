varying vec4 tint;
varying float glow;

void main() {
  float opacity = tint.a;
#ifdef DOTS
  float r = length(gl_PointCoord - .5) * 2.;
  float halo = 1. - smoothstep(0., 1., r);
  float core = 1. - smoothstep(.06, mix(.9, .47, min(glow, 1.)), r);
  opacity *= glow > 1.5 ? halo * halo : core + .25 * glow * halo;
#endif
  gl_FragColor = vec4(tint.rgb, opacity);
}
