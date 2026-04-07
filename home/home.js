/* MicroHub - Home Page JS */
'use strict';

(function () {
  function initHomeScene() {
    const canvas = document.getElementById('globe-canvas');
    if (!canvas || canvas.dataset.homeSceneReady === 'true' || typeof THREE === 'undefined') return;

    canvas.dataset.homeSceneReady = 'true';

    const width = 500;
    const height = 500;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 2.8;

    const sphereGeo = new THREE.SphereGeometry(1, 32, 32);
    const wireframe = new THREE.WireframeGeometry(sphereGeo);
    const wireMat = new THREE.LineBasicMaterial({ color: 0x0D9488, opacity: 0.18, transparent: true });
    const globe = new THREE.LineSegments(wireframe, wireMat);
    scene.add(globe);

    const dotsGeo = new THREE.BufferGeometry();
    const dotPositions = [];
    for (let index = 0; index < 800; index += 1) {
      const phi = Math.acos(-1 + (2 * index) / 800);
      const theta = Math.sqrt(800 * Math.PI) * phi;
      const radius = 1.005;
      dotPositions.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );
    }
    dotsGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPositions, 3));
    const dotsMat = new THREE.PointsMaterial({ color: 0x14B8A6, size: 0.018, sizeAttenuation: true });
    const dots = new THREE.Points(dotsGeo, dotsMat);
    scene.add(dots);

    const ring1Geo = new THREE.TorusGeometry(1.25, 0.003, 8, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x0D9488, opacity: 0.5, transparent: true });
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1);
    ring1.rotation.x = Math.PI / 2.5;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.4, 0.002, 8, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x14B8A6, opacity: 0.3, transparent: true });
    const ring2 = new THREE.Mesh(ring2Geo, ringMat2);
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.z = Math.PI / 6;
    scene.add(ring2);

    const sat1Geo = new THREE.SphereGeometry(0.025, 8, 8);
    const sat1Mat = new THREE.MeshBasicMaterial({ color: 0x14B8A6 });
    const sat1 = new THREE.Mesh(sat1Geo, sat1Mat);
    const sat1Pivot = new THREE.Object3D();
    sat1.position.x = 1.25;
    sat1Pivot.add(sat1);
    sat1Pivot.rotation.x = Math.PI / 2.5;
    scene.add(sat1Pivot);

    const sat2Geo = new THREE.SphereGeometry(0.02, 8, 8);
    const sat2Mat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
    const sat2 = new THREE.Mesh(sat2Geo, sat2Mat);
    const sat2Pivot = new THREE.Object3D();
    sat2.position.x = 1.4;
    sat2Pivot.add(sat2);
    sat2Pivot.rotation.y = Math.PI / 3;
    sat2Pivot.rotation.z = Math.PI / 6;
    scene.add(sat2Pivot);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    let mouseX = 0;
    let mouseY = 0;
    let orbitDriftX = 0;
    let orbitDriftY = 0;
    let autoRotationY = 0;
    document.addEventListener('mousemove', (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 0.4;
    });

    let animationId;
    function animate() {
      animationId = requestAnimationFrame(animate);
      autoRotationY += 0.004;
      orbitDriftY += (mouseX * 0.35 - orbitDriftY) * 0.04;
      orbitDriftX += ((-mouseY) * 0.25 - orbitDriftX) * 0.04;

      globe.rotation.y = autoRotationY + orbitDriftY;
      globe.rotation.x = orbitDriftX + Math.sin(autoRotationY * 0.45) * 0.04;
      dots.rotation.y = globe.rotation.y;
      dots.rotation.x = globe.rotation.x;
      ring1.rotation.z += 0.004;
      ring2.rotation.z -= 0.003;
      sat1Pivot.rotation.z += 0.018;
      sat2Pivot.rotation.z -= 0.012;

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('beforeunload', () => cancelAnimationFrame(animationId));

    const bgCanvas = document.getElementById('hero-canvas');
    if (bgCanvas) {
      const bgRenderer = new THREE.WebGLRenderer({ canvas: bgCanvas, antialias: false, alpha: true });
      bgRenderer.setPixelRatio(1);
      bgRenderer.setSize(window.innerWidth, window.innerHeight);
      bgRenderer.setClearColor(0x000000, 0);

      const bgScene = new THREE.Scene();
      const bgCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
      bgCamera.position.z = 5;

      const starGeo = new THREE.BufferGeometry();
      const starPositions = [];
      for (let index = 0; index < 1200; index += 1) {
        starPositions.push(
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 30
        );
      }
      starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
      const starMat = new THREE.PointsMaterial({ color: 0x14B8A6, size: 0.04, sizeAttenuation: true, opacity: 0.6, transparent: true });
      bgScene.add(new THREE.Points(starGeo, starMat));

      function animateBackground() {
        requestAnimationFrame(animateBackground);
        bgScene.rotation.y += 0.0003;
        bgRenderer.render(bgScene, bgCamera);
      }
      animateBackground();

      window.addEventListener('resize', () => {
        bgRenderer.setSize(window.innerWidth, window.innerHeight);
        bgCamera.aspect = window.innerWidth / window.innerHeight;
        bgCamera.updateProjectionMatrix();
      });
    }
  }

  function initHeroOrbit() {
    const stage = document.querySelector('.hero-visual-stage');
    if (!stage || stage.dataset.heroOrbitReady === 'true') return;

    stage.dataset.heroOrbitReady = 'true';

    const revealOrbit = () => {
      stage.classList.add('is-settled');
    };

    if (window.innerWidth < 992 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealOrbit();
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      revealOrbit();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealOrbit();
        observer.disconnect();
      });
    }, { threshold: 0.25 });

    observer.observe(stage);
  }

  function boot() {
    initHomeScene();
    initHeroOrbit();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  document.addEventListener('microhub:fragments-loaded', boot);
})();
