# WebGL patterns — Three.js & React Three Fiber

WebGL is the last layer and the highest-risk one for jank and slop. The
award-winning move (2026) is **one hero object with real weight**, or a
scroll-driven scene staged as a narrative — not a busy particle soup. Commit to
one idea, light it well, give it inertia, and defer it so HTML paints first.

## Golden rules

- **Defer it.** Meaningful text/HTML must render before the 3D. In Next.js,
  `next/dynamic(() => import('./Hero'), { ssr: false })`; in Astro,
  `client:visible`; in vanilla, init on `IntersectionObserver`.
- **Budget the frame.** Cap `renderer.setPixelRatio(Math.min(dpr, 2))`. Prefer
  instancing, baked lighting, and compressed assets (KTX2 textures, draco/
  meshopt geometry) over raw high-poly.
- **Always provide a fallback.** Detect WebGL support and low-power/reduced-
  motion; show a strong static image/poster instead. A broken canvas is worse
  than no canvas.
- **Dispose everything.** Geometries, materials, textures, and the renderer on
  unmount; stop the RAF loop. R3F disposes automatically for scene objects, but
  dispose manual resources yourself.
- **Motion with mass.** Ease camera and object transforms; lerp toward targets
  each frame rather than snapping. Constant-speed spin reads as a screensaver.

## The single-hero-object pattern (R3F)

```tsx
'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useRef } from 'react';
import * as THREE from 'three';

function Hero() {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame((state, delta) => {
    // ease toward pointer — inertia, not snapping
    const { x, y } = state.pointer;
    mesh.current.rotation.y = THREE.MathUtils.damp(mesh.current.rotation.y, x * 0.6, 3, delta);
    mesh.current.rotation.x = THREE.MathUtils.damp(mesh.current.rotation.x, -y * 0.4, 3, delta);
  });
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1, 0.32, 220, 32]} />
        <MeshTransmissionMaterial thickness={1.2} roughness={0.08}
          chromaticAberration={0.4} anisotropy={0.6} distortion={0.3} />
      </mesh>
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 40 }}
      gl={{ antialias: true, alpha: true }}>
      <color attach="background" args={['#0a0a0a']} />
      <Environment preset="studio" />
      <Hero />
      <EffectComposer>
        <Bloom intensity={0.6} luminanceThreshold={0.6} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}
```
`MeshTransmissionMaterial` (glass), `Environment` (image-based lighting), and a
touch of `Bloom` are the cheapest route to a premium look. Keep effects
restrained — one or two, not the whole stack.

## Scroll-driven scene (drei ScrollControls)

Choreograph the 3D to scroll as narrative beats:

```tsx
import { ScrollControls, useScroll } from '@react-three/drei';

function Scene() {
  const scroll = useScroll();
  useFrame(({ camera }) => {
    const p = scroll.offset;            // 0..1 across the scroll range
    camera.position.z = 5 - p * 3;      // push in as user scrolls
    // stage discrete beats with scroll.range(start, distance)
  });
  return /* meshes */;
}

<Canvas>
  <ScrollControls pages={3} damping={0.2}>
    <Scene />
  </ScrollControls>
</Canvas>
```
To sync R3F with Lenis + DOM scroll (mixing HTML sections and 3D), use
`@14islands/r3f-scroll-rig` instead of `ScrollControls`.

## A starter custom shader (vanilla or R3F)

Custom shaders are where "designed" WebGL lives. A minimal animated gradient/
noise fragment shader — displace or color from it:

```glsl
// fragment
precision highp float;
uniform float uTime;
uniform vec2  uResolution;
varying vec2  vUv;

// cheap value noise
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
}
void main(){
  vec2 uv = vUv;
  float n = noise(uv*3.0 + uTime*0.15);
  vec3 a = vec3(0.05,0.05,0.07);      // near-black ground
  vec3 b = vec3(0.83,0.36,0.18);      // one warm accent
  gl_FragColor = vec4(mix(a, b, smoothstep(0.35,0.75,n)), 1.0);
}
```
In R3F, feed `uTime` via `useFrame` and a `shaderMaterial` (drei's
`shaderMaterial` helper wires uniforms). In 2026, prefer authoring in **TSL**
(`three/tsl`) so it compiles to WebGPU with a WebGL fallback — one shader, both
backends.

## Fallback & reduced motion

```tsx
const reduced = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function supportsWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2'); }
  catch { return false; }
}

// Render a poster image instead of the Canvas when reduced or unsupported:
{(!reduced && supportsWebGL()) ? <HeroCanvas /> : <img src="/hero-poster.jpg" alt="" />}
```

## Performance checklist

- [ ] `dpr` capped at 2; consider lowering on `navigator.hardwareConcurrency` low.
- [ ] Textures compressed (KTX2/basis); geometry draco/meshopt-compressed.
- [ ] Reuse geometries/materials; instance repeated meshes.
- [ ] Pause the RAF loop when the canvas is offscreen (IntersectionObserver) or
      the tab is hidden (`document.hidden`).
- [ ] Postprocessing kept minimal; each pass costs a full-screen draw.
- [ ] Measured with R3F `<Perf>` / stats.js — target 60fps, budget ~16ms/frame.
- [ ] Dispose on unmount; no context leaks across route changes.
