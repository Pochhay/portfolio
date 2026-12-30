import { useEffect, useRef, useState } from 'react';
import { mercuryBridge } from '../utils/mercuryBridge';

interface ShimmerLavaCursorProps {
  fxEnabled: boolean;
}

const BLOB_COUNT = 18;

const VERT_SRC = `#version 300 es
in vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Optical Liquid Glass fragment shader on a unified smin SDF skin.
// Premultiplied alpha compositing keeps the center crystal-clear see-through while
// curved Fresnel meniscus dispersion, white studio specular arcs, lower-right lens
// caustics, and directional cast shadow remain razor-sharp over dark & light UI.
const FRAG_SRC = `#version 300 es
precision highp float;

out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform float uDpr;
uniform vec2 uBlobs[${BLOB_COUNT}];
uniform float uRadii[${BLOB_COUNT}];
uniform vec2 uStretch[${BLOB_COUNT}];
uniform float uActive;
uniform float uHover;
uniform float uWiggle;

// Inigo Quilez polynomial smooth minimum — seamless liquid surface tension
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Single-blob anisotropic signed distance (zero singularities!)
float sdBlob(vec2 p, vec2 center, float r, vec2 stretch) {
  vec2 d = p - center;
  float sLen = length(stretch);
  if (sLen > 0.002) {
    vec2 dir = stretch / sLen;
    vec2 perp = vec2(-dir.y, dir.x);
    float alongScale = 1.0 + sLen;
    float perpPinch = sqrt(1.0 + sLen * 0.42);
    vec2 ad = vec2(dot(d, dir) / alongScale, dot(d, perp) * perpPinch);
    return length(ad) - r;
  }
  return length(d) - r;
}

// Unified SDF across all active droplets (core + lobes + sticky tails + splatter pieces)
float mapSdf(vec2 p) {
  float kCore = 13.5 * uDpr;
  float kBead = 6.0 * uDpr;
  float d = 1e5;

  for (int i = 0; i < ${BLOB_COUNT}; i++) {
    float r = uRadii[i];
    if (r < 0.25) continue;
    float bi = sdBlob(p, uBlobs[i], r, uStretch[i]);
    if (i == 0) {
      d = bi;
    } else {
      float k = (i < 8) ? kCore : kBead;
      d = smin(d, bi, k);
    }
  }
  return d;
}

// Subtle optical dispersion spectrum tying clear liquid glass to the site's palette
vec3 glassDispersion(float phase) {
  vec3 cIce      = vec3(0.86, 0.96, 1.00); // crisp crystal white-blue
  vec3 cAqua     = vec3(0.49, 0.96, 1.00); // #7ef4ff
  vec3 cEmerald  = vec3(0.31, 0.96, 0.61); // #4ef59b
  vec3 cViolet   = vec3(0.72, 0.57, 1.00); // #b892ff
  vec3 cPearl    = vec3(0.98, 0.93, 0.84); // soft pearl champagne

  float x = fract(phase) * 5.0;
  if (x < 1.0) return mix(cIce, cAqua, smoothstep(0.0, 1.0, x));
  if (x < 2.0) return mix(cAqua, cEmerald, smoothstep(0.0, 1.0, x - 1.0));
  if (x < 3.0) return mix(cEmerald, cViolet, smoothstep(0.0, 1.0, x - 2.0));
  if (x < 4.0) return mix(cViolet, cPearl, smoothstep(0.0, 1.0, x - 3.0));
  return mix(cPearl, cIce, smoothstep(0.0, 1.0, x - 4.0));
}

