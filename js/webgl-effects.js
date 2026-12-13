// ============================================================
// TREE HOVER — Effets WebGL réels (Three.js + GLSL)
// Dépendance : Three.js chargé via CDN dans index.html
// ============================================================

const WebGLEffects = (() => {
    'use strict';
    // Sécurité : si THREE n'est pas chargé, on affiche une erreur propre
    if (typeof THREE === 'undefined') {
        console.error("Three.js n'est pas chargé ! Vérifiez la balise <script> dans index.html.");
        return;
    }

    // ─── Shaders communs ───
    const VERTEX_SHADER = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

    const NOISE_GLSL = `
    // Bruit procédural simple (hash + smoothstep)
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }
  `;

    // ─── Gestion des instances (cleanup) ───
    const activeInstances = new Map(); // tileElement -> { renderer, scene, ... }

    const cleanup = (tileEl) => {
        const inst = activeInstances.get(tileEl);
        if (!inst) return;

        if (inst.animationId) cancelAnimationFrame(inst.animationId);

        if (inst.renderer) {
            inst.renderer.dispose();
            // Force la perte du contexte WebGL pour libérer immédiatement la mémoire
            if (inst.renderer.forceContextLoss) {
                inst.renderer.forceContextLoss();
            }
            inst.renderer.domElement.remove();
        }

        inst.scene?.traverse(obj => {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
                if (obj.material.map) obj.material.map.dispose();
                obj.material.dispose();
            }
        });

        activeInstances.delete(tileEl);
        // Retire l'attribut jsBound du canvas ou de l'image si besoin
        tileEl.removeAttribute('data-js-bound');
    };

    // ─── Initialisation générique ───
    const initEffect = (tileEl, imageUrl, effectId, fragmentShader, extraUniforms = {}, onSetup) => {
        cleanup(tileEl);

        // Remplace l'img par un canvas
        const img = tileEl.querySelector('.demo-image');
        if (!img) return;
        img.style.display = 'none';

        const canvas = document.createElement('canvas');
        canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
        tileEl.insertBefore(canvas, tileEl.firstChild);

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);

        const textureLoader = new THREE.TextureLoader();
        const texture = textureLoader.load(imageUrl,
            undefined,
            undefined,
            (err) => {
                console.warn("Image WebGL non chargée, fallback activé.");
                tileEl.classList.add('webgl-fallback');
            }
        );
        texture.minFilter = THREE.LinearFilter;

        const uniforms = {
            uTexture: { value: texture },
            uTime: { value: 0 },
            uMouse: { value: new THREE.Vector2(0.5, 0.5) },
            uHover: { value: 0 },
            uResolution: { value: new THREE.Vector2(1, 1) },
            ...extraUniforms
        };

        const material = new THREE.ShaderMaterial({
            vertexShader: VERTEX_SHADER,
            fragmentShader,
            uniforms,
            transparent: true
        });

        const geometry = new THREE.PlaneGeometry(2, 2);
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        // Adapter la caméra pour que le plan remplisse le canvas
        const resize = () => {
            const w = tileEl.clientWidth;
            const h = tileEl.clientHeight;
            renderer.setSize(w, h, false);
            uniforms.uResolution.value.set(w, h);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(tileEl);

        // Interactions souris
        const onMove = (e) => {
            const r = tileEl.getBoundingClientRect();
            uniforms.uMouse.value.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
            uniforms.uHover.value = 1;
        };
        const onLeave = () => { uniforms.uHover.value = 0; };
        tileEl.addEventListener('mousemove', onMove);
        tileEl.addEventListener('mouseleave', onLeave);

        // Hook optionnel (ex: particules, setup spécifique)
        let customUpdate = null;
        if (onSetup) customUpdate = onSetup({ renderer, scene, camera, uniforms, mesh, geometry });

        // Boucle de rendu
        const startTime = performance.now();
        const loop = () => {
            const t = (performance.now() - startTime) / 1000;
            uniforms.uTime.value = t;
            if (customUpdate) customUpdate(t);
            renderer.render(scene, camera);
            const inst = activeInstances.get(tileEl);
            if (inst) inst.animationId = requestAnimationFrame(loop);
        };

        activeInstances.set(tileEl, { renderer, scene, camera, uniforms, animationId: null, ro });
        loop();
    };

    // ============================================================
    // EFFET 1 — FLUID SIMULATION (simplifié : champ de vélocité bruité)
    // ============================================================
    const FRAG_FLUID = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;
    ${NOISE_GLSL}

    void main() {
      // Champ de vélocité basé sur bruit + attraction souris
      vec2 flow = vec2(
        noise(vUv * 3.0 + uTime * 0.3),
        noise(vUv * 3.0 - uTime * 0.3 + 10.0)
      ) - 0.5;

      // Influence de la souris
      vec2 toMouse = uMouse - vUv;
      float dist = length(toMouse);
      flow += toMouse * smoothstep(0.4, 0.0, dist) * 1.5 * uHover;

      // Distorsion des UV
      vec2 distortedUv = vUv + flow * (0.02 + 0.04 * uHover);

      // Rendu avec une légère aberration
      vec3 col = texture2D(uTexture, distortedUv).rgb;
      col.r = texture2D(uTexture, distortedUv + flow * 0.01).r;
      col.b = texture2D(uTexture, distortedUv - flow * 0.01).b;

      // Voile vert léger au survol
      col = mix(col, col * vec3(0.8, 1.0, 0.85), uHover * 0.3);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

    // ============================================================
    // EFFET 2 — WATER RIPPLE (équation d'onde simplifiée)
    // ============================================================
    const FRAG_RIPPLE = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;

    void main() {
      vec2 uv = vUv;
      float ripple = 0.0;

      // Onde concentrique autour de la souris
      vec2 toMouse = uv - uMouse;
      float d = length(toMouse);
      ripple += sin(d * 40.0 - uTime * 8.0) * exp(-d * 5.0) * 0.03 * uHover;

      // Onde secondaire décalée
      ripple += sin(d * 25.0 - uTime * 5.0) * exp(-d * 3.0) * 0.02 * uHover;

      // Décalage des UV
      vec2 dir = normalize(toMouse + 0.0001);
      vec2 distorted = uv + dir * ripple;

      // Échantillonnage avec une légère réfraction
      vec3 col = texture2D(uTexture, distorted).rgb;
      // Reflet spéculaire simulé
      float spec = pow(max(ripple * 15.0, 0.0), 2.0);
      col += vec3(spec * 0.4);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

    // ============================================================
    // EFFET 3 — DISPLACEMENT MAP (bruit procédural)
    // ============================================================
    const FRAG_DISPLACE = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;
    ${NOISE_GLSL}

    void main() {
      // Carte de déplacement basée sur bruit
      float dispX = noise(vUv * 5.0 + uTime * 0.5);
      float dispY = noise(vUv * 5.0 + 100.0 + uTime * 0.5);

      // Intensité liée à la souris
      vec2 toMouse = uMouse - vUv;
      float dist = length(toMouse);
      float mouseInfluence = smoothstep(0.5, 0.0, dist) * uHover;

      vec2 offset = vec2(dispX - 0.5, dispY - 0.5) * (0.05 + mouseInfluence * 0.1);

      vec3 col = texture2D(uTexture, vUv + offset).rgb;
      gl_FragColor = vec4(col, 1.0);
    }
  `;

    // ============================================================
    // EFFET 4 — PARTICLE IMAGE (points avec texture)
    // ============================================================
    const FRAG_PARTICLE = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;
    ${NOISE_GLSL}

    void main() {
      // Cible : image
      vec3 imageCol = texture2D(uTexture, vUv).rgb;

      // État "particules" : bruit + dispersion
      vec2 particleUv = vUv + vec2(
        noise(vUv * 8.0 + uTime * 0.8) - 0.5,
        noise(vUv * 8.0 - uTime * 0.8 + 50.0) - 0.5
      ) * 0.08;

      vec3 particleCol = texture2D(uTexture, particleUv).rgb;

      // Mix basé sur le survol : 0 = image nette, 1 = particules
      float p = uHover * (0.6 + 0.4 * sin(uTime * 3.0 + vUv.x * 10.0));
      vec3 col = mix(imageCol, particleCol, p);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

    // ============================================================
    // EFFET 5 — IMAGE DISSOLVE (seuil + bruit)
    // ============================================================
    const FRAG_DISSOLVE = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;
    ${NOISE_GLSL}

    void main() {
      vec3 col = texture2D(uTexture, vUv).rgb;

      // Bruit animé
      float n = noise(vUv * 10.0 + uTime * 0.2);

      // Seuil de dissolution piloté par le survol
      float threshold = mix(0.0, 1.2, uHover);
      float dissolve = smoothstep(threshold - 0.15, threshold + 0.15, n);

      // Couleur de dissolution : vert foncé
      vec3 dissolveColor = vec3(0.1, 0.25, 0.12);
      col = mix(col, dissolveColor, (1.0 - dissolve) * uHover);

      // Légère transparence sur les zones dissoutes
      float alpha = 1.0 - (1.0 - dissolve) * uHover * 0.7;

      gl_FragColor = vec4(col, alpha);
    }
  `;

    // ============================================================
    // EFFET 6 — IMAGE MORPHING (interpolation entre 2 textures)
    // ============================================================
    const FRAG_MORPH = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform sampler2D uTexture2;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;
    ${NOISE_GLSL}

    void main() {
      vec3 colA = texture2D(uTexture, vUv).rgb;
      vec3 colB = texture2D(uTexture2, vUv).rgb;

      // Bruit pour un morphing organique
      float n = noise(vUv * 6.0 + uTime * 0.3);
      float mixFactor = smoothstep(0.0, 1.0, uHover + n * 0.3 - 0.15);

      vec3 col = mix(colA, colB, mixFactor);

      // Petite distorsion pendant la transition
      vec2 distUv = vUv + vec2(n - 0.5) * 0.02 * uHover * (1.0 - uHover) * 4.0;
      col = mix(col, texture2D(uTexture, distUv).rgb, 0.2 * uHover * (1.0 - uHover));

      gl_FragColor = vec4(col, 1.0);
    }
  `;

    // ============================================================
    // EFFET 7 — RGB SHADER (séparation des canaux)
    // ============================================================
    const FRAG_RGB = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;

    void main() {
      // Décalage animé
      float shift = uHover * (0.01 + 0.02 * sin(uTime * 5.0));

      // Décalage horizontal + vertical léger
      vec2 offsetR = vec2(shift, shift * 0.5);
      vec2 offsetB = vec2(-shift, -shift * 0.5);

      float r = texture2D(uTexture, vUv + offsetR).r;
      float g = texture2D(uTexture, vUv).g;
      float b = texture2D(uTexture, vUv + offsetB).b;

      gl_FragColor = vec4(r, g, b, 1.0);
    }
  `;

    // ============================================================
    // EFFET 8 — 3D IMAGE PLANE (rotation perspective)
    // ============================================================
    const FRAG_PLANE3D = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;

    void main() {
      // Perspective simulée via UV
      vec2 uv = vUv;

      // Inclinaison basée sur la souris
      float tiltX = (uMouse.y - 0.5) * 0.15 * uHover;
      float tiltY = (uMouse.x - 0.5) * 0.15 * uHover;

      // Décalage de perspective
      uv += vec2(tiltY, tiltX) * uv.y;

      vec3 col = texture2D(uTexture, uv).rgb;

      // Ombre dynamique
      float shadow = smoothstep(0.0, 1.0, uHover) * 0.3;
      col *= (1.0 - shadow * (1.0 - uv.y));

      gl_FragColor = vec4(col, 1.0);
    }
  `;

    // ============================================================
    // EFFET 9 — SHADER TRANSITION (transition distordue)
    // ============================================================
    const FRAG_TRANSITION = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform sampler2D uTexture2;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;
    ${NOISE_GLSL}

    void main() {
      // Progression de la transition
      float progress = uHover;

      // Distorsion basée sur le bruit
      float n = noise(vUv * 4.0 + uTime * 0.5);
      vec2 distortedUv = vUv + vec2(n - 0.5) * 0.1 * sin(progress * 3.14159);

      vec3 colA = texture2D(uTexture, distortedUv).rgb;
      vec3 colB = texture2D(uTexture2, distortedUv).rgb;

      vec3 col = mix(colA, colB, progress);

      // Bord de transition lumineux
      float edge = smoothstep(0.4, 0.5, progress) * (1.0 - smoothstep(0.5, 0.6, progress));
      col += vec3(edge * 0.3);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

    // ============================================================
    // DISPATCHER
    // ============================================================
    const EFFECT_MAP = {
        'fluid-simulation': { frag: FRAG_FLUID, extra: {} },
        'water-ripple': { frag: FRAG_RIPPLE, extra: {} },
        'displacement-map': { frag: FRAG_DISPLACE, extra: {} },
        'particle-image': { frag: FRAG_PARTICLE, extra: {} },
        'image-dissolve': { frag: FRAG_DISSOLVE, extra: {} },
        'image-morphing': { frag: FRAG_MORPH, extra: { uTexture2: { value: null } } },
        'rgb-shader': { frag: FRAG_RGB, extra: {} },
        '3d-image-plane': { frag: FRAG_PLANE3D, extra: {} },
        'shader-transition': { frag: FRAG_TRANSITION, extra: { uTexture2: { value: null } } }
    };

    const WEBGL_EFFECT_IDS = Object.keys(EFFECT_MAP);

    const mount = (tileEl, effectId, imageUrl, swapUrl) => {
        const entry = EFFECT_MAP[effectId];
        if (!entry) return;

        // Pour les effets à 2 textures, on charge la seconde après init
        let tex2 = entry.extra.uTexture2;

        initEffect(tileEl, imageUrl, effectId, entry.frag, entry.extra, (ctx) => {
            if (tex2 && swapUrl) {
                new THREE.TextureLoader().load(swapUrl, (t) => {
                    t.minFilter = THREE.LinearFilter;
                    ctx.uniforms.uTexture2.value = t;
                });
            }
            return null;
        });
    };

    return { mount, cleanup, WEBGL_EFFECT_IDS, EFFECT_MAP };
})();