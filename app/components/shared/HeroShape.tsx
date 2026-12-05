"use client";
import { useEffect, useRef } from "react";

const MODEL = "/models/cosmic-dust.glb";
const FIT = 2.2; // largest model dimension in scene units
const POSE = { x: 0.2, y: 0, z: 0 };
const SPIN = 0.18; // radians per second around the vertical axis
const REST = 0x8b8b94; // grey that reads on both light and dark themes
const HOVER = 0xa855f7; // purple

// Decorative 3D hero: an abstract swirl that turns purple on hover.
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
      import("three/examples/jsm/loaders/GLTFLoader.js"),
    ]).then(([THREE, { GLTFLoader }]) => {
      if (cancelled) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return; // no WebGL: leave the space empty rather than break the page
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
      camera.position.set(0, 0, 5);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x555566, 2.4));
      const key = new THREE.DirectionalLight(0xffffff, 1.2);
      key.position.set(-2, 3, 3);
      scene.add(key);

      // One material for every mesh, so hover recolours the whole model.
      const material = new THREE.MeshStandardMaterial({
        color: REST,
        roughness: 0.6,
        side: THREE.DoubleSide,
      });
      const geometries: InstanceType<typeof THREE.BufferGeometry>[] = [];
      const shape = new THREE.Group(); // spins; the loaded model sits centred inside
      let disposed = false;
      const pivot = new THREE.Group();
      pivot.rotation.set(POSE.x, POSE.y, POSE.z);
      pivot.add(shape);
      scene.add(pivot);

      const resize = (shouldRender = true) => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        if (shouldRender) renderer.render(scene, camera);
      };
      const resizeObserver = new ResizeObserver(() => resize(true));
      resizeObserver.observe(host);
      resize(false);

      // Spin only when motion is allowed and the canvas is on screen.
      const still = window.matchMedia("(prefers-reduced-motion: reduce)");
      let visible = true;
      let contextLost = false;
      let frame = 0;
      let last = performance.now();
      const target = new THREE.Color(REST);
      const tick = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.1);
        shape.rotation.y += SPIN * dt;
        material.color.lerp(target, Math.min(dt * 8, 1));
        last = now;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
      };
      const update = () => {
        cancelAnimationFrame(frame);
        if (contextLost) return;
        if (visible && !still.matches) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        } else {
          material.color.copy(target); // no animation loop: switch at once
          renderer.render(scene, camera);
        }
      };
      const hover = (color: number) => () => {
        target.setHex(color);
        if (still.matches) update();
      };
      const onEnter = hover(HOVER);
      const onLeave = hover(REST);
      host.addEventListener("pointerenter", onEnter);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointercancel", onLeave);
      new GLTFLoader().load(
        MODEL,
        ({ scene: model }) => {
          model.traverse((node) => {
            if (!(node instanceof THREE.Mesh)) return;
            node.material = material;
            geometries.push(node.geometry);
          });
          if (disposed) return geometries.forEach((g) => g.dispose());
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const scale = FIT / Math.max(size.x, size.y, size.z);
          model.scale.multiplyScalar(scale);
          model.position.sub(box.getCenter(new THREE.Vector3())).multiplyScalar(scale);
          shape.add(model);
          update();
        },
        undefined,
        (error) => console.error("Hero model failed to load", error)
      );
      const onContextLost = (e: Event) => {
        e.preventDefault();
        contextLost = true;
        cancelAnimationFrame(frame);
      };
      const onContextRestored = () => {
        contextLost = false;
        update();
      };
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);
      renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      });
      io.observe(host);
      still.addEventListener("change", update);
      update();

      cleanup = () => {
        disposed = true;
        cancelAnimationFrame(frame);
        io.disconnect();
        resizeObserver.disconnect();
        still.removeEventListener("change", update);
        host.removeEventListener("pointerenter", onEnter);
        host.removeEventListener("pointerleave", onLeave);
        host.removeEventListener("pointercancel", onLeave);
        renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
        renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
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
    <figure className="lg:w-[450px] w-full max-w-[450px]">
      <div
        ref={ref}
        aria-hidden="true"
        className="cursor-pointer w-full aspect-square"
      />
      {/* Required by the model's CC BY 4.0 licence. */}
      <figcaption className="text-xs text-center text-zinc-500">
        <a
          href="https://sketchfab.com/3d-models/abstract-cosmic-dust-shape-1-c22428eb9f87463f8ee902827cf6f078"
          target="_blank"
          rel="noreferrer noopener"
          className="hover:underline"
        >
          &ldquo;abstract cosmic dust shape 1&rdquo;
        </a>{" "}
        by{" "}
        <a href="https://sketchfab.com/tjabugg" target="_blank" rel="noreferrer noopener" className="hover:underline">
          tjabugg
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer noopener" className="hover:underline">
          CC BY 4.0
        </a>
        , recoloured
      </figcaption>
    </figure>
  );
}
