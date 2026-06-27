import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import api from "../../services/api";
import { addToCart } from "../../services/cartService";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);
  const [cartMsg, setCartMsg] = useState("");

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(r => setProduct(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    const email = localStorage.getItem("userEmail") || "guest@gmail.com";
    try {
      await addToCart({ userEmail: email, productId: product.id, quantity: qty });
      setCartMsg("Added to Cart");
      setTimeout(() => setCartMsg(""), 3000);
    } catch {
      alert("Failed to add to cart.");
    }
  };

  const handleBuyNow = async () => {
    await handleAddToCart();
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="min-h-screen" style={{ background: "#f3f3f3" }}>
        <Navbar />
        <div className="max-w-screen-xl mx-auto px-4 py-8">
          <div className="bg-white p-8 animate-pulse" style={{ borderRadius: "4px" }}>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-200 h-80 rounded" />
              <div className="md:col-span-2 space-y-4">
                <div className="bg-gray-200 h-6 rounded w-3/4" />
                <div className="bg-gray-200 h-4 rounded w-1/2" />
                <div className="bg-gray-200 h-10 rounded w-1/3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return <div className="text-center py-20">Product not found.</div>;

  const mrp = Math.round(product.price * 1.2);
  const discount = Math.round(((mrp - product.price) / mrp) * 100);

  // Simulate multiple images from same URL
  const images = [product.imageUrl, product.imageUrl, product.imageUrl];

  return (
    <div className="min-h-screen" style={{ background: "#f3f3f3" }}>
      <Navbar />

      <div className="max-w-screen-xl mx-auto px-4 py-4">
        {/* Breadcrumb */}
        <p className="text-xs text-gray-500 mb-3">
          <span onClick={() => navigate("/home")} className="text-blue-600 cursor-pointer hover:underline">ShopSphere.in</span>
          {" › "}
          <span className="text-blue-600 cursor-pointer hover:underline">{product.category}</span>
          {" › "}
          <span className="text-gray-800">{product.name?.slice(0, 40)}...</span>
        </p>

        <div className="bg-white p-6" style={{ borderRadius: "4px" }}>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            
            {/* Thumbnail column */}
            <div className="hidden md:flex flex-col gap-2">
              {images.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className="border-2 cursor-pointer p-1 rounded"
                  style={{ borderColor: activeImg === i ? "#FF9900" : "#ddd" }}
                >
                  <img src={img} alt="" className="w-14 h-14 object-contain" />
                </div>
              ))}
            </div>

            {/* Main image */}
            <div className="md:col-span-2 flex items-center justify-center p-4 border border-gray-100 rounded min-h-72">
              <img
                src={images[activeImg] || "https://via.placeholder.com/400"}
                alt={product.name}
                className="max-h-72 max-w-full object-contain hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Product info */}
            <div className="md:col-span-2 space-y-3">
              <span
                className="text-xs px-2 py-0.5 rounded-sm text-white font-bold"
                style={{ background: "#007600" }}
              >
                Best Seller
              </span>

              <h1 className="text-lg font-normal leading-snug">{product.name}</h1>

              <p className="text-sm text-blue-600">{product.brand || "Visit the Brand Store"}</p>

              {/* Stars */}
              <div className="flex items-center gap-2">
                <span className="stars text-sm">★★★★★</span>
                <span className="text-blue-600 text-sm hover:text-orange-500 cursor-pointer">
                  {(Math.random() * 5000 + 500).toFixed(0)} ratings
                </span>
                <span className="text-gray-400 text-sm">|</span>
                <span className="text-blue-600 text-sm hover:text-orange-500 cursor-pointer">
                  {(Math.random() * 200 + 50).toFixed(0)} answered questions
                </span>
              </div>

              <div className="border-t border-b py-3 space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-red-600 font-bold">-{discount}%</span>
                  <span className="text-2xl font-bold">₹{Math.floor(product.price).toLocaleString()}</span>
                  <sup className="text-sm font-bold">{String(Math.round((product.price % 1) * 100)).padStart(2,"0")}</sup>
                </div>
                <p className="text-xs text-gray-500">
                  M.R.P.: <span className="line-through">₹{mrp.toLocaleString()}</span>{" "}
                  <span className="text-blue-600 cursor-pointer">(Inclusive of all taxes)</span>
                </p>
                <p className="text-xs text-green-700">
                  EMI starts at ₹{Math.round(product.price / 12).toLocaleString()}. No Cost EMI available.{" "}
                  <span className="text-blue-600 cursor-pointer">EMI options ›</span>
                </p>
              </div>

              {/* Offers */}
              <div>
                <p className="text-sm font-bold mb-2">Offers</p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">Bank Offer</span>
                    <span className="text-gray-600">Upto ₹4,500 discount on select Credit Cards</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">No Cost EMI</span>
                    <span className="text-gray-600">Avail No Cost EMI on select cards for orders above ₹3000</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="border-t pt-3">
                <p className="text-sm font-bold mb-1">About this item</p>
                <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
              </div>
            </div>
          </div>

          {/* Bottom buy box for mobile & desktop right panel */}
          <div className="mt-6 border-t pt-6 grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-bold mb-2">Product details</p>
                  <table className="text-xs w-full">
                    <tbody>
                      {[
                        ["Category", product.category],
                        ["Stock", `${product.stock || "In Stock"} units`],
                        ["Brand", product.brand || "ShopSphere Brand"],
                        ["ASIN", `B${String(product.id).padStart(9, "0")}`],
                        ["Model Number", `SS-${product.id}`],
                      ].map(([k, v]) => (
                        <tr key={k} className="border-b">
                          <td className="py-1 text-gray-600 w-32">{k}</td>
                          <td className="py-1 text-gray-900">{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div>
                  <p className="text-sm font-bold mb-2">Why you'll love it</p>
                  <ul className="text-xs space-y-1 text-gray-700">
                    {["Premium Quality Product", "Fast & Secure Delivery", "100% Purchase Protection", "Easy Returns — 7 Days", "Trusted by 10,000+ Customers"].map(f => (
                      <li key={f} className="flex items-start gap-1">
                        <span className="text-green-600">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Buy box */}
            <div
              className="border p-4 space-y-3"
              style={{ borderRadius: "4px", border: "1px solid #888" }}
            >
              <div className="text-xl font-bold">₹{Math.floor(product.price).toLocaleString()}<sup className="text-sm">.{String(Math.round((product.price % 1) * 100)).padStart(2,"0")}</sup></div>
              <p className="text-xs text-green-700 font-bold">FREE Delivery Mon, Jun 23. Order within 9 hrs</p>
              <p className="text-xs text-gray-600">Delivering to India</p>
              <p className="text-sm font-bold" style={{ color: "#007600" }}>In Stock ({product.stock || 10} units)</p>

              <div className="flex items-center gap-2 text-sm">
                <label className="text-gray-600">Qty:</label>
                <select
                  value={qty}
                  onChange={e => setQty(Number(e.target.value))}
                  className="border border-gray-400 px-2 py-1 text-sm"
                  style={{ borderRadius: "3px" }}
                >
                  {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>

              {cartMsg && (
                <div className="text-sm text-green-700 font-medium py-1 px-2 bg-green-50 border border-green-200 rounded">
                  ✓ {cartMsg}
                </div>
              )}

              <button onClick={handleAddToCart} className="btn-cart text-sm">Add to Cart</button>
              <button onClick={handleBuyNow} className="btn-buynow text-sm w-full py-2 rounded" style={{ borderRadius: "3px" }}>
                Buy Now
              </button>

              <div className="text-xs space-y-1 text-gray-600">
                <p>🔒 Secure transaction</p>
                <p>Ships from <span className="font-medium">ShopSphere</span></p>
                <p>Sold by <span className="font-medium text-blue-600">{product.seller || "ShopSphere Direct"}</span></p>
              </div>

              <div className="border-t pt-2">
                <p className="text-xs text-blue-600 cursor-pointer hover:underline">Add to Wish List</p>
              </div>
            </div>
          </div>
        </div>

        {/* Customers also viewed */}
        <div className="mt-4 bg-white p-4" style={{ borderRadius: "4px" }}>
          <h2 className="text-base font-bold mb-4">Customers who viewed this also viewed</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="flex-shrink-0 w-36 border border-gray-200 p-2 cursor-pointer hover:shadow-md" style={{ borderRadius: "3px" }}>
                <div className="h-28 bg-gray-100 flex items-center justify-center text-3xl mb-2 rounded">🛍️</div>
                <p className="text-xs text-blue-600 line-clamp-2">Related Product #{i}</p>
                <p className="text-xs font-bold mt-1">₹{(Math.random() * 50000 + 999).toFixed(0)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <Footer />
      </div>
    </div>
  );
}
