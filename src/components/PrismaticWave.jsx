import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
  attribute vec3 position;

  void main() {
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;

  uniform vec2 resolution;
  uniform float time;
  uniform float xScale;
  uniform float yScale;
  uniform float distortion;

  void main() {
    vec2 p = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);

    float d = length(p) * distortion;

    float rx = p.x * (1.0 + d);
    float gx = p.x;
    float bx = p.x * (1.0 - d);

    float verticalOffset = 0.22;
    float r = 0.034 / abs((p.y - verticalOffset) + sin((rx + time) * xScale) * yScale);
    float g = 0.034 / abs((p.y - verticalOffset) + sin((gx + time) * xScale) * yScale);
    float b = 0.034 / abs((p.y - verticalOffset) + sin((bx + time) * xScale) * yScale);

    vec3 color = vec3(r, g, b) * 0.72;
    color = mix(color, vec3(dot(color, vec3(0.28, 0.44, 0.28))), 0.16);
    float alpha = clamp(max(max(r, g), b) * 0.28, 0.0, 0.58);

    gl_FragColor = vec4(color, alpha);
  }
`;

export default function PrismaticWave() {
  const canvasRef = useRef(null);
  const sceneRef = useRef({
    scene: null,
    camera: null,
    renderer: null,
    mesh: null,
    uniforms: null,
    animationId: null,
  });

  useEffect(() => {
    if (!canvasRef.current) {
      return undefined;
    }

    const canvas = canvasRef.current;
    const refs = sceneRef.current;

    const handleResize = () => {
      if (!refs.renderer || !refs.uniforms) {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(rect.width * pixelRatio));
      const height = Math.max(1, Math.floor(rect.height * pixelRatio));

      refs.renderer.setPixelRatio(pixelRatio);
      refs.renderer.setSize(rect.width, rect.height, false);
      refs.uniforms.resolution.value.set(width, height);
    };

    refs.scene = new THREE.Scene();
    refs.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      depth: false,
      premultipliedAlpha: false,
    });
    refs.renderer.setClearColor(0x000000, 0);

    refs.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    refs.uniforms = {
      resolution: { value: new THREE.Vector2(1, 1) },
      time: { value: 0.0 },
      xScale: { value: 1.0 },
      yScale: { value: 0.42 },
      distortion: { value: 0.035 },
    };

    const position = [
      -1.0, -1.0, 0.0,
      1.0, -1.0, 0.0,
      -1.0, 1.0, 0.0,
      1.0, -1.0, 0.0,
      -1.0, 1.0, 0.0,
      1.0, 1.0, 0.0,
    ];

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(position), 3));

    const material = new THREE.RawShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: refs.uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });

    refs.mesh = new THREE.Mesh(geometry, material);
    refs.scene.add(refs.mesh);

    const animate = () => {
      if (refs.uniforms) {
        refs.uniforms.time.value += 0.0045;
      }

      if (refs.renderer && refs.scene && refs.camera) {
        refs.renderer.render(refs.scene, refs.camera);
      }

      refs.animationId = requestAnimationFrame(animate);
    };

    handleResize();
    animate();
    window.addEventListener("resize", handleResize);

    return () => {
      if (refs.animationId) {
        cancelAnimationFrame(refs.animationId);
      }

      window.removeEventListener("resize", handleResize);

      if (refs.mesh) {
        refs.scene?.remove(refs.mesh);
        refs.mesh.geometry.dispose();
        refs.mesh.material.dispose();
      }

      refs.renderer?.dispose();
      refs.scene = null;
      refs.camera = null;
      refs.renderer = null;
      refs.mesh = null;
      refs.uniforms = null;
      refs.animationId = null;
    };
  }, []);

  return <canvas ref={canvasRef} className="nxs-prismatic-wave" aria-hidden="true" />;
}
