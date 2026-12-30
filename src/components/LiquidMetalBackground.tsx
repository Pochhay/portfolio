import { useEffect, useRef, useState } from 'react';

interface LiquidMetalBackgroundProps {
  fxEnabled: boolean;
}

const VERT_SRC = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Full-viewport obsidian liquid-chrome background inspired by dark creased metal
// with upper-left silver studio light and thin-film emerald / brass / amethyst / cyan waves.
const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseVel;
uniform float uScroll;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float val = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    val += amp * vnoise(p);
    p = rot * p * 2.04 + vec2(17.1, 31.7);
    amp *= 0.50;
  }
  return val;
}

// Sculpted anisotropic liquid-metal crease heightfield
float metalHeight(vec2 p, float t, vec2 mouseP, float vel) {
  // Subtle scroll drift so background shifts smoothly down the page
  vec2 q = p + vec2(uScroll * 0.14, -uScroll * 0.36);

  // Domain warp for molten organic flow
  vec2 warp = vec2(
    fbm(q * 0.9 + vec2(t * 0.10, -t * 0.07)),
    fbm(q * 0.9 + vec2(-t * 0.08 + 5.2, t * 0.09 + 1.3))
  );
  vec2 wp = q + (warp - 0.5) * 1.15;

  // Anisotropic horizontal/diagonal creased metal folds
  float fold1 = 1.0 - abs(vnoise(vec2(wp.x * 1.35, wp.y * 3.8) + vec2(t * 0.06, -t * 0.04)) * 2.0 - 1.0);
  float fold2 = 1.0 - abs(vnoise(vec2(wp.x * 2.4 - 3.1, wp.y * 6.4) + vec2(-t * 0.05, t * 0.07)) * 2.0 - 1.0);
  float broad = fbm(wp * 1.25 + vec2(0.0, t * 0.05));

  float h = broad * 0.52 + pow(fold1, 1.85) * 0.34 + pow(fold2, 2.2) * 0.18;

  // Delicate ripple disturbance from cursor
  float md = length(p - mouseP);
  float ripple = sin(md * 14.0 - t * 4.5) * exp(-md * 3.4) * (0.045 + vel * 0.12);
  float dent = exp(-md * md * 7.0) * 0.08;
  return h + ripple + dent;
}

