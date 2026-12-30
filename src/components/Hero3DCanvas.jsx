import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js WebGL 3D Architectural Prism & Orbital Particle Field
 */
const Hero3DCanvas = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Outer Architectural Wireframe Icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xe11d48,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    mainGroup.add(outerMesh);

    // 2. Inner Glowing Architectural Octahedron Core
    const coreGeo = new THREE.OctahedronGeometry(1.18, 0);
    const coreEdges = new THREE.EdgesGeometry(coreGeo);
    const coreLineMat = new THREE.LineBasicMaterial({
      color: 0xfb7185,
      transparent: true,
      opacity: 0.55,
    });
    const coreLines = new THREE.LineSegments(coreEdges, coreLineMat);
    mainGroup.add(coreLines);

    // 3. Orbital Rings
    const ringGeo = new THREE.TorusGeometry(2.65, 0.008, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 6;
    mainGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, 0.006, 16, 120),
      new THREE.MeshBasicMaterial({
        color: 0xe11d48,
        transparent: true,
        opacity: 0.2,
      }),
    );
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -Math.PI / 5;
    mainGroup.add(ring2);

    // 4. Floating Starlight Particle Field
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xfda4af,
      size: 0.038,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Position the 3D sculpture slightly to the right on wide screens
    mainGroup.position.x = width > 960 ? 1.55 : 0;

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.9;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.9;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      mainGroup.position.x = w > 960 ? 1.55 : 0;
    };
    window.addEventListener('resize', handleResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      outerMesh.rotation.y = elapsed * 0.16;
      outerMesh.rotation.x = elapsed * 0.1;

      coreLines.rotation.y = -elapsed * 0.28;
      coreLines.rotation.z = elapsed * 0.18;

      ring1.rotation.z = elapsed * 0.22;
      ring2.rotation.z = -elapsed * 0.18;

      mainGroup.rotation.y += (mouseX - mainGroup.rotation.y) * 0.04;
      mainGroup.rotation.x += (mouseY - mainGroup.rotation.x) * 0.04;

      particles.rotation.y = elapsed * 0.03;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-85"
      aria-hidden="true"
    />
  );
};

export default Hero3DCanvas;
