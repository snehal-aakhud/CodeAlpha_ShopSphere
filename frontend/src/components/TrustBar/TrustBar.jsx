export default function TrustBar() {
  const features = [
    { icon: "🚚", title: "FREE Delivery", desc: "On orders above ₹499" },
    { icon: "🔒", title: "Secure Payment", desc: "100% safe transactions" },
    { icon: "↩️", title: "Easy Returns", desc: "7-day hassle-free returns" },
    { icon: "🏆", title: "Top Brands", desc: "Authentic products only" },
  ];

  return (
    <div className="bg-white border-b border-gray-200 py-3">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {features.map((f) => (
          <div key={f.title} className="flex items-center gap-3 py-2">
            <span className="text-2xl">{f.icon}</span>
            <div>
              <p className="text-xs font-bold text-gray-900">{f.title}</p>
              <p className="text-xs text-gray-500">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
