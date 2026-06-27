import { useNavigate } from "react-router-dom";

export default function CategoryCard({ title, emoji, count, image }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate("/products")}
      className="bg-white border border-gray-200 p-3 cursor-pointer hover:shadow-md transition-shadow"
      style={{ borderRadius: "4px" }}
    >
      {image ? (
        <img src={image} alt={title} className="w-full h-32 object-cover mb-2" />
      ) : (
        <div className="w-full h-32 flex items-center justify-center text-5xl mb-2 bg-gray-50">
          {emoji}
        </div>
      )}
      <h3 className="font-bold text-sm text-gray-900">{title}</h3>
      <p className="text-xs text-blue-600 hover:text-orange-500 mt-1">{count}</p>
      <p className="text-xs text-blue-600 hover:text-orange-500 mt-1">See more</p>
    </div>
  );
}
