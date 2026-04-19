import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const FrameScrollAnimation = ({ frameCount = 240 }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const images = useRef([]);
  const [loaded, setLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const frameIndex = useTransform(smoothProgress, [0, 0.9], [0, frameCount - 1]);

  const y = useTransform(smoothProgress, [0, 1], ["0%", "-10%"]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [0, 15, 0]);
  const rotateY = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0, -10, 10, 0]);
  const scale = useTransform(smoothProgress, [0, 0.8, 0.95], [1, 1.05, 1.2]);
  const z = useTransform(smoothProgress, [0, 1], [0, 100]);

  useEffect(() => {
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameNumber = String(i).padStart(3, "0");
      const imgUrl = new URL(`../assets/image2/ezgif-frame-${frameNumber}.jpg`, import.meta.url).href;
      img.src = imgUrl;
      img.onload = () => {
        loadedCount++;
        setLoadingProgress(Math.floor((loadedCount / frameCount) * 100));
        if (loadedCount === frameCount) {
          setLoaded(true);
        }
      };
      images.current.push(img);
    }
  }, [frameCount]);

  useEffect(() => {
    if (!loaded) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const render = () => {
      const index = Math.round(frameIndex.get());
      const img = images.current[index];

      if (img && img.complete) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const canvasAspect = canvas.width / canvas.height;
        const imgAspect = img.width / img.height;
        let drawWidth;
        let drawHeight;
        let offsetX;
        let offsetY;

        if (canvasAspect > imgAspect) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgAspect;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawHeight = canvas.height;
          drawWidth = canvas.height * imgAspect;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const unsubscribe = frameIndex.on("change", render);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      unsubscribe();
    };
  }, [loaded, frameIndex]);

  const opacity = useTransform(smoothProgress, [0.85, 0.95], [1, 0]);
  const blur = useTransform(smoothProgress, [0.85, 0.95], ["blur(0px)", "blur(20px)"]);

  return (
    <div ref={containerRef} className="theme-page-bg relative h-[600vh]">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center perspective-2000">
        {!loaded && (
          <div className="theme-loading-bg absolute inset-0 z-50 flex flex-col items-center justify-center">
            <div className="theme-hero-hud font-mono text-[10px] uppercase tracking-[0.5em] mb-4">
              Syncing Core Frames... {loadingProgress}%
            </div>
            <div className="w-1/4 h-px overflow-hidden bg-black/10 border theme-border-soft">
              <motion.div className="h-full bg-blue-500" style={{ width: `${loadingProgress}%` }} />
            </div>
          </div>
        )}

        <motion.div
          style={{
            y,
            rotateX,
            rotateY,
            scale,
            z,
            opacity,
            filter: blur,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full overflow-hidden"
        >
          <canvas ref={canvasRef} className="w-full h-full object-cover" />
        </motion.div>

        <div className="absolute inset-0 pointer-events-none bg-radial-vignette opacity-40" />
      </div>

      <motion.div
        style={{ opacity: useTransform(smoothProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]) }}
        className="absolute inset-x-0 top-[50%] -translate-y-1/2 flex flex-col items-center justify-center text-center pointer-events-none z-[60] px-6"
      >
        <h3 className="theme-text-primary text-4xl md:text-8xl font-black uppercase tracking-tighter mb-2 drop-shadow-[0_0_24px_rgba(0,0,0,0.55)]">
          Welcome to my <span className="text-blue-500">Projects</span>
        </h3>
        <p className="theme-hero-hud font-mono tracking-[0.6em] uppercase text-[12px] opacity-90">
          Core System Interface
        </p>
      </motion.div>
    </div>
  );
};

export default FrameScrollAnimation;
