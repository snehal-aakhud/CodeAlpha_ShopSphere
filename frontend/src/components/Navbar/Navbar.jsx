import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import SidebarMenu from "../SidebarMenu/SidebarMenu";
export default function Navbar() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?search=${searchQuery}`);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  const email = localStorage.getItem("userEmail") || "Account";
 const [openSidebar, setOpenSidebar] = useState(false);
  return (
    <header style={{ background: "#131921" }}>
      {/* Top nav bar */}
      <div className="flex items-center gap-2 px-4 py-2 max-w-screen-2xl mx-auto">
        
        {/* Logo */}
        <div
          onClick={() => navigate("/home")}
          className="nav-link cursor-pointer px-2 py-1 flex items-end gap-1 mr-2"
        >
          <span className="text-2xl font-bold" style={{ color: "#FF9900", fontFamily: "serif" }}>
            Shop
          </span>
          <span className="text-2xl font-bold text-white" style={{ fontFamily: "serif" }}>
            Sphere
          </span>
          <span className="text-xs text-gray-300 mb-0.5">.in</span>
        </div>

        {/* Deliver to */}
        <div className="nav-link hidden md:flex flex-col px-2 py-1 cursor-pointer text-xs">
          <span className="text-gray-400">Deliver to</span>
          <span className="text-white font-bold text-sm flex items-center gap-1">
            📍 India
          </span>
        </div>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex flex-1 mx-2">
         
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ShopSphere.in"
            className="flex-1 px-3 py-2 text-sm text-black focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 rounded-r flex items-center justify-center"
            style={{ background: "#FF9900" }}
          >
            🔍
          </button>
        </form>

        {/* Account & Lists */}
        <div
          onClick={() => navigate("/home")}
          className="nav-link hidden sm:flex flex-col px-2 py-1 cursor-pointer text-xs"
        >
          <span className="text-gray-400">Hello, {email.split("@")[0]}</span>
          <span className="text-white font-bold text-sm">Account & Lists ▾</span>
        </div>

        {/* Returns & Orders */}
        <div
          onClick={() => navigate("/orders")}
          className="nav-link hidden md:flex flex-col px-2 py-1 cursor-pointer text-xs"
        >
          <span className="text-gray-400">Returns</span>
          <span className="text-white font-bold text-sm">& Orders</span>
        </div>

        {/* Cart */}
        <div
          onClick={() => navigate("/cart")}
          className="nav-link flex items-center gap-1 px-2 py-1 cursor-pointer"
        >
          <span className="text-2xl relative">
            🛒
            <span
              className="absolute -top-1 -right-1 text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center"
              style={{ background: "#FF9900", fontSize: "10px" }}
            >
              0
            </span>
          </span>
          <span className="text-white font-bold text-sm hidden sm:block">Cart</span>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="nav-link text-white text-xs px-2 py-1 hidden md:block"
        >
          Sign Out
        </button>
      </div>

      {/* Bottom sub-nav */}
     <div
  className="flex items-center gap-1 px-4 py-1 text-white text-sm overflow-x-auto"
  style={{ background: "#232f3e" }}
>

<button
    onClick={() => setOpenSidebar(true)}
    className="nav-link px-2 py-1 flex items-center gap-1 whitespace-nowrap font-bold"
>
    ☰ All
</button>

  {[
    "Today's Deals",
    "Prime",
    "Electronics",
    "Fashion",
    "Mobiles",
    "Gaming",
    "Books",
    "Home & Kitchen"
  ].map((item) => (

    <button
      key={item}
      onClick={() =>
        navigate(`/products/${encodeURIComponent(item)}`)
      }
      className="nav-link px-2 py-1 whitespace-nowrap text-xs"
    >
      {item}
    </button>

  ))}

</div>
<SidebarMenu
    open={openSidebar}
    onClose={() => setOpenSidebar(false)}
/>
    </header>
  );
}
