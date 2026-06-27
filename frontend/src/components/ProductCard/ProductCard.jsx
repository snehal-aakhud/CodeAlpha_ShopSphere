import { useNavigate } from "react-router-dom";
import { addToCart } from "../../services/cartService";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    const email = localStorage.getItem("userEmail") || "guest@gmail.com";
    try {
      await addToCart({ userEmail: email, productId: product.id, quantity: 1 });
      alert("Added to Cart!");
    } catch {
      alert("Failed to add to cart.");
    }
  };

  const discount = Math.round(((product.price * 1.2 - product.price) / (product.price * 1.2)) * 100);

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="product-card bg-white cursor-pointer border border-gray-200 p-3 hover:shadow-lg transition-shadow duration-200 flex flex-col"
      style={{ borderRadius: "4px" }}
    >
      {/* Image */}
      <div className="flex justify-center mb-3 h-44">
        <img
          src={product.imageUrl || "https://via.placeholder.com/200x200?text=Product"}
          alt={product.name}
          className="h-full object-contain"
        />
      </div>

      {/* Name */}
      <h3 className="text-sm text-blue-600 hover:text-orange-500 leading-snug mb-1 line-clamp-2">
        {product.name}
      </h3>

      {/* Stars */}
      <div className="flex items-center gap-1 mb-1">
        <span className="stars text-sm">★★★★★</span>
        <span className="text-blue-600 text-xs hover:text-orange-500 cursor-pointer">
          {Math.floor(Math.random() * 5000 + 100)}
        </span>
      </div>

      {/* Price */}
      <div className="mt-auto">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-xs text-gray-500">M.R.P.:</span>
          <span className="text-xs text-gray-500 line-through">₹{Math.round(product.price * 1.2)}</span>
          <span className="text-sm font-bold text-red-600">-{discount}%</span>
        </div>
        <div className="text-lg font-bold">
          ₹<span className="text-2xl">{Math.floor(product.price)}</span>
          <span className="text-xs font-normal text-gray-500">.{String(Math.round((product.price % 1) * 100)).padStart(2, "0")}</span>
        </div>
        <p className="text-xs text-green-700 font-medium">FREE Delivery</p>
        <p className="text-xs text-gray-500">Get it by <span className="text-gray-800 font-medium">Mon, Jun 23</span></p>

        <button
          onClick={handleAddToCart}
          className="btn-cart mt-2 text-xs"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
