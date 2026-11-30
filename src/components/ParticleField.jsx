"use client";

import { useEffect, useRef } from "react";

/*
  GPU particle planet.
  Every particle has a home position (planet shell, atmosphere, tilted ring, a few stray stars).
  A GPGPU simulation (two float textures: position and velocity) pulls each particle home with a spring
  and pushes it away from the cursor ray. Displaced particles heat up (violet to chartreuse) and drift back.

  Count adapts to the device: 1024 x 1024 = 1,048,576 on capable desktops, 512 x 512 = 262,144 elsewhere.
*/

const VELOCITY_SHADER = /* glsl */ `
  uniform sampler2D tHome;
  uniform vec3 uRayOrigin;
  uniform vec3 uRayDir;
  uniform float uActive;
  uniform float uRadius;
  uniform float uStrength;
  uniform float uSpring;
  uniform float uDamping;

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec3 pos = texture2D(texturePosition, uv).xyz;
    vec3 vel = texture2D(textureVelocity, uv).xyz;
    vec3 home = texture2D(tHome, uv).xyz;

    vel += (home - pos) * uSpring;

    // distance from the particle to the cursor ray
    vec3 w = pos - uRayOrigin;
    float t = dot(w, uRayDir);
    vec3 d = pos - (uRayOrigin + uRayDir * t);
    float dist = length(d);
    // ragged edge: each particle feels the cursor a little differently
    float seed = texture2D(texturePosition, uv).w;
    float r = uRadius * (0.65 + 0.7 * seed);
    float falloff = 1.0 - smoothstep(0.0, r, dist);
    falloff *= falloff;
    vec3 away = d / max(dist, 1e-4);
    vec3 swirl = normalize(cross(uRayDir, away) + 1e-4);
    vel += (away * 0.8 + swirl * 0.45) * falloff * uStrength * uActive * (0.4 + seed);

    vel *= uDamping;
    gl_FragColor = vec4(vel, 1.0);
  }
`;

const POSITION_SHADER = /* glsl */ `
  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec4 pos = texture2D(texturePosition, uv);
    vec3 vel = texture2D(textureVelocity, uv).xyz;
    gl_FragColor = vec4(pos.xyz + vel, pos.w);
  }
`;

const POINTS_VERT = /* glsl */ `
  uniform sampler2D tPos;
  uniform sampler2D tHome;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uLight;
  attribute vec2 reference;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 p = texture2D(tPos, reference);
    vec4 home = texture2D(tHome, reference);
    float kind = home.w;          // 0 planet, 1 atmosphere, 2 ring, 3 star
    float seed = p.w;

    vec4 mv = modelViewMatrix * vec4(p.xyz, 1.0);
    gl_Position = projectionMatrix * mv;

    float disp = clamp(length(p.xyz - home.xyz) * 1.2, 0.0, 1.0);

    // cold particles are ink violet; disturbed ones heat through electric violet to chartreuse
    vec3 coldDeep = vec3(0.36, 0.27, 0.92);
    vec3 coldPale = vec3(0.84, 0.81, 1.0);
    vec3 magenta  = vec3(0.70, 0.45, 1.0);
    vec3 amber    = vec3(0.80, 0.96, 0.36);

    float light = 1.0;
    if (kind < 0.5) {
      vec3 n = normalize(mat3(modelMatrix) * home.xyz);
      light = smoothstep(-0.35, 0.9, dot(n, normalize(uLight)));
    } else if (kind < 1.5) {
      light = 0.45;
    } else if (kind < 2.5) {
      light = 0.42;
    } else {
      light = 0.5;
    }

    vec3 base = mix(coldDeep, coldPale, seed * seed);
    if (kind > 1.5 && kind < 2.5) base = mix(coldDeep, coldPale, 0.35 + 0.3 * seed);
    vec3 lit = base * (0.12 + 0.95 * light);
    float heat = smoothstep(0.06, 0.6, disp);
    vec3 hot = mix(magenta, amber, smoothstep(0.35, 0.9, disp));
    vColor = mix(lit, hot * 1.1, heat * 0.85);
    vAlpha = (kind > 2.5) ? 0.6 : 1.0;

    gl_PointSize = uSize * uPixelRatio * (9.0 / -mv.z) * (kind > 2.5 ? 1.6 : 1.0) * (1.0 + disp * 0.35);
  }
`;

const POINTS_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  uniform float uIntensity;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = 1.0 - smoothstep(0.1, 0.5, d);
    gl_FragColor = vec4(vColor * a * vAlpha * uIntensity, 1.0);
  }
