"use client";
import { useEffect, useRef } from "react";
import { LOOP, segmentBoxes } from "@/app/assets/3d/loop";

const BAR = 0.2; // bar thickness relative to the unit loop
const POSE = { x: 0.6, y: -0.8, z: 0 }; // matches the reference picture's layout
const SPIN = 0.18; // radians per second around the vertical axis

// Decorative 3D hero: matte white interlocking frames, lavender-tinted shadows.
export default function HeroShape() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let cleanup = () => {};
    let cancelled = false;

    // Load three.js after first paint, in its own chunk.
    Promise.all([
      import("three"),
      import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
    ]).then(([THREE, { RoundedBoxGeometry }]) => {
      if (cancelled) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return; // no WebGL: leave the space empty rather than break the page
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
      camera.position.set(0, 0, 4.4);

      scene.add(new THREE.HemisphereLight(0xffffff, 0xc4b0ee, 0.7));
      const key = new THREE.DirectionalLight(0xffffff, 3.2);
      key.position.set(-2, 3, 3);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.radius = 6;
      key.shadow.bias = -0.0005;
      Object.assign(key.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2 });
      scene.add(key);

      const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
      const geometries: InstanceType<typeof RoundedBoxGeometry>[] = [];
      const shape = new THREE.Group();
      for (const { center, size } of segmentBoxes(LOOP, BAR)) {
        const geometry = new RoundedBoxGeometry(size[0], size[1], size[2], 3, BAR * 0.12);
        geometries.push(geometry);
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(center[0] - 0.5, center[1] - 0.5, center[2] - 0.5);
        mesh.castShadow = mesh.receiveShadow = true;
        shape.add(mesh);
      }
      const pivot = new THREE.Group();
      pivot.rotation.set(POSE.x, POSE.y, POSE.z);
      pivot.add(shape);
      scene.add(pivot);

      const resize = () => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      resize();

      // Spin only when motion is allowed and the canvas is on screen.
      const still = window.matchMedia("(prefers-reduced-motion: reduce)");
      let visible = true;
      let frame = 0;
      let last = performance.now();
      const tick = (now: number) => {
        shape.rotation.y += SPIN * Math.min((now - last) / 1000, 0.1);
        last = now;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
      };
      const update = () => {
        cancelAnimationFrame(frame);
        if (visible && !still.matches) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        } else {
          renderer.render(scene, camera);
        }
      };
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      });
      io.observe(host);
      still.addEventListener("change", update);
      update();

      cleanup = () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        resizeObserver.disconnect();
        still.removeEventListener("change", update);
        geometries.forEach((g) => g.dispose());
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="lg:w-[450px] w-full max-w-[450px] aspect-square"
    />
  );
}