void main() {
  vec2 p = gl_FragCoord.xy;
  float d = mapSdf(p);

  float edgeSoft = 0.85 * uDpr;
  float bodyAlpha = 1.0 - smoothstep(-edgeSoft, edgeSoft, d);

  // Clear liquid glass meniscus — zero cast shadow outside the silhouette
  if (bodyAlpha < 0.004) {
    fragColor = vec4(0.0);
    return;
  }

  // Unified C1 smooth gradient across the entire glass meniscus (zero internal bubbles!)
  float eps = 1.8 * uDpr;
  float gx = mapSdf(p + vec2(eps, 0.0)) - mapSdf(p - vec2(eps, 0.0));
  float gy = mapSdf(p + vec2(0.0, eps)) - mapSdf(p - vec2(0.0, eps));
  vec2 g = vec2(gx, gy);
  float gLen = length(g);
  vec2 outDir = gLen > 0.0001 ? (g / gLen) : vec2(0.0);

  // Thick curved convex dome profile (steep refractive bevel around rim, smooth dome belly)
  float maxDepth = 16.5 * uDpr;
  float depth = clamp(-d / maxDepth, 0.0, 1.0);
  float rimSlope = pow(1.0 - depth, 0.52);
  float nz = sqrt(max(0.12, 1.0 - rimSlope * rimSlope * 0.88));
  vec3 N = normalize(vec3(outDir * rimSlope * 1.24, nz));
  vec3 V = vec3(0.0, 0.0, 1.0);

  // Studio key light (upper-left) + cool fill + subtle rim
  vec3 LKey  = normalize(vec3(-0.72, 0.74, 0.58));
  vec3 LFill = normalize(vec3(0.80, -0.45, 0.42));
  vec3 HKey  = normalize(LKey + V);
  vec3 HFill = normalize(LFill + V);

  float ndv = max(dot(N, V), 0.0);
  float fresnel = pow(1.0 - ndv, 2.55);

  // Meniscus rim refraction thickness bands (gives unmistakable Apple-style Liquid Glass lip)
  float innerRim = smoothstep(0.0, 2.0 * uDpr, -d) * (1.0 - smoothstep(1.8 * uDpr, 7.6 * uDpr, -d));
  float outerHairline = 1.0 - smoothstep(0.0, 1.65 * uDpr, -d);

  // Razor-sharp curved studio reflection crescent + wide glossy sheen on upper-left
  vec3 R = reflect(-V, N);
  float specSharp = pow(max(dot(N, HKey), 0.0), 115.0);
  float specSheen = pow(max(dot(N, HKey), 0.0), 18.0);
  float glossArc = smoothstep(0.56, 0.92, dot(R, LKey)) * (0.28 + innerRim * 0.48);
  float specFill = pow(max(dot(N, HFill), 0.0), 38.0);

  // Transmitted internal lens caustic concentrated opposite the key light (lower-right belly)
  vec3 refrN = normalize(vec3(-N.xy, N.z));
  float caustic = pow(max(dot(refrN, LKey), 0.0), 4.6) * (0.28 + fresnel * 0.85) * (1.0 - outerHairline * 0.4);

  // Subtle chromatic glass dispersion strictly along curved bevel & Fresnel edge
  float dispPhase = atan(outDir.y, outDir.x) * 0.15915 + uTime * 0.10 + fresnel * 0.45 + uWiggle * 0.05 + uHover * 0.08;
  vec3 dispCol = glassDispersion(dispPhase);
  vec3 dispColCool = glassDispersion(dispPhase + 0.14);

  // Slight RGB split along inner meniscus bevel for authentic optical glass edge
  vec3 bevelPrism = vec3(
    innerRim * (0.55 + dispCol.r * 0.45),
    innerRim * (0.62 + dispColCool.g * 0.38),
    innerRim * (0.72 + dispCol.b * 0.28)
  );

  // Crystal-clear transparent interior body tint (live warped text stays crisp underneath!)
  vec3 bodyTint = mix(vec3(0.76, 0.90, 0.96), dispCol, 0.28);
  float tintA = mix(0.03, 0.20, fresnel) + innerRim * 0.08;

  // Luminous additive reflections (specular + Fresnel + chromatic rim + lens caustic)
  vec3 whiteGlass = vec3(0.98, 0.995, 1.0);
  vec3 reflRgb = vec3(0.0);
  reflRgb += dispCol * fresnel * (0.48 + uHover * 0.10);
  reflRgb += bevelPrism * 0.42;
  reflRgb += mix(whiteGlass, dispColCool, 0.28) * outerHairline * 0.56;
  reflRgb += whiteGlass * (specSheen * 0.20 + glossArc * 0.38 + specSharp * 1.15);
  reflRgb += mix(dispColCool, whiteGlass, 0.5) * specFill * 0.32;
  reflRgb += mix(vec3(0.78, 0.97, 0.96), dispCol, 0.38) * caustic * 0.46;

  // Premultiplied glass composition (center stays crystal clear; highlights gleam brilliantly)
  vec3 glassPremul = min(bodyTint * tintA + reflRgb, vec3(1.0));
  float glassA = clamp(tintA + outerHairline * 0.34 + fresnel * 0.16, 0.0, 0.85);

  vec3 outRgb = glassPremul * bodyAlpha;
  float outA = bodyAlpha * glassA;
  fragColor = vec4(outRgb * uActive, outA * uActive);
}
`;

interface BlobPhysics {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  stretchX: number;
  stretchY: number;
  phase: number;
  baseRadius: number;
  perpOffset: number;
  dragFactor: number;
  splatterAngle: number;
  splatterSpeed: number;
}

function createShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn('MercuryCursor shader error:', gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

/**
 * Generates a 128×128 spherical convex lens displacement map (PNG data URL)
 * encoding Snell-inspired outward refraction in R (X) and G (Y) channels.
 */
function createConvexLensMapDataUrl(size = 128): string {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return '';
  const img = ctx.createImageData(size, size);
  const data = img.data;

  for (let y = 0; y < size; y++) {
    const ny = (y / (size - 1)) * 2 - 1;
    for (let x = 0; x < size; x++) {
      const nx = (x / (size - 1)) * 2 - 1;
      const r = Math.hypot(nx, ny);
      const idx = (y * size + x) * 4;

      if (r < 1) {
        // Gentle optical magnification in belly, stronger bend toward curved bevel rim
        const bevel = 0.24 + 0.76 * Math.pow(r, 2.15);
        // Smooth feather across r = 0.90..1.0 so edge never tears
        const edgeFeather = r > 0.9 ? 1 - (r - 0.9) / 0.1 : 1;
        const strength = bevel * edgeFeather;
        data[idx] = Math.round(128 - nx * strength * 127);
        data[idx + 1] = Math.round(128 - ny * strength * 127);
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      } else {
        data[idx] = 128;
        data[idx + 1] = 128;
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      }
    }
  }

  ctx.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}

export function ShimmerLavaCursor({ fxEnabled }: ShimmerLavaCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLDivElement | null>(null);
  const [supported, setSupported] = useState(true);
  const [lensMapUrl, setLensMapUrl] = useState('');

  useEffect(() => {
    setLensMapUrl(createConvexLensMapDataUrl(128));
  }, []);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isDesktop = window.innerWidth >= 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fxEnabled || !isFinePointer || !isDesktop || reducedMotion) {
      document.body.classList.remove('shimmer-cursor-active');
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setSupported(false);
      document.body.classList.remove('shimmer-cursor-active');
      return;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setSupported(false);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('MercuryCursor link error:', gl.getProgramInfoLog(program));
      setSupported(false);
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
    const uDpr = gl.getUniformLocation(program, 'uDpr');
    const uBlobs = gl.getUniformLocation(program, 'uBlobs[0]');
    const uRadii = gl.getUniformLocation(program, 'uRadii[0]');
    const uStretch = gl.getUniformLocation(program, 'uStretch[0]');
    const uActive = gl.getUniformLocation(program, 'uActive');
    const uHover = gl.getUniformLocation(program, 'uHover');
    const uWiggle = gl.getUniformLocation(program, 'uWiggle');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    document.body.classList.add('shimmer-cursor-active');

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    let rawX = window.innerWidth * 0.5;
    let rawY = window.innerHeight * 0.48;
    const OFFSET_X = 6;
    const OFFSET_Y = 8;

    let active = 0;
    let activeTarget = 0;
    let hover = 0;
    let hoverTarget = 0;

    // Velocity & sudden-stop detector for elastic left-right wiggle
    let prevRawX = rawX;
    let prevRawY = rawY;
    let velX = 0;
    let velY = 0;
    let smoothSpeed = 0;
    let prevSmoothSpeed = 0;
    let stopCooldown = 0;

    let wiggleX = 0;
    let wiggleVx = 0;
    let wiggleY = 0;
    let wiggleVy = 0;
    let slosh = 0;
    let sloshV = 0;

    // Merge state with big 3D Hero sculpture
    let wasMerged = false;
    let mergeFactor = 0;
    let nearFactor = 0;

    // Click splatter state
    const SPLATTER_DURATION = 0.88;
    let splatterTime = 10;

    // 18 blobs: 0=core, 1..3=wavy idle lobes, 4..7=sticky tongues, 8..17=click splatter
    const blobs: BlobPhysics[] = [];
    blobs.push({
      x: rawX + OFFSET_X,
      y: rawY + OFFSET_Y,
      vx: 0,
      vy: 0,
      radius: 18,
      stretchX: 0,
      stretchY: 0,
      phase: 0,
      baseRadius: 18,
      perpOffset: 0,
      dragFactor: 1,
      splatterAngle: 0,
      splatterSpeed: 0,
    });

    const lobeRadii = [12.0, 11.2, 10.4];
    for (let i = 0; i < 3; i++) {
      blobs.push({
        x: rawX + OFFSET_X,
        y: rawY + OFFSET_Y,
        vx: 0,
        vy: 0,
        radius: lobeRadii[i],
        stretchX: 0,
        stretchY: 0,
        phase: (i * Math.PI * 2) / 3 + 0.4,
        baseRadius: lobeRadii[i],
        perpOffset: 0,
        dragFactor: 1,
        splatterAngle: 0,
        splatterSpeed: 0,
      });
    }

    const stickyConfigs = [
      { r: 10.4, perp: -5.5, drag: 0.78, phase: 0.3 },
      { r: 9.6, perp: -1.8, drag: 0.72, phase: 1.7 },
      { r: 10.0, perp: 2.0, drag: 0.75, phase: 3.1 },
      { r: 9.0, perp: 5.5, drag: 0.68, phase: 4.5 },
    ];
    for (const sc of stickyConfigs) {
      blobs.push({
        x: rawX + OFFSET_X,
        y: rawY + OFFSET_Y,
        vx: 0,
        vy: 0,
        radius: sc.r,
        stretchX: 0,
        stretchY: 0,
        phase: sc.phase,
        baseRadius: sc.r,
        perpOffset: sc.perp,
        dragFactor: sc.drag,
        splatterAngle: 0,
        splatterSpeed: 0,
      });
    }

    const jitterAngles = [0.06, -0.14, 0.12, -0.08, 0.18, -0.11, 0.09, -0.16, 0.05, -0.12];
    const jitterSpeeds = [1.08, 0.84, 1.18, 0.92, 1.24, 0.88, 1.05, 0.96, 1.14, 0.82];
    const splatRadii   = [6.2, 5.0, 6.6, 4.9, 6.0, 5.5, 6.8, 4.8, 5.8, 5.2];
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + jitterAngles[i];
      blobs.push({
        x: rawX + OFFSET_X,
        y: rawY + OFFSET_Y,
        vx: 0,
        vy: 0,
        radius: 0,
        stretchX: 0,
        stretchY: 0,
        phase: i * 0.9,
        baseRadius: splatRadii[i],
        perpOffset: 0,
        dragFactor: 1,
        splatterAngle: ang,
        splatterSpeed: jitterSpeeds[i],
      });
    }

    const blobPositions = new Float32Array(BLOB_COUNT * 2);
    const blobRadii = new Float32Array(BLOB_COUNT);
    const blobStretch = new Float32Array(BLOB_COUNT * 2);

    const onPointerMove = (e: PointerEvent) => {
      rawX = e.clientX;
      rawY = e.clientY;
      activeTarget = 1.0;

      const el = document.elementFromPoint(e.clientX, e.clientY);
      const isInteractive = Boolean(
        el && el.closest('a, button, [data-interactive], input, textarea, [role="button"]')
      );
      hoverTarget = isInteractive ? 1.0 : 0.0;

      if (arrowRef.current) {
        arrowRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(${isInteractive ? 1.12 : 1})`;
        arrowRef.current.style.opacity = '1';
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      rawX = e.clientX;
      rawY = e.clientY;
      activeTarget = 1.0;

      // When merged inside the big sculpture, let the big sculpture handle the click ripple!
      if (mergeFactor > 0.55) {
        mercuryBridge.entryPulse = 1.0;
        return;
      }

      splatterTime = 0.0;
      const ox = rawX + OFFSET_X;
      const oy = rawY + OFFSET_Y;

      for (let i = 8; i < BLOB_COUNT; i++) {
        const b = blobs[i];
        const ang = b.splatterAngle + (Math.random() - 0.5) * 0.18;
        const speed = (290 + Math.random() * 145) * b.splatterSpeed;
        b.x = ox + Math.cos(ang) * 5;
        b.y = oy + Math.sin(ang) * 5;
        b.vx = Math.cos(ang) * speed;
        b.vy = Math.sin(ang) * speed;
      }
      sloshV += (Math.random() > 0.5 ? 1 : -1) * 55;
    };

    const onPointerLeave = () => {
      activeTarget = 0.0;
      if (arrowRef.current) arrowRef.current.style.opacity = '0';
      if (lensRef.current) lensRef.current.style.opacity = '0';
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    const start = performance.now();
    let prev = start;

    const tick = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.004, (now - prev) * 0.001));
      prev = now;
      const t = (now - start) * 0.001;

      active += (activeTarget - active) * 0.14;
      hover += (hoverTarget - hover) * 0.14;

      // Velocity & sudden-stop wiggle detection
      const instVx = (rawX - prevRawX) / dt;
      const instVy = (rawY - prevRawY) / dt;
      prevRawX = rawX;
      prevRawY = rawY;

      velX += (instVx - velX) * 0.35;
      velY += (instVy - velY) * 0.35;
      const speed = Math.hypot(velX, velY);
      prevSmoothSpeed = smoothSpeed;
      smoothSpeed += (speed - smoothSpeed) * 0.25;
      stopCooldown = Math.max(0, stopCooldown - dt);

      if (prevSmoothSpeed > 320 && speed < 90 && stopCooldown <= 0) {
        const inv = 1 / Math.max(prevSmoothSpeed, 1);
        const dirX = velX * inv;
        const dirY = velY * inv;
        wiggleVx += dirX * Math.min(110, prevSmoothSpeed * 0.11);
        wiggleVy += dirY * Math.min(110, prevSmoothSpeed * 0.11);
        sloshV += (dirX >= 0 ? 1 : -1) * Math.min(135, 55 + prevSmoothSpeed * 0.08);
        stopCooldown = 0.22;
      }

      // Near-critical damping — sleek, dense liquid glass instead of bouncy jello
      wiggleVx += (-280 * wiggleX - 20.0 * wiggleVx) * dt;
      wiggleVy += (-280 * wiggleY - 20.0 * wiggleVy) * dt;
      wiggleX += wiggleVx * dt;
      wiggleY += wiggleVy * dt;

      sloshV += (-300 * slosh - 21.0 * sloshV) * dt;
      slosh += sloshV * dt;

      // Check proximity & absorption into the big Hero 3D sculpture
      let mergeTarget = 0;
      let nearTarget = 0;
      let magPullX = 0;
      let magPullY = 0;
      let edgeX = rawX;
      let edgeY = rawY;

      if (mercuryBridge.visible && mercuryBridge.rx > 10 && mercuryBridge.ry > 10) {
        const nx = (rawX - mercuryBridge.cx) / mercuryBridge.rx;
        const ny = (rawY - mercuryBridge.cy) / mercuryBridge.ry;
        const ellDist = Math.hypot(nx, ny);

        // Normalized position relative to sculpture (Y up for Three.js shader)
        mercuryBridge.pointerNdcX = Math.max(-1.25, Math.min(1.25, nx));
        mercuryBridge.pointerNdcY = Math.max(-1.25, Math.min(1.25, -ny));

        const inv = 1 / Math.max(ellDist, 0.001);
        edgeX = mercuryBridge.cx + nx * inv * mercuryBridge.rx * 0.94;
        edgeY = mercuryBridge.cy + ny * inv * mercuryBridge.ry * 0.94;

        if (ellDist <= 0.90) {
          mergeTarget = 1;
          nearTarget = 1;
          if (!wasMerged) {
            wasMerged = true;
            mercuryBridge.entryPulse = 1.0;
            // Cancel any mid-air splatter cleanly into the big sculpture
            splatterTime = SPLATTER_DURATION;
          }
        } else if (ellDist < 1.38) {
          // Magnetic liquid bridge pull when hovering near the big sculpture edge
          nearTarget = 1 - (ellDist - 0.90) / (1.38 - 0.90);
          magPullX = (edgeX - rawX) * nearTarget * 0.42;
          magPullY = (edgeY - rawY) * nearTarget * 0.42;
          if (wasMerged && ellDist > 0.96) {
            wasMerged = false;
            mercuryBridge.entryPulse = 0.85;
            sloshV += (nx >= 0 ? -1 : 1) * 75;
          }
        } else if (wasMerged) {
          wasMerged = false;
          mercuryBridge.entryPulse = 0.85;
          sloshV += 75;
        }
      } else {
        wasMerged = false;
      }

      mergeFactor += (mergeTarget - mergeFactor) * (mergeTarget > mergeFactor ? 0.16 : 0.13);
      nearFactor += (nearTarget - nearFactor) * 0.16;

      mercuryBridge.mergeFactor = mergeFactor;
      mercuryBridge.nearFactor = nearFactor;

      // Shrink small droplet smoothly to zero as it absorbs inside the big sculpture
      const absorbScale = Math.max(0, 1 - Math.pow(Math.min(1, mergeFactor / 0.86), 1.65));

      // Click splatter timing
      const isSplattering = splatterTime < SPLATTER_DURATION;
      if (isSplattering) {
        splatterTime = Math.min(SPLATTER_DURATION, splatterTime + dt);
      }
      const spNorm = Math.min(1, splatterTime / SPLATTER_DURATION);

      let coreScale = (1.0 + hover * 0.1) * absorbScale;
      if (isSplattering) {
        if (spNorm < 0.26) {
          const k = spNorm / 0.26;
          coreScale *= 1.0 - 0.68 * Math.sin(k * Math.PI * 0.5);
        } else {
          const k = (spNorm - 0.26) / 0.74;
          const ease = 1 - Math.pow(1 - k, 2.5);
          coreScale *= 0.32 + 0.68 * ease;
        }
      }

      const cx = rawX + OFFSET_X + wiggleX + magPullX;
      const cy = rawY + OFFSET_Y + wiggleY + magPullY;

      const moveNorm = Math.min(1, smoothSpeed / 950);
      const mDirX = smoothSpeed > 25 ? velX / smoothSpeed : -1;
      const mDirY = smoothSpeed > 25 ? velY / smoothSpeed : 0;
      const perpX = -mDirY;
      const perpY = mDirX;

      // 0: Core liquid glass body (taut high-surface-tension tracking, minimal lag)
      const core = blobs[0];
      core.vx += (cx - core.x) * 680 * dt;
      core.vy += (cy - core.y) * 680 * dt;
      core.vx *= Math.pow(0.0002, dt * 1.9);
      core.vy *= Math.pow(0.0002, dt * 1.9);
      core.x += core.vx * dt;
      core.y += core.vy * dt;
      {
        const cdx = core.x - cx;
        const cdy = core.y - cy;
        const cDist = Math.hypot(cdx, cdy);
        if (cDist > 14) {
          const clampR = 14 / cDist;
          core.x = cx + cdx * clampR;
          core.y = cy + cdy * clampR;
        }
      }
      core.radius = core.baseRadius * coreScale * (1 + Math.sin(t * 1.5) * 0.02);
      core.stretchX = mDirX * moveNorm * 0.14 + slosh * 0.005;
      core.stretchY = mDirY * moveNorm * 0.14;

      // 1..3: Calm organic lobes — taut shape with minimal wobble
      for (let i = 1; i <= 3; i++) {
        const b = blobs[i];
        const ang = b.phase + t * 0.55 + Math.sin(t * 0.95 + b.phase) * 0.28;
        const orbR = (5.4 + Math.sin(t * 1.1 + b.phase * 1.7) * 1.2) * absorbScale;
        const sideWiggle = (i % 2 === 0 ? 1 : -1) * slosh * 0.13;
        const tx = core.x + Math.cos(ang) * orbR + sideWiggle;
        const ty = core.y + Math.sin(ang) * orbR * 0.94;
        b.vx += (tx - b.x) * 480 * dt;
        b.vy += (ty - b.y) * 480 * dt;
        b.vx *= Math.pow(0.0005, dt * 1.8);
        b.vy *= Math.pow(0.0005, dt * 1.8);
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.radius = b.baseRadius * coreScale * (0.97 + Math.sin(t * 1.6 + b.phase) * 0.04);
        if (!isSplattering) {
          const ldx = b.x - core.x;
          const ldy = b.y - core.y;
          const lDist = Math.hypot(ldx, ldy);
          const maxLobeDist = (core.radius + b.radius) * 0.38;
          if (lDist > maxLobeDist && lDist > 0.001) {
            const rClamp = maxLobeDist / lDist;
            b.x = core.x + ldx * rClamp;
            b.y = core.y + ldy * rClamp;
          }
        }
        b.stretchX = Math.cos(ang) * 0.06 + slosh * 0.005;
        b.stretchY = Math.sin(ang) * 0.06;
      }

      // 4..7: Tight, subtle surface-adhesion trailing tongues (never jello-y, never detaches)
      for (let i = 4; i <= 7; i++) {
        const b = blobs[i];
        const tailPull = moveNorm * (7.5 + (i - 4) * 2.6);
        const lateralSpread = b.perpOffset * (0.45 + moveNorm * 0.48);
        const wiggleLag = (i % 2 === 0 ? -1 : 1) * slosh * 0.15;
        let tx =
          core.x -
          mDirX * tailPull +
          perpX * lateralSpread +
          wiggleLag +
          Math.sin(t * 1.2 + b.phase) * (1.1 * (1 - moveNorm));
        let ty =
          core.y -
          mDirY * tailPull +
          perpY * lateralSpread +
          Math.cos(t * 1.0 + b.phase) * (1.0 * (1 - moveNorm));

        if (nearFactor > 0.05 && mergeFactor < 0.7) {
          tx = tx + (edgeX - tx) * nearFactor * 0.24;
          ty = ty + (edgeY - ty) * nearFactor * 0.24;
        }

        const k = isSplattering ? 340 : 380 * b.dragFactor;
        b.vx += (tx - b.x) * k * dt;
        b.vy += (ty - b.y) * k * dt;
        b.vx *= Math.pow(0.0005, dt * 1.7);
        b.vy *= Math.pow(0.0005, dt * 1.7);
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        b.radius = b.baseRadius * coreScale * (0.95 + moveNorm * 0.12);

        let dx = core.x - b.x;
        let dy = core.y - b.y;
        let lagDist = Math.hypot(dx, dy);
        const maxLag = (core.radius + b.radius) * 0.48;
        if (!isSplattering && lagDist > maxLag && lagDist > 0.001) {
          const clampRatio = maxLag / lagDist;
          b.x = core.x - dx * clampRatio;
          b.y = core.y - dy * clampRatio;
          dx = core.x - b.x;
          dy = core.y - b.y;
          lagDist = maxLag;
        }

        const sMag = Math.min(0.45, lagDist / 22);
        b.stretchX = lagDist > 1 ? (dx / lagDist) * sMag : 0;
        b.stretchY = lagDist > 1 ? (dy / lagDist) * sMag : 0;
      }

      // 8..17: Clean chrome radial click-splatter micro-beads
      for (let i = 8; i < BLOB_COUNT; i++) {
        const b = blobs[i];
        if (!isSplattering || absorbScale < 0.15) {
          b.x = core.x;
          b.y = core.y;
          b.vx = 0;
          b.vy = 0;
          b.radius = 0;
          b.stretchX = 0;
          b.stretchY = 0;
          continue;
        }

        const anchorX = rawX + OFFSET_X;
        const anchorY = rawY + OFFSET_Y;

        if (spNorm < 0.26) {
          b.vx *= Math.pow(0.18, dt);
          b.vy *= Math.pow(0.18, dt);
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.radius = b.baseRadius * absorbScale * (0.85 + 0.22 * (spNorm / 0.26));
        } else {
          const returnK = (spNorm - 0.26) / 0.74;
          const pullStrength = 44 + returnK * returnK * 240;
          b.vx += (anchorX - b.x) * pullStrength * dt;
          b.vy += (anchorY - b.y) * pullStrength * dt;
          b.vx *= Math.pow(0.015, dt);
          b.vy *= Math.pow(0.015, dt);
          b.x += b.vx * dt;
          b.y += b.vy * dt;

          const mergeFade = returnK > 0.72 ? 1 - (returnK - 0.72) / 0.28 : 1;
          b.radius = b.baseRadius * absorbScale * Math.max(0, mergeFade);
        }

        const spd = Math.hypot(b.vx, b.vy);
        const sMag = Math.min(0.88, spd / 240);
        b.stretchX = spd > 4 ? (b.vx / spd) * sMag : 0;
        b.stretchY = spd > 4 ? (b.vy / spd) * sMag : 0;
      }

      for (let i = 0; i < BLOB_COUNT; i++) {
        const b = blobs[i];
        blobPositions[i * 2] = b.x * dpr;
        blobPositions[i * 2 + 1] = (window.innerHeight - b.y) * dpr;
        blobRadii[i] = b.radius * dpr;
        blobStretch[i * 2] = b.stretchX;
        blobStretch[i * 2 + 1] = -b.stretchY;
      }

      // Sync real optical refraction DOM lens strictly inside the liquid-glass droplet silhouette
      if (lensRef.current) {
        const lensOpacity = Math.max(0, Math.min(1, active * (isSplattering ? 0 : absorbScale)));
        const stretchLen = Math.hypot(core.stretchX, core.stretchY);
        const angleDeg =
          stretchLen > 0.01 ? (Math.atan2(core.stretchY, core.stretchX) * 180) / Math.PI : 0;
        const sizeScale = Math.max(0.05, coreScale * 0.96);
        const sx = sizeScale * (1 + stretchLen * 0.24);
        const sy = sizeScale / Math.sqrt(1 + stretchLen * 0.18);
        lensRef.current.style.transform = `translate3d(${core.x - 24}px, ${core.y - 24}px, 0) rotate(${angleDeg.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
        lensRef.current.style.opacity = lensOpacity.toFixed(3);
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uDpr, dpr);
      gl.uniform2fv(uBlobs, blobPositions);
      gl.uniform1fv(uRadii, blobRadii);
      gl.uniform2fv(uStretch, blobStretch);
      gl.uniform1f(uActive, active);
      gl.uniform1f(uHover, hover);
      gl.uniform1f(uWiggle, slosh * 0.1);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('shimmer-cursor-active');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [fxEnabled]);

  if (!fxEnabled || !supported) return null;

  return (
    <>
      {/* Hidden SVG optical convex-lens refraction filter (non-display:none so Chromium resolves url()) */}
      {lensMapUrl && (
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          className="fixed top-0 left-0 pointer-events-none"
        >
          <filter
            id="liquid-glass-refract"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            filterUnits="objectBoundingBox"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={lensMapUrl}
              x="0"
              y="0"
              width="48"
              height="48"
              preserveAspectRatio="none"
              result="lensMap"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="lensMap"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}
      {/* Live optical backdrop refraction lens (sits right under WebGL2 specular/caustic meniscus) */}
      <div
        ref={lensRef}
        aria-hidden="true"
        data-layer="liquid-glass-lens"
        className="fixed top-0 left-0 z-[59] w-[48px] h-[48px] rounded-full pointer-events-none opacity-0 liquid-glass-lens will-change-transform"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-layer="liquid-glass-cursor"
        className="fixed inset-0 z-[60] w-full h-full pointer-events-none block"
      />
      <div
        ref={arrowRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[61] pointer-events-none opacity-0 origin-top-left transition-[opacity] duration-150 will-change-transform"
      >
        <svg
          width="17"
          height="20"
          viewBox="0 0 17 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]"
        >
          <path
            d="M1.2 1.2L1.2 15.8L5.1 12.2L8.0 18.2L10.3 17.1L7.4 11.2L13.2 11.0L1.2 1.2Z"
            fill="#F4F8F7"
            stroke="#06080C"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
