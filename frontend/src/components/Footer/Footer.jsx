import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer>
      {/* Back to top */}
      <div
        onClick={scrollTop}
        className="text-center text-white text-sm py-3 cursor-pointer hover:opacity-90"
        style={{ background: "#37475A" }}
      >
        Back to top
      </div>

      {/* Main footer links */}
      <div style={{ background: "#232f3e" }} className="text-white py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div>
            <h4 className="font-bold mb-4 text-sm">Get to Know Us</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">About ShopSphere</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Press Releases</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">Connect with Us</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">Facebook</li>
              <li className="hover:text-white cursor-pointer">Twitter</li>
              <li className="hover:text-white cursor-pointer">Instagram</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">Make Money with Us</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">Sell on ShopSphere</li>
              <li className="hover:text-white cursor-pointer">Become an Affiliate</li>
              <li className="hover:text-white cursor-pointer">Advertise Your Products</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">Let Us Help You</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">Your Account</li>
              <li
                onClick={() => navigate("/orders")}
                className="hover:text-white cursor-pointer"
              >
                Your Orders
              </li>
              <li className="hover:text-white cursor-pointer">Returns Centre</li>
              <li className="hover:text-white cursor-pointer">100% Purchase Protection</li>
              <li className="hover:text-white cursor-pointer">Help</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Logo bar */}
      <div style={{ background: "#131921" }} className="py-6 px-4 text-center">
        <div className="flex justify-center items-center gap-1 mb-3">
          <span className="text-xl font-bold" style={{ color: "#FF9900", fontFamily: "serif" }}>Shop</span>
          <span className="text-xl font-bold text-white" style={{ fontFamily: "serif" }}>Sphere</span>
          <span className="text-xs text-gray-400">.in</span>
        </div>
        <div className="flex justify-center gap-4 text-gray-500 text-xs flex-wrap">
          <span className="cursor-pointer hover:text-gray-300">Conditions of Use & Sale</span>
          <span className="cursor-pointer hover:text-gray-300">Privacy Notice</span>
          <span className="cursor-pointer hover:text-gray-300">Interest-Based Ads</span>
        </div>
        <p className="text-gray-600 text-xs mt-3">
          © 2026 Snehal Aakhud. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
