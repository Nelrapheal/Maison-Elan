'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 1) {
      const shade = 115 + Math.floor(Math.sin(y * 0.65) * 14 + (y % 3) * 6);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 2);
  return texture;
}

export default function HeroSculptureCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    try {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return false;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container || webglUnavailable) return;

    let isSoftwareGl = false;
    try {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
        gpu
      );
    } catch {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 540;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 50);
    camera.position.set(0, 0.1, 7.25);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Warm/Cool studio contrast lighting
    const hemiLight = new THREE.HemisphereLight(0xf3efe7, 0x6f6052, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.9);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd7cfc3, 1.25);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const brushedMap = createBrushedMetalTexture();
    brushedMap.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // Composite 5-part sculptural group
    const sculptureGroup = new THREE.Group();

    const bronzeGeo = new THREE.TorusKnotGeometry(0.92, 0.2, 128, 24, 2, 3);
    const bronzeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x9a7655),
      metalness: 0.92,
      roughness: 0.26,
      clearcoat: 0.5,
      clearcoatRoughness: 0.22,
      anisotropy: 0.75,
      bumpMap: brushedMap,
      bumpScale: 0.015,
    });
    const bronzeKnot = new THREE.Mesh(bronzeGeo, bronzeMat);
    sculptureGroup.add(bronzeKnot);

    const outerRingGeo = new THREE.TorusGeometry(1.62, 0.034, 24, 96);
    const champagneMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xd5be9b),
      metalness: 0.88,
      roughness: 0.36,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, champagneMat);
    outerRing.rotation.set(Math.PI * 0.22, Math.PI * 0.14, 0);
    sculptureGroup.add(outerRing);

    const innerEllipseGeo = new THREE.TorusGeometry(1.34, 0.024, 20, 84);
    const espressoMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x3a2b23),
      metalness: 0.72,
      roughness: 0.58,
    });
    const innerEllipse = new THREE.Mesh(innerEllipseGeo, espressoMat);
    innerEllipse.rotation.set(-Math.PI * 0.32, Math.PI * 0.2, 0.4);
    innerEllipse.scale.set(1.12, 0.86, 1);
    sculptureGroup.add(innerEllipse);

    const pearlGeo = new THREE.SphereGeometry(0.15, 32, 32);
    const pearlMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xcabca9),
      metalness: 0.04,
      roughness: 0.88,
    });
    const pearlOrb = new THREE.Mesh(pearlGeo, pearlMat);
    pearlOrb.position.set(1.14, 0.84, 0.48);
    sculptureGroup.add(pearlOrb);

    const axisGeo = new THREE.CylinderGeometry(0.014, 0.014, 3.6, 16);
    const axisRod = new THREE.Mesh(axisGeo, champagneMat);
    axisRod.rotation.z = -Math.PI * 0.24;
    sculptureGroup.add(axisRod);

    scene.add(sculptureGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || 540;
      const nextH = container.clientHeight || 540;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    };

    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentRotX = 0;
    let currentRotZ = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      elapsed += delta;

      sculptureGroup.rotation.y += delta * 0.28;
      outerRing.rotation.z += delta * 0.14;
      innerEllipse.rotation.x -= delta * 0.12;
      sculptureGroup.position.y = Math.sin(elapsed * 0.9) * 0.08;

      const targetX = -pointerRef.current.y * 0.24;
      const targetZ = -pointerRef.current.x * 0.18;
      currentRotX = THREE.MathUtils.damp(currentRotX, targetX, 4.5, delta);
      currentRotZ = THREE.MathUtils.damp(currentRotZ, targetZ, 4.5, delta);
      sculptureGroup.rotation.x = currentRotX;
      sculptureGroup.rotation.z = currentRotZ;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      bronzeGeo.dispose();
      outerRingGeo.dispose();
      innerEllipseGeo.dispose();
      pearlGeo.dispose();
      axisGeo.dispose();
      bronzeMat.dispose();
      champagneMat.dispose();
      espressoMat.dispose();
      pearlMat.dispose();
      brushedMap.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        data-testid="hero-3d-fallback"
        aria-hidden="true"
        className="relative flex h-full w-full items-center justify-center"
      >
        <div className="relative h-72 w-72 rounded-full border border-[#9A7655]/50 flex items-center justify-center">
          <div className="h-56 w-56 rounded-full border border-[#D7CFC3] rotate-12 flex items-center justify-center">
            <div className="h-40 w-40 rounded-full border border-[#9A7655]/80 -rotate-12" />
          </div>
          <div className="absolute -right-2 top-12 h-5 w-5 rounded-full bg-[#9A7655]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      aria-label="Interactive sculptural bronze artwork"
      className="h-full w-full"
    />
  );
}
