import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const banners = [
  {
    bg: "linear-gradient(135deg, #0F4C81 0%, #1B6CA8 50%, #2196F3 100%)",
    title: "Prime Day Sale",
    subtitle: "4 – 6 July",
    desc: "Powered by Samsung Galaxy • Up to 80% off on top brands",
    cta: "Shop Prime Deals",
    badge: "🎉 10th Anniversary",
  },
  {
    bg: "linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #43A047 100%)",
    title: "Bestselling Kurtas",
    subtitle: "Under ₹399",
    desc: "Latest trends • Free delivery on eligible orders",
    cta: "Shop Fashion",
    badge: "🔥 Hot Deals",
  },
  {
    bg: "linear-gradient(135deg, #4A148C 0%, #7B1FA2 50%, #9C27B0 100%)",
    title: "Electronics Fest",
    subtitle: "Up to 75% Off",
    desc: "Mobiles, laptops, headphones & more",
    cta: "Explore Electronics",
    badge: "⚡ Flash Sale",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % banners.length), 5000);
    return () => clearInterval(t);
  }, []);

  const b = banners[current];

  return (
    <div className="relative overflow-hidden" style={{ height: "400px" }}>
      {/* Banner */}
      <div
        className="w-full h-full flex items-center transition-all duration-700"
        style={{ background: b.bg }}
      >
        <div className="max-w-7xl mx-auto px-8 w-full">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <span className="inline-block bg-white/20 text-white text-sm px-3 py-1 rounded-full mb-3 backdrop-blur-sm">
                {b.badge}
              </span>
              <h1 className="text-5xl md:text-6xl font-black leading-tight">{b.title}</h1>
              <h2 className="text-3xl md:text-4xl font-bold text-yellow-300 mt-1">{b.subtitle}</h2>
              <p className="mt-3 text-white/80 max-w-md">{b.desc}</p>

              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  onClick={() => navigate("/products")}
                  className="btn-amazon text-sm font-bold px-6 py-3"
                  style={{ borderRadius: "3px" }}
                >
                  {b.cta}
                </button>
                <button
                  className="border border-white text-white text-sm px-6 py-3 hover:bg-white/10 transition"
                  style={{ borderRadius: "3px" }}
                >
                  View All Deals
                </button>
              </div>

              {/* Bank offer chip */}
              <div className="mt-4 flex items-center gap-2 bg-white/10 w-fit px-3 py-2 rounded">
                <span className="text-xs font-bold text-yellow-300">SBI Card | Axis Bank</span>
                <span className="text-xs text-white">10% Instant Discount*</span>
              </div>
            </div>

            {/* Right decorative */}
            <div className="hidden md:flex items-center justify-center w-72 h-64 bg-white/5 rounded-2xl backdrop-blur-sm">
              <div className="text-8xl">🛍️</div>
            </div>
          </div>
        </div>
      </div>

      {/* Dot navigation */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="w-2 h-2 rounded-full transition-all"
            style={{ background: i === current ? "#FF9900" : "rgba(255,255,255,0.5)" }}
          />
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={() => setCurrent(c => (c - 1 + banners.length) % banners.length)}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white w-10 h-16 flex items-center justify-center text-xl backdrop-blur-sm transition"
        style={{ borderRadius: "3px" }}
      >
        ‹
      </button>
      <button
        onClick={() => setCurrent(c => (c + 1) % banners.length)}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white w-10 h-16 flex items-center justify-center text-xl backdrop-blur-sm transition"
        style={{ borderRadius: "3px" }}
      >
        ›
      </button>
    </div>
  );
}
