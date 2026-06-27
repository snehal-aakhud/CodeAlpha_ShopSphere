import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SidebarMenu({ open, onClose }) {
  const navigate = useNavigate();

  if (!open) return null;

  return (
    <>
      {/* Overlay */}

      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 z-40"
      />

      {/* Sidebar */}

      <div className="fixed left-0 top-0 h-full w-[360px] bg-white z-50 overflow-y-auto">

        {/* Header */}

        <div className="bg-[#232F3E] text-white p-5 flex justify-between items-center">

          <h2 className="text-xl font-bold">
            👤 Hello, Snehal
          </h2>

          <button onClick={onClose}>
            <X size={28} />
          </button>

        </div>

        {/* Section */}

        <div className="p-5">

          <Section
            title="Trending"
            items={[
              "Best Sellers",
              "New Releases",
              "Today's Deals"
            ]}
          />

          <Section
            title="Digital Content"
            items={[
              "Prime Video",
              "Music",
              "Kindle",
              "Audible"
            ]}
          />

          <Section
            title="Shop by Category"
            items={[
              "Mobiles",
              "Electronics",
              "Fashion",
              "Gaming",
              "Books",
              "Home & Kitchen"
            ]}
          />

          <Section
            title="Your Account"
            items={[
              "My Profile",
              "My Orders",
              "Wishlist",
              "Cart",
              "Logout"
            ]}
          />

        </div>

      </div>
    </>
  );
}

function Section({ title, items }) {
  return (
    <div className="mb-8">

      <h3 className="font-bold text-xl mb-3">
        {title}
      </h3>

      <div className="space-y-3">

        {items.map(item => (
          <div
            key={item}
            className="cursor-pointer hover:text-orange-500"
          >
            {item}
          </div>
        ))}

      </div>

      <hr className="mt-6" />

    </div>
  );
}