"use client";

import { useEffect, useState } from "react";

type Info = {
  width: number;
  height: number;
  dpr: number;
  physicalWidth: number;
  physicalHeight: number;
  breakpoint: string;
  zoom: number;
};

export default function PixelInfo() {
  const [info, setInfo] = useState<Info>({
    width: 0,
    height: 0,
    dpr: 1,
    physicalWidth: 0,
    physicalHeight: 0,
    breakpoint: "",
    zoom: 100,
  });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;

      // Browser zoom calculation
      const zoom = Math.round((window.outerWidth / window.innerWidth) * 100);

      // Tailwind breakpoints (default)
      const breakpoints: Record<string, number> = {
        sm: 640,
        md: 768,
        lg: 1024,
        xl: 1280,
        "2xl": 1536,
      };

      let breakpoint = "base";
      if (width >= breakpoints["2xl"]) breakpoint = "2xl";
      else if (width >= breakpoints.xl) breakpoint = "xl";
      else if (width >= breakpoints.lg) breakpoint = "lg";
      else if (width >= breakpoints.md) breakpoint = "md";
      else if (width >= breakpoints.sm) breakpoint = "sm";

      setInfo({
        width,
        height,
        dpr,
        physicalWidth: Math.round(width * dpr),
        physicalHeight: Math.round(height * dpr),
        breakpoint,
        zoom,
      });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("load", update);

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("load", update);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">🧠 Pixel & Breakpoint Info</h1>

      <div className="bg-gray-800 rounded-2xl p-6 shadow-lg space-y-4 text-lg">
        <p>
          <span className="font-semibold text-blue-400">CSS Width:</span>{" "}
          {info.width}px
        </p>
        <p>
          <span className="font-semibold text-blue-400">CSS Height:</span>{" "}
          {info.height}px
        </p>
        <p>
          <span className="font-semibold text-green-400">Device Pixel Ratio:</span>{" "}
          {info.dpr}
        </p>
        <p>
          <span className="font-semibold text-pink-400">Physical Width:</span>{" "}
          {info.physicalWidth}px
        </p>
        <p>
          <span className="font-semibold text-pink-400">Physical Height:</span>{" "}
          {info.physicalHeight}px
        </p>

        {/* Browser Zoom */}
        <p>
          <span className="font-semibold text-orange-400">Browser Zoom:</span>{" "}
          {info.zoom}%
        </p>

        <p>
          <span className="font-semibold text-yellow-400">Tailwind Breakpoint:</span>{" "}
          <span
            className={`px-3 py-1 rounded-full text-black font-semibold ${
              info.breakpoint === "base"
                ? "bg-gray-400"
                : info.breakpoint === "sm"
                ? "bg-green-400"
                : info.breakpoint === "md"
                ? "bg-blue-400"
                : info.breakpoint === "lg"
                ? "bg-purple-400"
                : info.breakpoint === "xl"
                ? "bg-pink-400"
                : "bg-yellow-400"
            }`}
          >
            {info.breakpoint.toUpperCase()}
          </span>
        </p>
      </div>
    </div>
  );
}
