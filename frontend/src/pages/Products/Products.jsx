import { useEffect, useState } from "react";
import {useSearchParams,useParams} from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import ProductCard from "../../components/ProductCard/ProductCard";
import Footer from "../../components/Footer/Footer";
import { getProducts, getProductsByCategory} from "../../services/productService";
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest Arrivals" },
];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const { category } = useParams();
  useEffect(() => {

  const fetchProducts = async () => {

    try {

      const data = category
        ? await getProductsByCategory(category)
        : await getProducts();

      setProducts(data);
      setFiltered(data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);
    }
  };

  fetchProducts();

}, [category]);
  useEffect(() => {
    let result = [...products];
    if (searchQuery) {
      result = result.filter(p =>
        p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sort === "price_asc") result.sort((a, b) => a.price - b.price);
    else if (sort === "price_desc") result.sort((a, b) => b.price - a.price);
    setFiltered(result);
  }, [products, searchQuery, sort, priceRange]);

  return (
    <div className="min-h-screen" style={{ background: "#f3f3f3" }}>
      <Navbar />

      <div className="max-w-screen-xl mx-auto px-4 py-4">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-600 mb-3">
          ShopSphere.in › {searchQuery ? `Search results for "${searchQuery}"` : "All Products"}
        </p>

        <div className="flex gap-4">
          {/* Sidebar filters */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <div className="bg-white p-4 mb-3" style={{ borderRadius: "4px", border: "1px solid #ddd" }}>
              <h3 className="font-bold text-sm mb-3 border-b pb-2">Department</h3>
              {["All", "Electronics", "Fashion", "Gaming", "Books", "Home & Kitchen"].map(dept => (
                <div key={dept} className="text-sm text-blue-600 cursor-pointer hover:text-orange-500 py-1">
                  {dept}
                </div>
              ))}
            </div>

            <div className="bg-white p-4 mb-3" style={{ borderRadius: "4px", border: "1px solid #ddd" }}>
              <h3 className="font-bold text-sm mb-3 border-b pb-2">Customer Review</h3>
              {[4, 3, 2, 1].map(stars => (
                <div key={stars} className="flex items-center gap-1 text-sm cursor-pointer hover:text-orange-500 py-1">
                  <span className="text-yellow-500">{"★".repeat(stars)}{"☆".repeat(4-stars)}</span>
                  <span className="text-blue-600 text-xs">& Up</span>
                </div>
              ))}
            </div>

            <div className="bg-white p-4" style={{ borderRadius: "4px", border: "1px solid #ddd" }}>
              <h3 className="font-bold text-sm mb-3 border-b pb-2">Price</h3>
              {[
                [0, 1000, "Under ₹1,000"],
                [1000, 5000, "₹1,000 – ₹5,000"],
                [5000, 20000, "₹5,000 – ₹20,000"],
                [20000, 1000000, "Above ₹20,000"],
              ].map(([min, max, label]) => (
                <div
                  key={label}
                  onClick={() => setPriceRange([min, max])}
                  className="text-sm text-blue-600 cursor-pointer hover:text-orange-500 py-1"
                >
                  {label}
                </div>
              ))}
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            {/* Sort bar */}
            <div className="bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 mb-3" style={{ borderRadius: "4px", border: "1px solid #ddd" }}>
              <p className="text-sm text-gray-700">
                {searchQuery ? (
                  <>1-{filtered.length} of {filtered.length} results for <strong>"{searchQuery}"</strong></>
                ) : (
                  <>{filtered.length} results</>
                )}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="text-sm border border-gray-300 px-2 py-1 focus:outline-none"
                  style={{ borderRadius: "3px" }}
                >
                  {sortOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="animate-pulse bg-white h-64 rounded" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white p-12 text-center" style={{ borderRadius: "4px" }}>
                <div className="text-5xl mb-4">🔍</div>
                <h2 className="text-xl font-bold">No results found</h2>
                <p className="text-gray-500 mt-2 text-sm">Try different keywords or filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {filtered.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
