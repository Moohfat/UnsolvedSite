import React, { useRef, useEffect } from "react";
import * as THREE from "three";

const BackgroundWeb = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 300, 900);

    const camera = new THREE.PerspectiveCamera(75, width / height, 1, 1000);
    camera.position.z = 300;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000b16, 1);
    mountRef.current.appendChild(renderer.domElement);

    // Glow circle texture
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(0,255,255,1)");
    gradient.addColorStop(0.4, "rgba(0,255,255,0.6)");
    gradient.addColorStop(1, "rgba(0,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.fill();
    const texture = new THREE.CanvasTexture(canvas);

    // Create points
    const numPoints = 180;
    const positions = new Float32Array(numPoints * 3);
    const velocities = [];

    for (let i = 0; i < numPoints; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 800;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 600;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 400;
      velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.2,
          (Math.random() - 0.5) * 0.2,
          (Math.random() - 0.5) * 0.2
        )
      );
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      map: texture,
      size: 8,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Line connections
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const lineGeometry = new THREE.BufferGeometry();
    const maxConnections = numPoints * numPoints;
    const linePositions = new Float32Array(maxConnections * 3);
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // Cursor node
    const cursor = new THREE.Vector3(0, 0, 0);
    const mouse = new THREE.Vector2(0, 0);
    document.addEventListener("mousemove", (event) => {
      mouse.x = (event.clientX / width) * 2 - 1;
      mouse.y = -(event.clientY / height) * 2 + 1;
      cursor.x = mouse.x * 400;
      cursor.y = mouse.y * 300;
    });

    // Animate
    function animate() {
      requestAnimationFrame(animate);
      const pos = geometry.attributes.position.array;
      const linePos = lineGeometry.attributes.position.array;
      let lineIndex = 0;

      for (let i = 0; i < numPoints; i++) {
        pos[i * 3] += velocities[i].x;
        pos[i * 3 + 1] += velocities[i].y;
        pos[i * 3 + 2] += velocities[i].z;

        if (Math.abs(pos[i * 3]) > 400) velocities[i].x *= -1;
        if (Math.abs(pos[i * 3 + 1]) > 300) velocities[i].y *= -1;
        if (Math.abs(pos[i * 3 + 2]) > 200) velocities[i].z *= -1;

        for (let j = i + 1; j < numPoints; j++) {
          const dx = pos[i * 3] - pos[j * 3];
          const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
          const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 120) {
            const fade = 1 - dist / 120;
            lineMaterial.opacity = fade * 0.25;
            linePos[lineIndex++] = pos[i * 3];
            linePos[lineIndex++] = pos[i * 3 + 1];
            linePos[lineIndex++] = pos[i * 3 + 2];
            linePos[lineIndex++] = pos[j * 3];
            linePos[lineIndex++] = pos[j * 3 + 1];
            linePos[lineIndex++] = pos[j * 3 + 2];
          }
        }

        // Connect cursor node
        const dx = pos[i * 3] - cursor.x;
        const dy = pos[i * 3 + 1] - cursor.y;
        const dz = pos[i * 3 + 2] - cursor.z;
        const distToCursor = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (distToCursor < 180) {
          const fade = 1 - distToCursor / 180;
          lineMaterial.opacity = fade * 0.5;
          linePos[lineIndex++] = pos[i * 3];
          linePos[lineIndex++] = pos[i * 3 + 1];
          linePos[lineIndex++] = pos[i * 3 + 2];
          linePos[lineIndex++] = cursor.x;
          linePos[lineIndex++] = cursor.y;
          linePos[lineIndex++] = cursor.z;
        }
      }

      lineGeometry.setDrawRange(0, lineIndex / 3);
      geometry.attributes.position.needsUpdate = true;
      lineGeometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    }

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mountRef.current.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        background: "radial-gradient(circle at center, #000b16 0%, #000000 100%)",
      }}
    />
  );
};

export default BackgroundWeb;
