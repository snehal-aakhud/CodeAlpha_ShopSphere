import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import HeroSection from "../../components/HeroSection/HeroSection";
import TrustBar from "../../components/TrustBar/TrustBar";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import ProductCard from "../../components/ProductCard/ProductCard";
import Footer from "../../components/Footer/Footer";
import { getProducts } from "../../services/productService";


import ac from "../../assets/categories/ac.jpg";
import bathroom from "../../assets/categories/bathroom.jpg";
import bluetooth from "../../assets/categories/bluetooth-headphones.jpg";
import cleaning from "../../assets/categories/cleaning.jpg";
import curtains from "../../assets/categories/Curtains.jpg";
import earbuds from "../../assets/categories/earbuds.jpg";
import gamingHeadset from "../../assets/categories/gaming-headset.jpg";
import lamp from "../../assets/categories/lamp.jpg";
import laundry from "../../assets/categories/laundry.jpg";
import microwave from "../../assets/categories/microwave.jpg";
import ref from "../../assets/categories/ref.jpg";
import sofa from "../../assets/categories/sofa.jpg";
import sony from "../../assets/categories/sony-headphones.jpg";
import storage from "../../assets/categories/storage.jpg";
import wallArt from "../../assets/categories/wallArt.jpg";
import washingMachine from "../../assets/categories/washingMashine.webp";
const categories = [
  {
    title: "Appliances for your home | Up to 55% off",
    count: "Air Conditioners, Refrigerators",
    images: [ac, ref, washingMachine, microwave]
  },

  {
    title: "Revamp your home in style",
    count: "Cushion covers, Figurines & more",
    images: [sofa, wallArt, lamp, curtains]
  },

  {
    title: "Deals on Home Essentials",
    count: "Cleaning supplies, Bathroom",
    images: [cleaning, bathroom, storage, laundry]
  },

  {
    title: "Up to 75% off | Headphones",
    count: "In-ear, Over-ear, Wireless",
    images: [earbuds, bluetooth, sony, gamingHeadset]
  }
];
export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#f3f3f3" }}>
      <Navbar />
      <HeroSection />
      <TrustBar />

      <div className="max-w-screen-xl mx-auto px-4">
        
    {/* Categories grid — Amazon-style panels */}

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">

  {categories.map((cat) => (

    <div
      key={cat.title}
      onClick={() => navigate("/products")}
      className="bg-white p-4 cursor-pointer hover:shadow-md transition-shadow"
      style={{ borderRadius: "4px" }}
    >

      <h3 className="font-bold text-base mb-3 leading-snug">
        {cat.title}
      </h3>

      <div className="grid grid-cols-2 gap-2 mb-3">

        {cat.images.map((image, index) => (

          <div
            key={index}
            className="overflow-hidden rounded bg-gray-100"
          >

            <img
              src={image}
              alt={cat.title}
              className="w-full h-28 object-cover hover:scale-105 transition duration-300"
            />

          </div>

        ))}

      </div>

      <p className="text-sm text-gray-700">
        {cat.count}
      </p>

      <p className="text-sm text-blue-600 hover:text-orange-500 mt-1">
        See more
      </p>

    </div>

  ))}

</div>

        {/* Deal banner */}
        <div
          className="mt-4 p-6 text-white relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #FF9900 0%, #FF6600 100%)", borderRadius: "4px" }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-white/80 mb-1">✨ LIMITED TIME OFFER</p>
              <h2 className="text-3xl font-black">Great Indian Sale</h2>
              <p className="text-white/90 mt-1">Up to 80% off on Electronics, Fashion & more</p>
            </div>
            <button
              onClick={() => navigate("/products")}
              className="btn-amazon font-bold px-8 py-3 whitespace-nowrap"
            >
              Shop Now ›
            </button>
          </div>
        </div>

        {/* Featured Products */}
        <div className="mt-4 bg-white p-4" style={{ borderRadius: "4px" }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Featured Products</h2>
            <button
              onClick={() => navigate("/products")}
              className="text-sm text-blue-600 hover:text-orange-500"
            >
              See all deals ›
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse bg-gray-100 h-64 rounded" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {products.slice(0, 10).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-gray-500">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-lg font-medium">No products available yet.</p>
              <p className="text-sm mt-1">Check back soon!</p>
            </div>
          )}
        </div>

      {/* Category cards row */}

<div className="mt-4 bg-white p-6 shadow-sm">

  <h2 className="text-2xl font-bold mb-5">
    Shop by Category
  </h2>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">

    {[
      {
        title: "Electronics",
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
      },
      {
        title: "Fashion",
        image:
          "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500"
      },
      {
        title: "Gaming",
        image:
          "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500"
      },
      {
        title: "Books",
        image:
          "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500"
      },
      {
        title: "Home & Kitchen",
        image:
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=500"
      },
      {
        title: "Sports",
        image:
          "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500"
      }
    ].map((category) => (

      <div
        key={category.title}
        className="
        bg-white
        border
        border-gray-200
        rounded-lg
        overflow-hidden
        cursor-pointer
        hover:shadow-lg
        hover:-translate-y-1
        transition-all
        duration-300
        "
      >

        <img
          src={category.image}
          alt={category.title}
          className="
          w-full
          h-36
          object-cover
          "
        />

        <div className="p-3">

          <h3
            className="
            font-semibold
            text-center
            text-gray-800
            "
          >
            {category.title}
          </h3>

          <p
            className="
            text-center
            text-blue-600
            text-sm
            mt-1
            "
          >
            Explore →
          </p>

        </div>

      </div>

    ))}

  </div>

</div>

        {/* Second row of products */}
        {products.length > 10 && (
          <div className="mt-4 bg-white p-4" style={{ borderRadius: "4px" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">More Products You'll Love</h2>
              <button onClick={() => navigate("/products")} className="text-sm text-blue-600 hover:text-orange-500">
                See all ›
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {products.slice(10, 20).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-8">
        <Footer />
      </div>
    </div>
  );
}