// Thin-film iridescent palette tuned to Reference 1:
// Obsidian -> Emerald -> Chartreuse-Brass -> Amethyst Violet -> Teal-Cyan -> Smoked Silver
vec3 thinFilm(float phase) {
  vec3 cEmerald = vec3(0.18, 0.90, 0.45);
  vec3 cBrass   = vec3(0.79, 0.86, 0.33);
  vec3 cViolet  = vec3(0.58, 0.34, 0.82);
  vec3 cTeal    = vec3(0.18, 0.78, 0.76);
  vec3 cSilver  = vec3(0.84, 0.90, 0.89);

  float x = fract(phase) * 5.0;
  if (x < 1.0) return mix(cEmerald, cBrass, smoothstep(0.0, 1.0, x));
  if (x < 2.0) return mix(cBrass, cViolet, smoothstep(0.0, 1.0, x - 1.0));
  if (x < 3.0) return mix(cViolet, cTeal, smoothstep(0.0, 1.0, x - 2.0));
  if (x < 4.0) return mix(cTeal, cEmerald, smoothstep(0.0, 1.0, x - 3.0));
  return mix(cEmerald, cSilver, smoothstep(0.0, 1.0, x - 4.0));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 2.1;
  vec2 mouseP = (uMouse - 0.5) * vec2(aspect, 1.0) * 2.1;
  float t = uTime * 0.55;

  // Central-difference normal from heightfield
  float eps = 0.011;
  float hC = metalHeight(p, t, mouseP, uMouseVel);
  float hX = metalHeight(p + vec2(eps, 0.0), t, mouseP, uMouseVel);
  float hY = metalHeight(p + vec2(0.0, eps), t, mouseP, uMouseVel);
  vec3 N = normalize(vec3((hC - hX) * 4.4, (hC - hY) * 4.4, 1.0));
  vec3 V = normalize(vec3(-p * 0.12, 1.0));

  // Studio lights matching Reference 1's dramatic upper-left white rim light
  vec3 L1 = normalize(vec3(-0.72, 0.68, 0.56));
  vec3 L2 = normalize(vec3(0.76, -0.35, 0.42));
  vec3 Lm = normalize(vec3(mouseP - p, 0.58));

  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  vec3 Hm = normalize(Lm + V);

  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);
  float specSharp = pow(max(dot(N, H1), 0.0), 54.0);
  float specBroad = pow(max(dot(N, H1), 0.0), 10.0);
  float spec2 = pow(max(dot(N, H2), 0.0), 22.0);
  float specMouse = pow(max(dot(N, Hm), 0.0), 28.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.35);

  // Anisotropic iridescent color waves along ridge creases & grazing angles
  float phase = hC * 2.15 + fresnel * 1.45 + (p.x * 0.24 - p.y * 0.30) + t * 0.11;
  vec3 irid = thinFilm(phase);
  vec3 iridAlt = thinFilm(phase + 0.34);

  // Obsidian metallic base
  vec3 col = vec3(0.015, 0.019, 0.024);

  // Sculpted dark chrome diffuse sheen
  col += vec3(0.085, 0.098, 0.105) * pow(diff1, 1.55);
  col += irid * pow(diff1, 2.0) * 0.24;
  col += iridAlt * pow(diff2, 2.2) * 0.20;

  // Grazing oil-slick color bands on metallic ridges
  float ridgeMask = smoothstep(0.36, 0.88, hC);
  col += mix(irid, iridAlt, 0.4) * fresnel * (0.48 + ridgeMask * 0.62);

  // Sharp studio silver-white rim highlights
  vec3 silverWhite = vec3(0.95, 0.99, 0.98);
  col += silverWhite * specBroad * 0.20;
  col += silverWhite * specSharp * 0.68;
  col += mix(silverWhite, irid, 0.5) * spec2 * 0.28;

  // Mouse grazing shimmer reflection
  float md = length(p - mouseP);
  float mFalloff = exp(-md * md * 0.85);
  col += mix(irid, vec3(0.75, 0.95, 1.0), 0.4) * specMouse * mFalloff * 0.30;

  // Subtle upper-left silver studio aura like Reference 1
  float cornerGlow = smoothstep(1.35, 0.05, length(uv - vec2(0.06, 0.94)));
  col += vec3(0.11, 0.13, 0.12) * cornerGlow * (0.35 + hC * 0.55);

  // Edge vignette & slight darkening so foreground copy stays crystal sharp
  float vig = smoothstep(1.45, 0.28, length((uv - 0.5) * vec2(1.15, 1.05)));
  col *= mix(0.42, 0.88, vig);

  // Film grain prevents dark gradient banding
  float grain = (hash21(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.018;
  col = max(col + grain, 0.0);

  fragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('LiquidMetal shader error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function LiquidMetalBackground({ fxEnabled }: LiquidMetalBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (!fxEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglFailed(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('LiquidMetal link error:', gl.getProgramInfoLog(program));
      setWebglFailed(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uMouseVel = gl.getUniformLocation(program, 'uMouseVel');
    const uScroll = gl.getUniformLocation(program, 'uScroll');

    let rafId = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: 0.52, y: 0.55, tx: 0.52, ty: 0.55, vel: 0 };
    let scrollTarget = 0;
    let scrollSmooth = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1);
      const ny = 1 - e.clientY / Math.max(window.innerHeight, 1);
      const dist = Math.hypot(nx - mouse.tx, ny - mouse.ty);
      mouse.vel = Math.min(1, mouse.vel + dist * 6.5);
      mouse.tx = nx;
      mouse.ty = ny;
    };

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = window.scrollY / max;
    };

    resize();
    onScroll();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const start = performance.now();
    const render = (now: number) => {
      const elapsed = reducedMotion ? 2.5 : (now - start) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.vel *= 0.92;
      scrollSmooth += (scrollTarget - scrollSmooth) * 0.07;

      gl.useProgram(program);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uMouseVel, mouse.vel);
      gl.uniform1f(uScroll, scrollSmooth);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [fxEnabled]);

  if (!fxEnabled || webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none liquid-metal-fallback"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-layer="liquid-metal-bg"
      className="fixed inset-0 z-0 w-full h-full pointer-events-none block"
    />
  );
}
