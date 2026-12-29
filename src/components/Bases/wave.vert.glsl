uniform vec2 size;
uniform float edge;
uniform float time;
uniform float ratio;
uniform float parallax;
uniform vec3 pointer;
uniform float radius;

varying vec4 tint;
varying float glow;

float hill(float x, float center, float width) {
  float d = (x - center) / width;
  return exp(-d*d);
}

// Project the near and far rows of the surface into the banner's lower edge.
vec2 surface(float u, float z) {
  float x = u + (u - .55) * z * .15 + sin(10. * u + 4. * z - .22 * time) * z * .045;
  float crest = .14 + .33 * hill(x, -.02 + z * .08, .13)
    + .36 * hill(x, .61 + z * .11, .14)
    + .87 * hill(x, 1.04 - z * .23, .13 + .11 * z);
  float swell = .084 * sin(16. * x + 5. * z - time * .57)
    + .048 * sin(9. * x - 3. * z - time * .34)
    + .018 * sin(26. * x + 2. * z - time * .88);
  float depth = min(min(edge * .39, size.x * .205), 330.);
  float drop = z * (.65 + .24 * cos(x * 12. + 1.1 - .19 * time));
  return vec2(x * size.x, edge - depth * (crest + swell - drop) + parallax * (.8 - .5 * z));
}

void main() {
  float u = position.x;
  float z = position.y;
  float kind = position.z;
  float seed = fract(sin(dot(position.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float head = fract(.057 * time + z * 4.37) * 1.4 - .2;
  if (kind == 2.) u = head - position.x * .047;
  vec2 pixel = surface(u, z);
  if (kind == 1.) {
    pixel = vec2(position.x * size.x + 10. * sin(time * .22 + 54. * seed),
      z * edge + 12. * cos(time * .18 + 36. * seed) + parallax * seed);
  }

  vec2 delta = pointer.xy - pixel;
  float influence = pointer.z * (1. - smoothstep(0., radius, length(delta)));
  pixel += delta * influence * .24;
  float blue = hill(pixel.x / size.x, .55, .28);
  vec3 color = mix(vec3(.063, .725, .506), vec3(.133, .827, .933), blue);
  float pulse = hill(u, head, .035);
  float alpha = .094 + .17 * pow(1. - z, 3.) + pulse * .14 + influence * .1;
  glow = 0.;

#ifdef DOTS
  float twinkle = pow(.5 + .5 * sin(seed * 93. + time * (.7 + seed)), 6.);
  float light = min(1., seed * seed * twinkle + pulse + influence);
  float diameter = 2.2 + light * 5.5;
  glow = light;
  alpha = .27 + seed * .21 + light * .48;
  if (kind == 1.) {
    diameter = 1.7 + seed * seed * 3.5;
    alpha = (.14 + .38 * twinkle + influence * .4) * smoothstep(0., .24, z);
  } else if (kind == 2.) {
    light = 1.;
    glow = 1.;
    diameter = mix(10., 2., position.x);
    alpha = .94 * (1. - position.x);
  } else if (kind == 3.) {
    pixel = pointer.xy;
    diameter = radius * 2.;
    alpha = .09 * pointer.z;
    glow = 2.;
  }
  color = kind == 3. ? vec3(.13, .83, .93) : mix(color, vec3(.38, 1., .91), light * .63);
  gl_PointSize = diameter * ratio;
#endif

  float fade = 1. - smoothstep(edge - 60., min(edge + 115., size.y), pixel.y);
  // Leave a quiet area behind the centered scroll cue.
  fade *= 1. - .66 * hill(pixel.x, size.x * .5, 43.) * hill(pixel.y, edge - 61., 57.);
  tint = vec4(color, alpha * fade);
  gl_Position = vec4(pixel / size * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}
