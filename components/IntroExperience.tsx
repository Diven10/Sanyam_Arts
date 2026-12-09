"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Volume2, VolumeX } from "lucide-react";
import { SiteNavbar } from "@/components/SiteNavbar";
import { ProductShowcaseHome } from "@/components/ProductShowcaseHome";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/data/products";

type IntroPhase = "playing" | "morphing" | "docked";

interface MorphRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

const VIDEO_W = 1280;
const VIDEO_H = 720;

function createEdgeFeatherMask(): HTMLCanvasElement {
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = VIDEO_W;
  maskCanvas.height = VIDEO_H;
  const ctx = maskCanvas.getContext("2d");
  if (!ctx) return maskCanvas;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, VIDEO_W, VIDEO_H);
  ctx.globalCompositeOperation = "destination-in";

  const hGrad = ctx.createLinearGradient(0, 0, VIDEO_W, 0);
  hGrad.addColorStop(0.0, "rgba(0,0,0,0)");
  hGrad.addColorStop(0.03, "rgba(0,0,0,0.08)");
  hGrad.addColorStop(0.07, "rgba(0,0,0,0.42)");
  hGrad.addColorStop(0.11, "rgba(0,0,0,0.82)");
  hGrad.addColorStop(0.15, "rgba(0,0,0,1)");
  hGrad.addColorStop(0.85, "rgba(0,0,0,1)");
  hGrad.addColorStop(0.89, "rgba(0,0,0,0.82)");
  hGrad.addColorStop(0.93, "rgba(0,0,0,0.42)");
  hGrad.addColorStop(0.97, "rgba(0,0,0,0.08)");
  hGrad.addColorStop(1.0, "rgba(0,0,0,0)");
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, VIDEO_W, VIDEO_H);

  const vGrad = ctx.createLinearGradient(0, 0, 0, VIDEO_H);
  vGrad.addColorStop(0.0, "rgba(0,0,0,0)");
  vGrad.addColorStop(0.04, "rgba(0,0,0,0.08)");
  vGrad.addColorStop(0.09, "rgba(0,0,0,0.45)");
  vGrad.addColorStop(0.14, "rgba(0,0,0,0.85)");
  vGrad.addColorStop(0.18, "rgba(0,0,0,1)");
  vGrad.addColorStop(0.82, "rgba(0,0,0,1)");
  vGrad.addColorStop(0.86, "rgba(0,0,0,0.85)");
  vGrad.addColorStop(0.91, "rgba(0,0,0,0.45)");
  vGrad.addColorStop(0.96, "rgba(0,0,0,0.08)");
  vGrad.addColorStop(1.0, "rgba(0,0,0,0)");
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, VIDEO_W, VIDEO_H);

  return maskCanvas;
}

