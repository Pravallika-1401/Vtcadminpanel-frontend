
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthProvider from "./auth/AuthContext";
import Login from "./auth/Login";
import ProtectedRoute from "./auth/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Hero from "./pages/Hero";
import Contacts from "./pages/Contacts";
import Products from "./pages/Products";
import Photos from "./pages/Photos";
import Videos from "./pages/Videos";
import About from "./pages/About";
import AdminLayout from "./layouts/AdminLayout";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-teal-50 text-gray-800">
          <Routes>
            {/* Public route */}
            <Route path="/" element={<Login />} />

            {/* ✅ Protected routes under shared AdminLayout */}
            <Route
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/hero" element={<Hero />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/products" element={<Products />} />
              <Route path="/photos" element={<Photos />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/about" element={<About />} />
            </Route>
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
