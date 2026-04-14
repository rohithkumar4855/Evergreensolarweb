import { useEffect, useState } from "react";

export default function Solar3DHero() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1));
    }, 70);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-lg mx-auto aspect-video rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">

      {/* 🌿 BRAND */}
      <div className="absolute top-4 left-4 z-20">
        <h1 className="text-white text-sm font-bold tracking-wide">
          Evergreen Solar
        </h1>
        <p className="text-emerald-400 text-[10px]">
          Clean Energy Solutions
        </p>
      </div>

      {/* 🌞 3D SUN */}
      <div
        className="absolute w-24 h-24 rounded-full"
        style={{
          top: "8%",
          right: "10%",
          background:
            "radial-gradient(circle, #fde047, #facc15, transparent)",
          boxShadow: "0 0 60px rgba(250,204,21,0.6)",
          transform: `translateZ(50px) scale(${1 + Math.sin(progress / 10) * 0.08})`,
        }}
      />

      {/* ⚡ ENERGY BEAM */}
      <svg className="absolute inset-0 w-full h-full">
        <path
          d="M300 70 Q220 120 140 150"
          stroke="#22c55e"
          strokeWidth="3"
          fill="none"
          strokeDasharray="8 6"
          style={{
            strokeDashoffset: -progress * 2,
            filter: "drop-shadow(0 0 6px #22c55e)",
          }}
        />
      </svg>

      {/* 🟦 3D SOLAR PANEL */}
      <div
        className="absolute bottom-20 left-12 w-40 h-24 rounded-lg border border-emerald-400 bg-slate-900"
        style={{
          transform:
            "perspective(600px) rotateX(45deg) rotateZ(-20deg)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
        }}
      >
        {/* Panel grid */}
        <div className="grid grid-cols-4 grid-rows-3 w-full h-full">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="border border-slate-700" />
          ))}
        </div>

        {/* Shine */}
        <div
          className="absolute inset-0 bg-white/20"
          style={{
            transform: `translateX(${progress * 2}px)`,
            opacity: 0.3,
          }}
        />
      </div>

      {/* 🔋 3D BATTERY */}
      <div
        className="absolute bottom-20 right-20 w-12 h-28 rounded-md border border-green-400 backdrop-blur-md bg-white/5"
        style={{
          boxShadow: "0 10px 30px rgba(34,197,94,0.3)",
        }}
      >
        <div
          className="absolute bottom-0 w-full bg-green-400"
          style={{
            height: `${progress}%`,
            boxShadow: "0 0 10px #22c55e",
          }}
        />
      </div>

      {/* 🏠 3D HOUSE */}
      <div
        className="absolute bottom-6 right-6 w-24 h-20"
        style={{
          transform: "perspective(500px) rotateX(10deg)",
        }}
      >
        <div className="w-full h-full bg-white rounded shadow-xl" />
        <div className="absolute -top-8 left-0 w-0 h-0 border-l-[48px] border-l-transparent border-r-[48px] border-r-transparent border-b-[32px] border-b-slate-700" />

        {/* Window glow */}
        <div
          className="absolute top-6 left-8 w-5 h-5 rounded-sm"
          style={{
            background: progress > 60 ? "#fde047" : "#94a3b8",
            boxShadow: progress > 60 ? "0 0 12px #fde047" : "none",
          }}
        />
      </div>

      {/* ⚡ FLOATING ENERGY PARTICLES */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-green-400 rounded-full"
          style={{
            top: `${40 + i * 6}%`,
            left: `${20 + progress * 0.6}%`,
            opacity: 0.8,
            filter: "blur(1px)",
          }}
        />
      ))}

      {/* 📊 STATUS */}
      <div className="absolute bottom-4 left-4 text-white text-xs bg-white/10 px-3 py-1 rounded-full backdrop-blur">
        {progress < 30 && "☀️ Capturing Sunlight"}
        {progress >= 30 && progress < 60 && "⚡ Converting Energy"}
        {progress >= 60 && "🏠 Powering Your Home"}
      </div>
    </div>
  );
}