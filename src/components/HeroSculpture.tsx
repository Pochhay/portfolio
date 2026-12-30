import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { mercuryBridge } from '../utils/mercuryBridge';

interface HeroSculptureProps {
  fxEnabled: boolean;
}

// Smooth organic molten-chrome displacement with generous framing headroom
// so the silhouette is NEVER clipped at the canvas edge, plus live liquid-merge
// bulge deformation when the small mercury cursor hovers over or combines into it.
const VERT_SHADER = `
  uniform float uTime;
  uniform float uPulse;
  uniform float uMerge;
  uniform float uNear;
  uniform vec2 uMergePos;
  uniform float uEntryWave;
  uniform vec2 uPointer;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying vec3 vViewDir;
  varying float vDisp;
  varying float vMergeGlow;

  float smoothCrease(float x) {
    float s = sin(x);
    return 1.0 - sqrt(s * s + 0.09);
  }

  // Evaluate merge bulge strictly in CAMERA-ALIGNED world direction space so it NEVER mirrors
  // left/right as the sculpture rotates around Y!
  float mergeBump(vec3 worldDir) {
    float frontMask = smoothstep(-0.30, 0.35, worldDir.z);
    vec2 targetXY = clamp(uMergePos, vec2(-1.15), vec2(1.15));
    vec2 d = worldDir.xy - targetXY;
    float dist2 = dot(d, d);
    float mound = exp(-dist2 * 4.8) * (0.21 * uMerge + 0.13 * uNear) * frontMask;
    float ripple = sin(sqrt(dist2 + 0.001) * 14.0 - (1.0 - uEntryWave) * 12.0)
      * exp(-dist2 * 2.4) * uEntryWave * 0.065 * frontMask;
    return mound + ripple;
  }

  float sculptField(vec3 dir, vec3 worldDir, float t) {
    vec3 p = dir;
    float warp = sin(p.x * 2.4 + t * 0.36) * 0.48 + cos(p.z * 2.8 - t * 0.28) * 0.38;
    float broad = sin(p.y * 3.1 + warp * 1.4 + t * 0.25) * 0.088;
    float fold1 = smoothCrease(p.y * 5.2 + warp * 1.85 + p.x * 1.4 + t * 0.22) * 0.06;
    float fold2 = smoothCrease(p.y * 8.4 - p.z * 2.1 + warp * 1.15 - t * 0.18) * 0.032;
    float wave = sin(p.x * 3.6 + p.z * 2.9 + t * 0.42) * 0.028;
    float pulseWave = sin(p.y * 6.5 - (1.0 - uPulse) * 10.0) * uPulse * 0.06;
    float absorbSwell = uMerge * 0.042;
    return broad + fold1 + fold2 + wave + pulseWave + absorbSwell + mergeBump(worldDir);
  }

  vec3 deform(vec3 baseDir, float t) {
    vec3 worldDir = normalize(mat3(modelMatrix) * baseDir);
    float d = sculptField(baseDir, worldDir, t);
    vec3 p = baseDir * (1.22 + d);
    p.x *= 0.86;
    p.y *= 1.16;
    p.z *= 0.82;
    return p;
  }

  void main() {
    vec3 dir = normalize(position);
    vec3 worldDir = normalize(mat3(modelMatrix) * dir);
    float eps = 0.024;

    vec3 ref = abs(dir.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 T = normalize(cross(ref, dir));
    vec3 B = normalize(cross(dir, T));

    vec3 p0 = deform(dir, uTime);
    vec3 pT = deform(normalize(dir + T * eps), uTime);
    vec3 pB = deform(normalize(dir + B * eps), uTime);

    vec3 smoothN = normalize(cross(pT - p0, pB - p0));
    if (dot(smoothN, dir) < 0.0) smoothN = -smoothN;

    float frontMask = smoothstep(-0.30, 0.35, worldDir.z);
    vec2 md = worldDir.xy - clamp(uMergePos, vec2(-1.15), vec2(1.15));
    vMergeGlow = exp(-dot(md, md) * 4.5) * frontMask * (uMerge * 0.88 + uNear * 0.52 + uEntryWave * 0.65);

    vec4 worldPosition = modelMatrix * vec4(p0, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * smoothN);
    vLocalPos = p0;
    vViewDir = normalize(cameraPosition - worldPosition.xyz);
    vDisp = sculptField(dir, worldDir, uTime);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FRAG_SHADER = `
  uniform float uTime;
  uniform float uPulse;
  uniform vec2 uPointer;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying vec3 vViewDir;
  varying float vDisp;
  varying float vMergeGlow;

  vec3 ref1Film(float phase) {
    vec3 cEmerald = vec3(0.16, 0.96, 0.46);
    vec3 cBrass   = vec3(0.84, 0.88, 0.28);
    vec3 cViolet  = vec3(0.58, 0.28, 0.90);
    vec3 cTeal    = vec3(0.12, 0.80, 0.78);
    vec3 cObsid   = vec3(0.14, 0.20, 0.18);

    float x = fract(phase) * 5.0;
    if (x < 1.0) return mix(cEmerald, cBrass, smoothstep(0.0, 1.0, x));
    if (x < 2.0) return mix(cBrass, cViolet, smoothstep(0.0, 1.0, x - 1.0));
    if (x < 3.0) return mix(cViolet, cTeal, smoothstep(0.0, 1.0, x - 2.0));
    if (x < 4.0) return mix(cTeal, cObsid, smoothstep(0.0, 1.0, x - 3.0));
    return mix(cObsid, cEmerald, smoothstep(0.0, 1.0, x - 4.0));
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(vViewDir);

    float brush = sin(vLocalPos.y * 20.0 + sin(vLocalPos.x * 5.2 + uTime * 0.4) * 1.1) * 0.022;
    N = normalize(N + vec3(0.0, brush, 0.0));

    vec3 LKey  = normalize(vec3(-0.76 + uPointer.x * 0.30, 0.72 + uPointer.y * 0.20, 0.52));
    vec3 LFill = normalize(vec3(0.84, 0.08, 0.28));
    vec3 LRim  = normalize(vec3(-0.18, -0.78, 0.46));

    vec3 HKey  = normalize(LKey + V);
    vec3 HFill = normalize(LFill + V);
    vec3 HRim  = normalize(LRim + V);

    float ndv = max(dot(N, V), 0.0);
    float fresnel = pow(1.0 - ndv, 2.55);

    float diffKey  = max(dot(N, LKey), 0.0);
    float diffFill = max(dot(N, LFill), 0.0);

    float specRazor = pow(max(dot(N, HKey), 0.0), 120.0);
    float specSheen = pow(max(dot(N, HKey), 0.0), 18.0);
    float specFill  = pow(max(dot(N, HFill), 0.0), 34.0);
    float specRim   = pow(max(dot(N, HRim), 0.0), 22.0);

    float phase = vDisp * 6.8 + fresnel * 1.15 + vLocalPos.y * 0.34 - vLocalPos.x * 0.24 + uTime * 0.08 + vMergeGlow * 0.32;
    vec3 irid = ref1Film(phase);
    vec3 iridShift = ref1Film(phase + 0.38);

    // Deep obsidian chrome core
    vec3 col = vec3(0.008, 0.010, 0.013);

    vec3 R = reflect(-V, N);
    float studioBand = smoothstep(0.28, 0.92, dot(R, LKey));
    float sideBand = smoothstep(0.32, 0.88, abs(R.x) * 0.85 + R.y * 0.25);
    col += vec3(0.16, 0.19, 0.19) * studioBand * 0.55;
    col += vec3(0.05, 0.06, 0.07) * pow(diffKey, 2.4);
    col += irid * sideBand * fresnel * 0.65;

    float creaseGlow = smoothstep(0.02, 0.15, vDisp);
    col += irid * fresnel * (0.85 + uPulse * 0.55);
    col += iridShift * pow(diffFill, 2.2) * 0.42;
    col += irid * creaseGlow * pow(diffKey, 1.8) * 0.36;

    // Luminous emerald-cyan-violet swell right where the small cursor merged in
    col += mix(vec3(0.20, 0.98, 0.62), irid, 0.45) * vMergeGlow * 0.52;

    vec3 whiteHot = vec3(0.98, 1.0, 0.99);
    col += whiteHot * specSheen * 0.42;
    col += whiteHot * specRazor * 2.2;
    col += mix(irid, whiteHot, 0.4) * specFill * 0.72;
    col += iridShift * specRim * 0.48;

    col += mix(vec3(0.22, 1.0, 0.56), vec3(0.70, 0.42, 1.0), 0.5 + 0.5 * sin(uTime * 2.0))
      * uPulse * fresnel * 0.7;

    // ACES filmic tone curve
    col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
    col = clamp(col, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function HeroSculpture({ fxEnabled }: HeroSculptureProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (!fxEnabled) {
      mercuryBridge.visible = false;
      mercuryBridge.mergeFactor = 0;
      mercuryBridge.nearFactor = 0;
      return;
    }
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      mercuryBridge.visible = false;
      return;
    }

    const width = Math.max(260, container.clientWidth);
    const height = Math.max(320, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('data-layer', 'hero-sculpture');
    renderer.domElement.className = 'w-full h-full block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // Generous camera distance (z = 6.7) guarantees zero clipping on all 4 edges
    // even at peak displacement, tilt, click pulse, and cursor-merge bulge.
    const CAMERA_Z = 6.7;
    const FOV = 34;
    const camera = new THREE.PerspectiveCamera(FOV, width / height, 0.1, 30);
    camera.position.set(0, 0, CAMERA_Z);

    const geometry = new THREE.SphereGeometry(1.0, 128, 128);
    const uniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uMerge: { value: 0 },
      uNear: { value: 0 },
      uMergePos: { value: new THREE.Vector2(0, 0) },
      uEntryWave: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT_SHADER,
      fragmentShader: FRAG_SHADER,
      uniforms,
      transparent: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const pointerTarget = new THREE.Vector2(0, 0);
    const mergePosSmooth = new THREE.Vector2(0, 0);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pulse = 0;

    const updateBounds = () => {
      const rect = container.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0;
      mercuryBridge.visible = visible;
      if (visible) {
        mercuryBridge.cx = rect.left + rect.width * 0.5;
        mercuryBridge.cy = rect.top + rect.height * 0.5;
        // True projected world-to-pixel semi-axes at z=0 with FOV=34°, CAMERA_Z=6.7
        const halfWorldH = CAMERA_Z * Math.tan((FOV * Math.PI) / 360); // ~2.048
        const pxPerUnit = (rect.height * 0.5) / halfWorldH;
        mercuryBridge.rx = 1.07 * pxPerUnit;
        mercuryBridge.ry = 1.44 * pxPerUnit;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointerTarget.set(Math.max(-1.2, Math.min(1.2, nx)), Math.max(-1.2, Math.min(1.2, ny)));
    };

    const onClick = () => {
      pulse = 1.0;
    };

    const onResize = () => {
      if (!container) return;
      const w = Math.max(260, container.clientWidth);
      const h = Math.max(320, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateBounds();
    };

    updateBounds();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', updateBounds, { passive: true });
    container.addEventListener('click', onClick);
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    const start = performance.now();
    const animate = (now: number) => {
      updateBounds();
      const t = reducedMotion ? 1.8 : (now - start) * 0.001;
      uniforms.uTime.value = t;
      uniforms.uPointer.value.lerp(pointerTarget, 0.06);

      pulse *= 0.94;
      uniforms.uPulse.value = pulse;

      // Sync liquid-merge uniforms from shared bridge
      mercuryBridge.entryPulse *= 0.935;
      uniforms.uMerge.value += (mercuryBridge.mergeFactor - uniforms.uMerge.value) * 0.14;
      uniforms.uNear.value += (mercuryBridge.nearFactor - uniforms.uNear.value) * 0.16;
      uniforms.uEntryWave.value = mercuryBridge.entryPulse;
      mergePosSmooth.lerp(
        new THREE.Vector2(mercuryBridge.pointerNdcX, mercuryBridge.pointerNdcY),
        0.16
      );
      uniforms.uMergePos.value.copy(mergePosSmooth);

      // Subtle world-space follow directly toward the cursor when merged/near (never mirrored!)
      const followStrength = uniforms.uMerge.value * 0.11 + uniforms.uNear.value * 0.05;
      mesh.position.x += (mergePosSmooth.x * followStrength - mesh.position.x) * 0.1;
      mesh.position.y += (mergePosSmooth.y * followStrength - mesh.position.y) * 0.1;

      mesh.rotation.y = t * 0.18 + uniforms.uPointer.value.x * 0.36;
      mesh.rotation.x = Math.sin(t * 0.28) * 0.1 - uniforms.uPointer.value.y * 0.22;
      mesh.rotation.z = Math.cos(t * 0.2) * 0.04;

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      mercuryBridge.visible = false;
      mercuryBridge.mergeFactor = 0;
      mercuryBridge.nearFactor = 0;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateBounds);
      container.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [fxEnabled]);

  return (
    <div
      ref={containerRef}
      data-interactive="true"
      role="img"
      aria-label="Interactive liquid-chrome iridescent 3D sculpture. Move pointer over it to merge the cursor droplet, click to ripple."
      className="relative w-full aspect-[5/6] max-w-[460px] mx-auto select-none flex items-center justify-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[16%] rounded-full bg-[radial-gradient(circle,rgba(56,239,125,0.16)_0%,rgba(166,120,212,0.12)_44%,transparent_72%)] blur-3xl"
      />
      {(!fxEnabled || webglFailed) && (
        <div className="sculpture-fallback w-[64%] h-[74%] animate-pulse" />
      )}
    </div>
  );
}
