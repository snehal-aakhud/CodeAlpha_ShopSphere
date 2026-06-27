import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Register() {
const [form, setForm] = useState({
  fullName: "",
  email: "",
  password: "",
  phone: ""
});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/auth/register", { ...form, role: "USER" });
      navigate("/");
    } catch (err) {
  console.log(err);
  console.log(err.response);

  setError(
    err.response?.data?.message ||
    JSON.stringify(err.response?.data) ||
    err.message
  );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-8 pb-16" style={{ background: "#f3f3f3" }}>
      <div onClick={() => navigate("/")} className="cursor-pointer mb-6">
        <span className="text-3xl font-bold" style={{ color: "#FF9900", fontFamily: "serif" }}>Shop</span>
        <span className="text-3xl font-bold text-gray-900" style={{ fontFamily: "serif" }}>Sphere</span>
        <span className="text-sm text-gray-500">.in</span>
      </div>

      <div className="bg-white w-full max-w-sm px-6 py-5" style={{ border: "1px solid #d5d9d9", borderRadius: "4px" }}>
        <h1 className="text-2xl font-normal mb-4">Create account</h1>

        {error && (
          <div className="text-sm p-3 mb-4 border rounded" style={{ background: "#FDECEA", borderColor: "#c40000", color: "#c40000" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleRegister}>
          {[
  { label: "Your name", name: "fullName", type: "text" },
  { label: "Mobile number", name: "phone", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Password", name: "password", type: "password" }
].map(field => (
            <div key={field.name} className="mb-4">
              <label className="block text-sm font-bold mb-1">{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
                style={{ border: "1px solid #888", borderRadius: "3px" }}
              />
            </div>
          ))}

          <button type="submit" disabled={loading} className="btn-amazon w-full py-2 font-normal text-sm">
            {loading ? "Creating Account..." : "Continue"}
          </button>

          <p className="text-xs text-gray-600 mt-4 leading-relaxed">
            By creating an account, you agree to ShopSphere's{" "}
            <span className="text-blue-600 cursor-pointer hover:underline">Conditions of Use</span> and{" "}
            <span className="text-blue-600 cursor-pointer hover:underline">Privacy Notice</span>.
          </p>
        </form>

        <div className="border-t mt-5 pt-4">
          <p className="text-xs text-gray-600">
            Already have an account?{" "}
            <span onClick={() => navigate("/")} className="text-blue-600 cursor-pointer hover:underline">
              Sign in ›
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
