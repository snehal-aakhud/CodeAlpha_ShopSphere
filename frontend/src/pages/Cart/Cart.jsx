import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { getCart, removeCartItem } from "../../services/cartService";
import { placeOrder } from "../../services/orderService";
export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const email = localStorage.getItem("userEmail") || "guest@gmail.com";

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const data = await getCart(email);
      setCartItems(Array.isArray(data) ? data : []);
    } catch {
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);
      fetchCart();
    } catch {
      alert("Failed to remove item.");
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
 const handleCheckout = async () => {

  try {

    await placeOrder("snehal@gmail.com");

    alert("Order Placed Successfully");

  } catch (error) {

    console.error(error);

    alert("Failed To Place Order");
  }
};
  return (
    <div className="min-h-screen" style={{ background: "#f3f3f3" }}>
      <Navbar />

      <div className="max-w-screen-xl mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row gap-4 items-start">
          
          {/* Cart main */}
          <div className="flex-1 bg-white p-6" style={{ borderRadius: "4px" }}>
            <h1 className="text-3xl font-normal border-b pb-4 mb-4">Shopping Cart</h1>

            {loading ? (
              <div className="space-y-4">
                {[1,2].map(i => (
                  <div key={i} className="animate-pulse flex gap-4 py-4 border-b">
                    <div className="w-32 h-32 bg-gray-200 rounded" />
                    <div className="flex-1 space-y-3">
                      <div className="bg-gray-200 h-4 rounded w-2/3" />
                      <div className="bg-gray-200 h-4 rounded w-1/3" />
                      <div className="bg-gray-200 h-4 rounded w-1/4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : cartItems.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-8xl mb-4">🛒</div>
                <h2 className="text-2xl font-bold mb-2">Your ShopSphere Cart is empty</h2>
                <p className="text-gray-500 mb-6">
                  Shop today's deals{" "}
                  <span onClick={() => navigate("/home")} className="text-blue-600 cursor-pointer hover:underline">
                    ShopSphere
                  </span>
                </p>
                <button
                  onClick={() => navigate("/home")}
                  className="btn-amazon px-8 py-3 text-sm font-normal"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <p className="text-right text-sm text-gray-500 mb-2">Price</p>
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-4 py-4 border-b">
                    {/* Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={item.imageUrl || "https://via.placeholder.com/120"}
                        alt={item.productName}
                        className="w-32 h-32 object-contain cursor-pointer"
                        onClick={() => navigate(`/product/${item.productId}`)}
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                      <h3
                        onClick={() => navigate(`/product/${item.productId}`)}
                        className="text-blue-600 cursor-pointer hover:text-orange-500 font-medium leading-snug"
                      >
                        {item.productName}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Sold by <span className="text-blue-600">ShopSphere Direct</span>
                      </p>

                      <p className="text-xs mt-1">
                        <span
                          className="text-white text-xs font-bold px-1 py-0.5 rounded-sm"
                          style={{ background: "#007600" }}
                        >
                          In Stock
                        </span>
                      </p>
                      <p className="text-xs text-green-700 mt-0.5">FREE Delivery</p>
                      <p className="text-xs text-gray-500 mt-0.5">Colour: {item.colour || "Default"}</p>

                      {/* Qty & remove */}
                      <div className="flex items-center gap-3 mt-3">
                        <div
                          className="border border-gray-400 rounded px-2 py-0.5 text-xs flex items-center gap-1"
                          style={{ borderRadius: "3px" }}
                        >
                          Qty: {item.quantity} ▾
                        </div>
                        <span className="text-gray-300">|</span>
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="text-xs text-blue-600 hover:text-orange-500 hover:underline"
                        >
                          Delete
                        </button>
                        <span className="text-gray-300">|</span>
                        <button className="text-xs text-blue-600 hover:text-orange-500 hover:underline">
                          Save for later
                        </button>
                        <span className="text-gray-300">|</span>
                        <button className="text-xs text-blue-600 hover:text-orange-500 hover:underline">
                          Share
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}

                <div className="text-right mt-4">
                  <p className="text-lg">
                    Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""}):
                    <span className="font-bold"> ₹{subtotal.toLocaleString()}</span>
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Order summary */}
          {cartItems.length > 0 && (
            <div className="w-full lg:w-72 flex-shrink-0 space-y-3">
              {/* Promo */}
              <div className="bg-white p-4 text-sm" style={{ borderRadius: "4px" }}>
                <p className="text-green-700 font-medium">
                  ✓ Part of your order qualifies for FREE Delivery.{" "}
                  <span className="text-blue-600 cursor-pointer hover:underline">Choose FREE Delivery option at checkout.</span>
                </p>
              </div>

              {/* Summary box */}
              <div className="bg-white p-4" style={{ borderRadius: "4px" }}>
                <p className="text-lg mb-3">
                  Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""}):
                  <span className="font-bold"> ₹{subtotal.toLocaleString()}</span>
                </p>

                <div className="flex items-center gap-2 mb-3 text-sm">
                  <input type="checkbox" className="cursor-pointer" />
                  <label className="cursor-pointer">This order contains a gift</label>
                </div>

                <button
                  className="btn-cart text-sm py-2"
                 onClick={handleCheckout}
                >
                  Proceed to Buy ({totalItems} item{totalItems !== 1 ? "s" : ""})
                </button>

                <div className="mt-3 text-xs text-center text-gray-500">
                  🔒 100% Secure checkout
                </div>

                <div className="mt-3 text-xs space-y-1">
                  <div className="flex justify-between text-gray-600">
                    <span>Items:</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery:</span>
                    <span className="text-green-700">FREE</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Discount:</span>
                    <span className="text-green-700">-₹0</span>
                  </div>
                  <div className="flex justify-between font-bold border-t pt-2">
                    <span>Order Total:</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* EMI */}
                <div
                  className="mt-3 p-2 text-xs border border-gray-200"
                  style={{ borderRadius: "3px" }}
                >
                  <p className="font-bold mb-1">EMI Available ▾</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Customers who bought also bought */}
        {cartItems.length > 0 && (
          <div className="mt-4 bg-white p-4" style={{ borderRadius: "4px" }}>
            <h2 className="text-base font-bold mb-4">Customers who bought items in your cart also bought</h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="flex-shrink-0 w-36 border border-gray-200 p-2 cursor-pointer hover:shadow" style={{ borderRadius: "3px" }}>
                  <div className="h-28 bg-gray-100 flex items-center justify-center text-3xl mb-2 rounded">🎁</div>
                  <p className="text-xs text-blue-600 line-clamp-2">Recommended Product #{i}</p>
                  <div className="stars text-xs mt-0.5">★★★★☆</div>
                  <p className="text-xs font-bold mt-0.5">₹{(Math.random() * 5000 + 499).toFixed(0)}</p>
                  <button className="btn-cart mt-1 py-1 text-xs">Add to cart</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6">
        <Footer />
      </div>
    </div>
  );
}
