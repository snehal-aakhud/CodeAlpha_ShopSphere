import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await loginUser({ email, password });
      localStorage.setItem("token", response.token);
      localStorage.setItem("userEmail", email);
      navigate("/home");
    } catch (err) {
      setError("Incorrect email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-8 pb-16" style={{ background: "#f3f3f3" }}>
      
      {/* Logo */}
      <div onClick={() => navigate("/")} className="cursor-pointer mb-6">
        <span className="text-3xl font-bold" style={{ color: "#FF9900", fontFamily: "serif" }}>Shop</span>
        <span className="text-3xl font-bold text-gray-900" style={{ fontFamily: "serif" }}>Sphere</span>
        <span className="text-sm text-gray-500">.in</span>
      </div>

      {/* Login card */}
      <div
        className="bg-white w-full max-w-sm px-6 py-5"
        style={{ border: "1px solid #d5d9d9", borderRadius: "4px" }}
      >
        <h1 className="text-2xl font-normal mb-4">Sign in</h1>

        {error && (
          <div
            className="text-sm p-3 mb-4 border rounded"
            style={{ background: "#FDECEA", borderColor: "#c40000", color: "#c40000" }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <label className="block text-sm font-bold mb-1">Email or mobile phone number</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 text-sm border focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
            style={{ border: "1px solid #888", borderRadius: "3px" }}
          />

          <label className="block text-sm font-bold mb-1 mt-4">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3 py-2 text-sm border focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
            style={{ border: "1px solid #888", borderRadius: "3px" }}
          />

          <button
            type="submit"
            disabled={loading}
            className="btn-amazon w-full py-2 mt-4 font-normal text-sm"
          >
            {loading ? "Signing in..." : "Continue"}
          </button>

          <p className="text-xs text-gray-600 mt-4 leading-relaxed">
            By continuing, you agree to ShopSphere's{" "}
            <span className="text-blue-600 cursor-pointer hover:text-orange-500 hover:underline">Conditions of Use</span>
            {" "}and{" "}
            <span className="text-blue-600 cursor-pointer hover:text-orange-500 hover:underline">Privacy Notice</span>.
          </p>
        </form>

        <div className="border-t mt-5 pt-4">
          <p className="text-xs text-gray-500 mb-2 font-bold">Buying for work?</p>
          <p className="text-xs text-blue-600 cursor-pointer hover:text-orange-500 hover:underline">
            Create a free business account
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full max-w-sm mt-6 flex items-center gap-3">
        <div className="flex-1 h-px bg-gray-300" />
        <span className="text-xs text-gray-500">New to ShopSphere?</span>
        <div className="flex-1 h-px bg-gray-300" />
      </div>

      {/* Create account */}
      <button
        onClick={() => navigate("/register")}
        className="w-full max-w-sm mt-3 py-2 text-sm border border-gray-400 bg-white hover:bg-gray-50 transition"
        style={{ borderRadius: "3px" }}
      >
        Create your ShopSphere account
      </button>

      {/* Footer */}
      <div className="mt-10 text-center">
        <div className="flex justify-center gap-4 text-xs text-blue-600">
          <span className="cursor-pointer hover:text-orange-500 hover:underline">Conditions of Use</span>
          <span className="cursor-pointer hover:text-orange-500 hover:underline">Privacy Notice</span>
          <span className="cursor-pointer hover:text-orange-500 hover:underline">Help</span>
        </div>
        <p className="text-xs text-gray-500 mt-2">© 1996–2026, ShopSphere.in, Inc. or its affiliates</p>
      </div>
    </div>
  );
}
