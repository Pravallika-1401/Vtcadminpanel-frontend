import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axiosInstance";
import { AuthContext } from "./AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    
    <div className="flex items-center justify-center h-screen w-screen bg-gradient-to-br from-teal-300 via-emerald-200 to-green-100 overflow-hidden m-0 p-0">

      {/* Animated floating blobs */}
      <div className="absolute w-[700px] h-[700px] bg-teal-300/30 rounded-full blur-3xl animate-float -top-40 -left-40"></div>
      <div className="absolute w-[600px] h-[600px] bg-teal-400/20 rounded-full blur-2xl animate-float-slow bottom-20 right-20"></div>
      <div className="absolute w-[400px] h-[400px] bg-cyan-200/30 rounded-full blur-3xl animate-float top-1/3 left-1/2 -translate-x-1/2"></div>

      {/* Centered login form */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/80 backdrop-blur-2xl p-10 rounded-2xl shadow-2xl w-[90%] max-w-md border border-teal-100 animate-fadeIn"
      >
        <h2 className="text-3xl font-extrabold text-center text-teal-700 mb-6 tracking-wide">
          VTC Corporation Admin
        </h2>

        {error && (
          <p className="text-red-500 text-center text-sm mb-3">{error}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full py-3 text-white font-semibold bg-gradient-to-r from-teal-600 to-teal-500 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform duration-300"
        >
          Login
        </button>
      </form>
    </div>
  );
}
