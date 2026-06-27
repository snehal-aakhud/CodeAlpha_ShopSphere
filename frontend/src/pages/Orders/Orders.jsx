import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import api from "../../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const email = localStorage.getItem("userEmail") || "guest@gmail.com";

  useEffect(() => {
    api.get(`/orders/user/${email}`)
      .then(r => setOrders(Array.isArray(r.data) ? r.data : []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = (status) => {
    if (!status) return "#565959";
    const s = status.toLowerCase();
    if (s.includes("delivered")) return "#007600";
    if (s.includes("cancel")) return "#B12704";
    if (s.includes("ship") || s.includes("transit")) return "#0F6EB4";
    return "#565959";
  };

  return (
    <div className="min-h-screen" style={{ background: "#f3f3f3" }}>
      <Navbar />

      <div className="max-w-screen-xl mx-auto px-4 py-4">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
          <h1 className="text-2xl font-normal">Your Orders</h1>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search all orders"
              className="border border-gray-400 px-3 py-1.5 text-sm focus:outline-none focus:border-orange-400"
              style={{ borderRadius: "3px", width: "200px" }}
            />
            <button className="btn-amazon text-xs py-1.5 px-4">Search Orders</button>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {["Orders", "Buy Again", "Not Yet Shipped", "Cancelled Orders", "Digital Orders"].map(tab => (
            <button
              key={tab}
              className="text-sm whitespace-nowrap px-3 py-1.5 border border-gray-400 bg-white hover:bg-gray-50 transition"
              style={{ borderRadius: "3px" }}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="animate-pulse bg-white p-4 rounded">
                <div className="bg-gray-200 h-4 rounded w-1/4 mb-3" />
                <div className="bg-gray-200 h-20 rounded" />
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white p-8" style={{ borderRadius: "4px" }}>
            <h2 className="text-lg font-bold mb-2">Looking for an order?</h2>
            <p className="text-sm text-gray-600 mb-4">
              All orders placed on this account will appear here. You haven't placed any orders yet.
            </p>
            <button onClick={() => navigate("/home")} className="btn-amazon text-sm px-6 py-2">
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-white" style={{ borderRadius: "4px", border: "1px solid #d5d9d9" }}>
                {/* Order header */}
                <div
                  className="grid grid-cols-2 md:grid-cols-5 gap-4 px-4 py-2 text-xs"
                  style={{ background: "#f0f2f2", borderRadius: "4px 4px 0 0", border: "1px solid #d5d9d9" }}
                >
                  <div>
                    <p className="text-gray-500 uppercase font-bold">Order Placed</p>
                  <p>
  {order.orderDate
    ? new Date(order.orderDate).toLocaleDateString(
        "en-IN",
        {
          year: "numeric",
          month: "long",
          day: "numeric",
        }
      )
    : "N/A"}
</p>
                  </div>
                  <div>
                    <p className="text-gray-500 uppercase font-bold">Total</p>
                    <p>₹{order.totalAmount?.toLocaleString() || "N/A"}</p>
                  </div>
                  <div className="hidden md:block">
                    <p className="text-gray-500 uppercase font-bold">Ship To</p>
                    <p className="text-blue-600 cursor-pointer">{order.userEmail?.split("@")[0] || "Customer"} ▾</p>
                  </div>
                  <div className="md:col-span-2 flex flex-col items-end">
                    <p className="text-gray-500">ORDER # {order.id || "N/A"}</p>
                    <div className="flex gap-2 mt-1">
                      <span className="text-blue-600 cursor-pointer hover:underline text-xs">View order details</span>
                      <span className="text-gray-400">|</span>
                      <span className="text-blue-600 cursor-pointer hover:underline text-xs">Invoice</span>
                    </div>
                  </div>
                </div>

                {/* Order body */}
                <div className="p-4">
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    <div className="flex-1">
                     <div className="mb-3">

  <span
    className="px-3 py-1 rounded-full text-xs font-bold"
    style={{
      background:
        order.status === "Delivered"
          ? "#d1fae5"
          : "#fef3c7",

      color:
        order.status === "Delivered"
          ? "#065f46"
          : "#92400e",
    }}
  >
    {order.status}
  </span>

</div>

                      <div className="flex items-start gap-3">
                        <div className="w-20 h-20 flex-shrink-0">

  <img
    src={order.productImage}
    alt={order.productName}
    className="w-full h-full object-cover rounded border"
  />

</div>
                      <div>

  <p className="text-base font-semibold text-blue-700 hover:underline cursor-pointer">
    {order.productName}
  </p>

  <p className="text-sm text-gray-600 mt-1">
    Qty : {order.quantity}
  </p>

  <p className="text-sm text-gray-600">
    Price : ₹{order.price?.toLocaleString()}
  </p>

  <p className="text-sm font-bold text-green-700 mt-1">
    Total : ₹{order.totalAmount?.toLocaleString()}
  </p>

  <p className="text-xs text-gray-500 mt-2">
    Payment :
    <span className="font-medium">
      {" "}
      {order.paymentMethod}
    </span>
  </p>

  <p className="text-xs text-gray-500">
    Estimated Delivery :
    {" "}
    {order.estimatedDelivery
      ? new Date(order.estimatedDelivery).toLocaleDateString(
          "en-IN"
        )
      : "-"}
  </p>

</div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col gap-2 min-w-36">
                      <button className="btn-amazon text-xs py-1.5 px-4 w-full">Buy it again</button>
                      <button
                        onClick={() => navigate("/products")}
                        className="text-xs py-1.5 px-4 border border-gray-400 bg-white hover:bg-gray-50 w-full"
                        style={{ borderRadius: "3px" }}
                      >
                        View similar items
                      </button>
                      <button
                        className="text-xs py-1.5 px-4 border border-gray-400 bg-white hover:bg-gray-50 w-full"
                        style={{ borderRadius: "3px" }}
                      >
                        Write a product review
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6">
        <Footer />
      </div>
    </div>
  );
}