export function IntroExperience() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawCategory = searchParams.get("category") as
    | "All"
    | ProductCategory
    | null;
  const viewParam = searchParams.get("view");

  const activeCategory: "All" | ProductCategory =
    rawCategory && PRODUCT_CATEGORIES.includes(rawCategory)
      ? rawCategory
      : "All";

  // Skip intro animation automatically if navigating from another page with ?category= or ?view=shop
  const skipOnMount = Boolean(rawCategory || viewParam === "shop");

  const [phase, setPhase] = useState<IntroPhase>(
    skipOnMount ? "docked" : "playing"
  );
  const [isMuted, setIsMuted] = useState(true);

  const [floatingBox, setFloatingBox] = useState<MorphRect | null>(null);
  const [morphTransform, setMorphTransform] = useState<string>(
    "translate3d(0px, 0px, 0) scale(1)"
  );
  const [backdropVisible, setBackdropVisible] = useState(true);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const navLogoRef = useRef<HTMLDivElement | null>(null);
  const morphTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSelectCategory = useCallback(
    (category: "All" | ProductCategory) => {
      if (category === "All") {
        router.replace("/?view=shop", { scroll: false });
      } else {
        router.replace(`/?category=${encodeURIComponent(category)}`, {
          scroll: false,
        });
      }
    },
    [router]
  );

  const startMorph = useCallback(() => {
    setPhase((current) => {
      if (current !== "playing") return current;

      const stageEl = canvasRef.current ?? videoRef.current;
      const targetEl = navLogoRef.current;

      if (!stageEl || !targetEl) {
        return "docked";
      }

      const vRect = stageEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      const firstRect: MorphRect = {
        left: vRect.left + vRect.width * 0.175,
        top: vRect.top + vRect.height * 0.155,
        width: vRect.width * 0.68,
        height: vRect.height * 0.69,
      };

      const dx =
        targetRect.left +
        targetRect.width / 2 -
        (firstRect.left + firstRect.width / 2);
      const dy =
        targetRect.top +
        targetRect.height / 2 -
        (firstRect.top + firstRect.height / 2);
      const scale = targetRect.width / firstRect.width;

      setFloatingBox(firstRect);
      setMorphTransform("translate3d(0px, 0px, 0) scale(1)");
      setBackdropVisible(true);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setBackdropVisible(false);
          setMorphTransform(
            `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`
          );
        });
      });

      if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
      morphTimerRef.current = setTimeout(() => {
        setPhase("docked");
        setFloatingBox(null);
      }, 950);

      return "morphing";
    });
  }, []);

  useEffect(() => {
    return () => {
      if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    const videoEl = videoRef.current;
    const canvasEl = canvasRef.current;
    if (!videoEl || !canvasEl) return;

    const ctx = canvasEl.getContext("2d");
    if (!ctx) return;

    const edgeMask = createEdgeFeatherMask();

    const patchSize = 150;
    const patchCanvas = document.createElement("canvas");
    patchCanvas.width = patchSize;
    patchCanvas.height = patchSize;
    const patchCtx = patchCanvas.getContext("2d");

    let rafId = 0;

    const drawFrame = () => {
      if (videoEl.readyState >= 2) {
        ctx.clearRect(0, 0, VIDEO_W, VIDEO_H);
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(videoEl, 0, 0, VIDEO_W, VIDEO_H);

        if (patchCtx) {
          patchCtx.clearRect(0, 0, patchSize, patchSize);
          patchCtx.globalCompositeOperation = "source-over";
          patchCtx.drawImage(
            videoEl,
            950,
            525,
            patchSize,
            patchSize,
            0,
            0,
            patchSize,
            patchSize
          );
          patchCtx.globalCompositeOperation = "destination-in";
          const pGrad = patchCtx.createRadialGradient(
            patchSize / 2,
            patchSize / 2,
            patchSize * 0.24,
            patchSize / 2,
            patchSize / 2,
            patchSize * 0.5
          );
          pGrad.addColorStop(0.0, "rgba(0,0,0,1)");
          pGrad.addColorStop(1.0, "rgba(0,0,0,0)");
          patchCtx.fillStyle = pGrad;
          patchCtx.fillRect(0, 0, patchSize, patchSize);

          ctx.drawImage(patchCanvas, 1083, 527);
        }

        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(edgeMask, 0, 0);
        ctx.globalCompositeOperation = "source-over";
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    const handleLoaded = () => {
      drawFrame();
    };

    videoEl.addEventListener("loadeddata", handleLoaded);
    rafId = requestAnimationFrame(drawFrame);

    videoEl.currentTime = 0;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        startMorph();
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      videoEl.removeEventListener("loadeddata", handleLoaded);
    };
  }, [phase, startMorph]);

  const handleToggleSound = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const nextMuted = !isMuted;
    videoEl.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const isDocked = phase === "docked";

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNavbar
        isDocked={isDocked}
        navLogoRef={navLogoRef}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* Direct Product Showcase revealed once intro docks */}
      <div
        className={`flex-1 flex flex-col transition-opacity duration-1000 ${
          isDocked ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ProductShowcaseHome
          activeCategory={activeCategory}
          onResetCategory={() => handleSelectCategory("All")}
        />
      </div>

      {/* Starter Video & Upward Morph Overlay */}
      {phase !== "docked" && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 ${
            backdropVisible ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <div className="absolute inset-0 site-canvas-bg" />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(115deg, rgba(160,148,128,0.07) 0%, rgba(255,252,245,0.02) 55%, rgba(255,252,245,0.08) 100%)",
            }}
          />

          <video
            ref={videoRef}
            src="/brand/intro.mp4"
            autoPlay
            muted={isMuted}
            playsInline
            preload="auto"
            onEnded={startMorph}
            onError={startMorph}
            className="absolute w-px h-px opacity-0 pointer-events-none"
          />

          <div className="relative z-10 w-full max-w-[960px]">
            <canvas
              ref={canvasRef}
              width={VIDEO_W}
              height={VIDEO_H}
              className="w-full h-auto block"
            />
          </div>

          {phase === "playing" && (
            <>
              <button
                type="button"
                onClick={handleToggleSound}
                className="fixed bottom-6 left-6 z-20 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#1E1E1E]/75 hover:text-[#1E1E1E] transition-colors px-3 py-1.5 border border-[#1E1E1E]/20 bg-[#D9D3C3]/75 backdrop-blur-sm"
                aria-label={isMuted ? "Unmute intro video" : "Mute intro video"}
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5" strokeWidth={1.5} />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                )}
                <span>{isMuted ? "Sound Off" : "Sound On"}</span>
              </button>

              <button
                type="button"
                onClick={startMorph}
                className="fixed bottom-6 right-6 z-20 text-xs uppercase tracking-[0.16em] text-[#1E1E1E]/75 hover:text-[#1E1E1E] transition-colors px-3.5 py-1.5 border border-[#1E1E1E]/20 bg-[#D9D3C3]/75 backdrop-blur-sm"
              >
                Skip Intro →
              </button>
            </>
          )}
        </div>
      )}

      {/* Floating Logo Layer gliding upwards into the navbar */}
      {phase === "morphing" && floatingBox && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            left: `${floatingBox.left}px`,
            top: `${floatingBox.top}px`,
            width: `${floatingBox.width}px`,
            height: `${floatingBox.height}px`,
            transform: morphTransform,
            transformOrigin: "center center",
            transition: "transform 950ms cubic-bezier(0.22, 1, 0.36, 1)",
            zIndex: 60,
            pointerEvents: "none",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/sanyam-arts-logo.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
