import { useEffect, useRef, memo } from 'react';
import * as THREE from 'three';
import { Box } from '@mui/material';

interface ThreePlayerProps {
  padding: number;
  rounding: number;
  isPlaying: boolean;
  currentTimeRef: React.MutableRefObject<number>;
  videoRef: React.MutableRefObject<HTMLVideoElement | null>;
  onDurationReady: (duration: number) => void;
}

/**
 * ThreePlayer — self-contained, reusable Three.js canvas compositor.
 *
 * Place assets in /public/assets/:
 *   background.jpg  → full-scene background plane
 *   video.mp4       → centered video plane composited on top
 *
 * All dynamic prop changes (padding, rounding, isPlaying) are read via refs
 * inside the RAF loop — no re-mount ever needed.
 */
const ThreePlayer = memo(({
  padding,
  rounding,
  isPlaying,
  currentTimeRef,
  videoRef,
  onDurationReady,
}: ThreePlayerProps) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const paddingRef = useRef(padding);
  const roundingRef = useRef(rounding);
  const isPlayingRef = useRef(isPlaying);

  // Sync refs on every render so RAF loop always has latest values
  paddingRef.current = padding;
  roundingRef.current = rounding;
  isPlayingRef.current = isPlaying;

  // Drive video play/pause imperatively
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isPlaying) {
      v.play().catch(() => {
        // Autoplay blocked — user must interact first; RAF engine handles currentTime
      });
    } else {
      v.pause();
    }
  }, [isPlaying, videoRef]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const W = el.clientWidth || 800;
    const H = el.clientHeight || 500;

    // ── Renderer ────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x0d0f14, 1);
    el.appendChild(renderer.domElement);

    // ── Scene + Camera ───────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.1, 100);
    camera.position.z = 10;

    // ── Background Image ─────────────────────────────────────────────────────
    const textureLoader = new THREE.TextureLoader();
    const bgTex = textureLoader.load('/assets/background.jpg');
    bgTex.colorSpace = THREE.SRGBColorSpace;

    const bgGeo = new THREE.PlaneGeometry(W, H);
    const bgMat = new THREE.MeshBasicMaterial({ map: bgTex });
    const bgMesh = new THREE.Mesh(bgGeo, bgMat);
    bgMesh.position.z = 0;
    scene.add(bgMesh);

    // ── Video Element ────────────────────────────────────────────────────────
    const video = document.createElement('video');
    video.src = '/assets/video.mp4';
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.preload = 'auto';
    // Do NOT set video.muted here — let user hear audio
    videoRef.current = video;

    video.addEventListener('loadedmetadata', () => {
      onDurationReady(video.duration);
    });

    // ── Video Texture ────────────────────────────────────────────────────────
    const vidTex = new THREE.VideoTexture(video);
    vidTex.colorSpace = THREE.SRGBColorSpace;
    vidTex.minFilter = THREE.LinearFilter;
    vidTex.magFilter = THREE.LinearFilter;

    // ── Rounded corner mask ──────────────────────────────────────────────────
    // We draw a rounded rect into a canvas and use it as an alpha mask
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = 512;
    maskCanvas.height = 512;
    const maskCtx = maskCanvas.getContext('2d')!;
    const maskTex = new THREE.CanvasTexture(maskCanvas);

    const drawMask = (r: number) => {
      maskCtx.clearRect(0, 0, 512, 512);
      maskCtx.fillStyle = 'white';
      maskCtx.beginPath();
      // r comes in as 0–32 design units; scale to canvas coords
      maskCtx.roundRect(0, 0, 512, 512, (r / 32) * 80);
      maskCtx.fill();
      maskTex.needsUpdate = true;
    };

    drawMask(roundingRef.current);

    const getVideoDims = (w: number, h: number) => {
      const vw = Math.min(w * 0.62, 580);
      const vh = vw * 0.5625; // lock to 16:9
      return { vw, vh };
    };

    const { vw, vh } = getVideoDims(W, H);
    const vidGeo = new THREE.PlaneGeometry(vw, vh);
    const vidMat = new THREE.MeshBasicMaterial({
      map: vidTex,
      alphaMap: maskTex,
      transparent: true,
    });
    const vidMesh = new THREE.Mesh(vidGeo, vidMat);
    vidMesh.position.z = 1;
    scene.add(vidMesh);

    // ── Render loop ──────────────────────────────────────────────────────────
    let rafId: number;
    let lastSyncedTime = -1;

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      const t = currentTimeRef.current;

      // Only seek video if time jumped (scrubbing), not during normal playback
      // (during playback the video drives itself; RAF engine just tracks)
      if (!isPlayingRef.current && Math.abs(t - lastSyncedTime) > 0.15) {
        video.currentTime = t;
        lastSyncedTime = t;
      }

      // Rounding mask
      drawMask(roundingRef.current);

      // Padding → uniform scale reduction
      const scale = 1 - paddingRef.current / 100;
      vidMesh.scale.set(scale, scale, 1);

      renderer.render(scene, camera);
    };

    animate();

    // ── Resize Observer ──────────────────────────────────────────────────────
    const obs = new ResizeObserver(() => {
      if (!el) return;
      const nW = el.clientWidth;
      const nH = el.clientHeight;
      renderer.setSize(nW, nH);
      camera.left = -nW / 2;
      camera.right = nW / 2;
      camera.top = nH / 2;
      camera.bottom = -nH / 2;
      camera.updateProjectionMatrix();

      bgMesh.geometry.dispose();
      bgMesh.geometry = new THREE.PlaneGeometry(nW, nH);

      const { vw: nvw, vh: nvh } = getVideoDims(nW, nH);
      vidMesh.geometry.dispose();
      vidMesh.geometry = new THREE.PlaneGeometry(nvw, nvh);
    });

    obs.observe(el);

    // ── Cleanup ──────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      video.pause();
      video.src = '';
      videoRef.current = null;
      bgTex.dispose();
      vidTex.dispose();
      maskTex.dispose();
      bgGeo.dispose();
      vidGeo.dispose();
      bgMat.dispose();
      vidMat.dispose();
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []); // intentionally mount-once; all live values read via refs

  return (
    <Box
      ref={mountRef}
      sx={{
        width: '100%',
        height: '100%',
        '& canvas': { display: 'block', borderRadius: '12px' },
      }}
    />
  );
});

ThreePlayer.displayName = 'ThreePlayer';
export default ThreePlayer;