`;

function buildHome(size, rand) {
  const n = size * size;
  const home = new Float32Array(n * 4);
  const start = new Float32Array(n * 4);
  const R = 1.55;
  const tiltX = 0.42;
  const tiltZ = -0.28;
  const cx = Math.cos(tiltX), sx = Math.sin(tiltX);
  const cz = Math.cos(tiltZ), sz = Math.sin(tiltZ);

  for (let i = 0; i < n; i++) {
    const r = rand();
    let x, y, z, kind;
    // gaussian direction for uniform sphere points
    const gx = gauss(rand), gy = gauss(rand), gz = gauss(rand);
    const gl = Math.hypot(gx, gy, gz) || 1;

    if (r < 0.66) {
      // planet shell, slightly rough surface with banding
      const band = Math.sin((gy / gl) * 14.0) * 0.012;
      const rad = R * (1 + (rand() - 0.5) * 0.025 + band);
      x = (gx / gl) * rad; y = (gy / gl) * rad; z = (gz / gl) * rad;
      kind = 0;
    } else if (r < 0.72) {
      const rad = R * (1.03 + Math.pow(rand(), 3) * 0.35);
      x = (gx / gl) * rad; y = (gy / gl) * rad; z = (gz / gl) * rad;
      kind = 1;
    } else if (r < 0.985) {
      // ring with gaps, then tilted
      let rr = 2.05 + Math.pow(rand(), 0.8) * 1.15;
      if (rr > 2.55 && rr < 2.62) rr += 0.08; // a gap
      const a = rand() * Math.PI * 2;
      let px = Math.cos(a) * rr, py = (rand() - 0.5) * 0.025, pz = Math.sin(a) * rr;
      // rotate around X, then Z
      let ty = py * cx - pz * sx;
      let tz = py * sx + pz * cx;
      x = px * cz - ty * sz;
      y = px * sz + ty * cz;
      z = tz;
      kind = 2;
    } else {
      x = (rand() - 0.5) * 16; y = (rand() - 0.5) * 10; z = (rand() - 0.5) * 8 - 2;
      kind = 3;
    }
    const k = i * 4;
    home[k] = x; home[k + 1] = y; home[k + 2] = z; home[k + 3] = kind;

    // start scattered as dust for the intro
    const s = 4 + rand() * 6;
    start[k] = x * s * 0.6 + (rand() - 0.5) * 6;
    start[k + 1] = y * s * 0.6 + (rand() - 0.5) * 6;
    start[k + 2] = z * s * 0.4 + (rand() - 0.5) * 4;
    start[k + 3] = rand();
  }
  return { home, start };
}

function gauss(rand) {
  let u = 0, v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function ParticleField({ onReady }) {
  const wrap = useRef(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { GPUComputationRenderer } = await import("three/examples/jsm/misc/GPUComputationRenderer.js");
      if (disposed || !wrap.current) return;

      const container = wrap.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const small = window.innerWidth < 900;
      const weak = (navigator.hardwareConcurrency || 8) <= 4;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
      } catch {
        container.dataset.state = "fallback";
        return;
      }
      if (!renderer.capabilities.isWebGL2) {
        renderer.dispose();
        container.dataset.state = "fallback";
        return;
      }

      const SIZE = coarse || small || weak ? 512 : 1024;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      // simulation
      const gpu = new GPUComputationRenderer(SIZE, SIZE, renderer);
      if (coarse || /iP(hone|ad|od)/.test(navigator.userAgent)) gpu.setDataType(THREE.HalfFloatType);

      const { home, start } = buildHome(SIZE, mulberry32(2409));
      const pos0 = gpu.createTexture();
      const vel0 = gpu.createTexture();
      pos0.image.data.set(reduce ? homeWithSeed(home, start) : start);
      vel0.image.data.fill(0);

      const homeTex = new THREE.DataTexture(home, SIZE, SIZE, THREE.RGBAFormat, THREE.FloatType);
      homeTex.needsUpdate = true;

      const velVar = gpu.addVariable("textureVelocity", VELOCITY_SHADER, vel0);
      const posVar = gpu.addVariable("texturePosition", POSITION_SHADER, pos0);
      gpu.setVariableDependencies(velVar, [posVar, velVar]);
      gpu.setVariableDependencies(posVar, [posVar, velVar]);

      const vu = velVar.material.uniforms;
      vu.tHome = { value: homeTex };
      vu.uRayOrigin = { value: new THREE.Vector3() };
      vu.uRayDir = { value: new THREE.Vector3(0, 0, -1) };
      vu.uActive = { value: 0 };
      vu.uRadius = { value: 0.36 };
      vu.uStrength = { value: 0.016 };
      vu.uSpring = { value: reduce ? 0.0045 : 0.006 };
      vu.uDamping = { value: 0.935 };

      const err = gpu.init();
      if (err) {
        console.error(err);
        renderer.dispose();
        container.dataset.state = "fallback";
        return;
      }

      // points
      const n = SIZE * SIZE;
      const refs = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) {
        refs[i * 2] = ((i % SIZE) + 0.5) / SIZE;
        refs[i * 2 + 1] = (Math.floor(i / SIZE) + 0.5) / SIZE;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      geo.setAttribute("reference", new THREE.BufferAttribute(refs, 2));

      const mat = new THREE.ShaderMaterial({
        vertexShader: POINTS_VERT,
        fragmentShader: POINTS_FRAG,
        uniforms: {
          tPos: { value: null },
          tHome: { value: homeTex },
          uSize: { value: SIZE === 1024 ? 1.35 : small ? 1.3 : 2.1 },
          uPixelRatio: { value: dpr },
          uLight: { value: new THREE.Vector3(-0.6, 0.55, 0.6) },
          uIntensity: { value: SIZE === 1024 ? 0.5 : small ? 0.26 : 0.75 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geo, mat);
      points.frustumCulled = false;
      const group = new THREE.Group();
      group.add(points);
      scene.add(group);

      // layout: planet sits right of the headline on wide screens, above it on narrow ones
      function layout() {
        const w = container.clientWidth;
        const h = container.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (w >= 1080) {
          // right half, a little above centre; the claims card overlaps its lower edge
          const halfW = 2.75 * camera.aspect;
          group.position.set(halfW * 0.42, 0.55, 0);
          group.scale.setScalar(0.7);
        } else if (w >= 640) {
          group.position.set(0.9, 0.1, 0);
          group.scale.setScalar(0.62);
        } else {
          group.position.set(0.35, 0.15, 0);
          group.scale.setScalar(0.58);
        }
      }
      layout();
      const ro = new ResizeObserver(layout);
      ro.observe(container);

      // pointer → ray in the planet's local space
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2(10, 10);
      let lastMove = -1e9;
      function onMove(e) {
        const rect = container.getBoundingClientRect();
        const x = e.clientX ?? e.touches?.[0]?.clientX;
        const y = e.clientY ?? e.touches?.[0]?.clientY;
        if (x == null) return;
        if (y < rect.top || y > rect.bottom) return;
        ndc.set(((x - rect.left) / rect.width) * 2 - 1, -((y - rect.top) / rect.height) * 2 + 1);
        lastMove = performance.now();
      }
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("touchmove", onMove, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
      io.observe(container);

      const inv = new THREE.Matrix4();
      let raf = 0;
      let readyFired = false;
      const t0 = performance.now();
      let last = t0;

      function frame() {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) return;
        const now = performance.now();
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const tNow = (now - t0) / 1000;

        if (!reduce) {
          group.rotation.y += dt * 0.06;
          // intro: spring stiffens as the planet assembles
          vu.uSpring.value = tNow < 4 ? Math.min(0.02, 0.004 + tNow * 0.006) : Math.max(0.0045, vu.uSpring.value * 0.98);
        }

        const active = performance.now() - lastMove < 140 ? 1 : 0;
        vu.uActive.value += (active - vu.uActive.value) * 0.12;

        raycaster.setFromCamera(ndc, camera);
        group.updateMatrixWorld();
        inv.copy(points.matrixWorld).invert();
        const o = raycaster.ray.origin.clone().applyMatrix4(inv);
        const d = raycaster.ray.direction.clone().transformDirection(inv);
        vu.uRayOrigin.value.copy(o);
        vu.uRayDir.value.copy(d);
        vu.uRadius.value = 0.36 / group.scale.x;

        gpu.compute();
        mat.uniforms.tPos.value = gpu.getCurrentRenderTarget(posVar).texture;
        renderer.render(scene, camera);

        if (!readyFired) {
          readyFired = true;
          container.dataset.state = "ready";
          onReady?.(n);
        }
      }
      frame();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("touchmove", onMove);
        geo.dispose();
        mat.dispose();
        homeTex.dispose();
        gpu.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [onReady]);

  return <div ref={wrap} className="particles" aria-hidden="true" />;
}

function homeWithSeed(home, start) {
  const out = new Float32Array(home.length);
  for (let i = 0; i < home.length; i += 4) {
    out[i] = home[i];
    out[i + 1] = home[i + 1];
    out[i + 2] = home[i + 2];
    out[i + 3] = start[i + 3];
  }
  return out;
}
