import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CONFIG = {
  heroParticleCount: 250000,
  heroText: 'BACKLINKS',
  colors: { accent: '#ff0055', accent2: '#00f0ff', bg: '#0a0a0f' },
};

export default function HeroCanvas() {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = canvas.closest('.hero');
    heroRef.current = heroEl;
    if (!canvas) return;

    const state = { mouse: { x: 0, y: 0 }, isVisible: true };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x0a0a0f, 1);

    const textCanvas = document.createElement('canvas');
    const textCtx = textCanvas.getContext('2d');
    const textSize = 512;
    textCanvas.width = textSize;
    textCanvas.height = textSize;

    textCtx.fillStyle = '#000000';
    textCtx.fillRect(0, 0, textSize, textSize);
    textCtx.fillStyle = CONFIG.colors.accent;
    textCtx.textAlign = 'center';
    textCtx.textBaseline = 'middle';

    let fontSize = 120;
    const maxWidth = textSize * 0.88;
    textCtx.font = `bold ${fontSize}px "Space Grotesk", sans-serif`;
    while (textCtx.measureText(CONFIG.heroText).width > maxWidth && fontSize > 10) {
      fontSize -= 2;
      textCtx.font = `bold ${fontSize}px "Space Grotesk", sans-serif`;
    }

    textCtx.fillText(CONFIG.heroText, textSize / 2, textSize / 2);

    const particleCount = CONFIG.heroParticleCount;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const randomOffsets = new Float32Array(particleCount);

    const color1 = new THREE.Color(CONFIG.colors.accent);
    const color2 = new THREE.Color(CONFIG.colors.accent2);

    const imageData = textCtx.getImageData(0, 0, textSize, textSize);
    const pixels = imageData.data;

    let pIndex = 0;
    for (let i = 0; i < particleCount; i++) {
      let attempts = 0;
      let found = false;
      while (attempts < 50 && !found) {
        const x = Math.floor(Math.random() * textSize);
        const y = Math.floor(Math.random() * textSize);
        const pixelIndex = (y * textSize + x) * 4;

        if (pixels[pixelIndex] > 100) {
          const px = (x / textSize - 0.5) * 50;
          const py = (0.5 - y / textSize) * 50;

          positions[pIndex * 3] = px;
          positions[pIndex * 3 + 1] = py;
          positions[pIndex * 3 + 2] = 0;

          originalPositions[pIndex * 3] = px;
          originalPositions[pIndex * 3 + 1] = py;
          originalPositions[pIndex * 3 + 2] = 0;

          const mixFactor = Math.random();
          const c = color1.clone().lerp(color2, mixFactor);
          colors[pIndex * 3] = c.r;
          colors[pIndex * 3 + 1] = c.g;
          colors[pIndex * 3 + 2] = c.b;

          randomOffsets[pIndex] = Math.random() * Math.PI * 2;

          found = true;
          pIndex++;
        }
        attempts++;
      }
    }

    const actualCount = pIndex;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions.slice(0, actualCount * 3), 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors.slice(0, actualCount * 3), 3));

    const material = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const ambientGeometry = new THREE.BufferGeometry();
    const ambientCount = 2000;
    const ambientPositions = new Float32Array(ambientCount * 3);
    const ambientColors = new Float32Array(ambientCount * 3);

    for (let i = 0; i < ambientCount; i++) {
      ambientPositions[i * 3] = (Math.random() - 0.5) * 80;
      ambientPositions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      ambientPositions[i * 3 + 2] = (Math.random() - 0.5) * 40;

      const isCyan = Math.random() > 0.5;
      const c = isCyan ? color2 : color1;
      ambientColors[i * 3] = c.r;
      ambientColors[i * 3 + 1] = c.g;
      ambientColors[i * 3 + 2] = c.b;
    }

    ambientGeometry.setAttribute('position', new THREE.BufferAttribute(ambientPositions, 3));
    ambientGeometry.setAttribute('color', new THREE.BufferAttribute(ambientColors, 3));

    const ambientMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const ambientParticles = new THREE.Points(ambientGeometry, ambientMaterial);
    scene.add(ambientParticles);

    const handleMouseMove = (e) => {
      state.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      state.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleClick = () => {
      const posArray = geometry.attributes.position.array;
      for (let i = 0; i < actualCount; i++) {
        const idx = i * 3;
        const dx = posArray[idx] - state.mouse.x * 25;
        const dy = posArray[idx + 1] - state.mouse.y * 25;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 10) {
          const force = (10 - dist) / 10;
          posArray[idx] += (Math.random() - 0.5) * force * 5;
          posArray[idx + 1] += (Math.random() - 0.5) * force * 5;
          posArray[idx + 2] += Math.random() * force * 3;
        }
      }
      geometry.attributes.position.needsUpdate = true;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleClick);

    let animationId;
    const clock = new THREE.Clock();

    function animate() {
      animationId = requestAnimationFrame(animate);
      if (!state.isVisible) return;

      const time = clock.getElapsedTime();
      const posArray = geometry.attributes.position.array;

      for (let i = 0; i < actualCount; i++) {
        const idx = i * 3;
        const origX = originalPositions[idx];
        const origY = originalPositions[idx + 1];
        const origZ = originalPositions[idx + 2];

        const floatX = Math.sin(time * 0.5 + randomOffsets[i]) * 0.3;
        const floatY = Math.cos(time * 0.7 + randomOffsets[i]) * 0.2;

        const mouseWorldX = state.mouse.x * 25;
        const mouseWorldY = state.mouse.y * 20;
        const dx = posArray[idx] - mouseWorldX;
        const dy = posArray[idx + 1] - mouseWorldY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let repelX = 0, repelY = 0, repelZ = 0;
        if (dist < 8 && dist > 0) {
          const force = (8 - dist) / 8;
          repelX = (dx / dist) * force * 2;
          repelY = (dy / dist) * force * 2;
          repelZ = force * 1.5;
        }

        posArray[idx] += (origX + floatX - posArray[idx]) * 0.05 + repelX * 0.1;
        posArray[idx + 1] += (origY + floatY - posArray[idx + 1]) * 0.05 + repelY * 0.1;
        posArray[idx + 2] += (origZ - posArray[idx + 2]) * 0.05 + repelZ * 0.1;
      }

      geometry.attributes.position.needsUpdate = true;

      ambientParticles.rotation.y = time * 0.05;
      ambientParticles.rotation.x = Math.sin(time * 0.03) * 0.1;
      particles.rotation.y = Math.sin(time * 0.1) * 0.02;

      renderer.render(scene, camera);
    }
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          state.isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );
    if (heroEl) observer.observe(heroEl);

    return () => {
      cancelAnimationFrame(animationId);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      ambientGeometry.dispose();
      ambientMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas id="hero-3d-canvas" ref={canvasRef}></canvas>;
}
