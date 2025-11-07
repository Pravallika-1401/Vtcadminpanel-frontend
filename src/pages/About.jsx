import { useState, useEffect } from "react";
import axios from "axios";
import Card from "../components/Card";
import Loader from "../components/Loader";
import { Save, Edit2, X, Plus, Trash2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function About() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [description, setDescription] = useState("");
  const [stats, setStats] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch about section data
  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_URL}/about`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      if (res.data.success) {
        setAbout(res.data.data);
        setDescription(res.data.data.description);
        setStats(res.data.data.stats || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch about section");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const token = localStorage.getItem("token");
      const res = await axios.put(
        `${API_URL}/about`,
        { description, stats },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        setAbout(res.data.data);
        setSuccess("About section updated successfully!");
        setEditMode(false);
        setTimeout(() => setSuccess(""), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update about section");
    } finally {
      setSaving(false);
    }
  };

  const handleStatChange = (index, field, value) => {
    const newStats = [...stats];
    newStats[index][field] = value;
    setStats(newStats);
  };

  const addStat = () => {
    setStats([...stats, { icon: "📊", title: "", value: "" }]);
  };

  const removeStat = (index) => {
    setStats(stats.filter((_, i) => i !== index));
  };

  const handleCancel = () => {
    setDescription(about.description);
    setStats(about.stats);
    setEditMode(false);
    setError("");
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-teal-700">About Section</h1>
        {!editMode ? (
          <button
            onClick={() => setEditMode(true)}
            className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all duration-200 hover:scale-105 shadow-md"
          >
            <Edit2 size={18} />
            Edit
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 bg-gray-400 text-white rounded-xl hover:bg-gray-500 transition-all duration-200 hover:scale-105 shadow-md"
            >
              <X size={18} />
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-200 hover:scale-105 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={18} />
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        )}
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-xl">
          {success}
        </div>
      )}
      {error && (
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-xl">
          {error}
        </div>
      )}

      {/* Description Section */}
      <Card title="Description">
        {editMode ? (
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none min-h-[120px] resize-y"
            placeholder="Enter about description..."
          />
        ) : (
          <p className="text-gray-700 leading-relaxed">{description}</p>
        )}
      </Card>

      {/* Stats Section */}
      <Card title="Statistics">
        <div className="space-y-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex gap-3 items-start p-4 bg-white/60 rounded-xl border border-teal-100"
            >
              {editMode ? (
                <>
                  <input
                    type="text"
                    value={stat.icon}
                    onChange={(e) =>
                      handleStatChange(index, "icon", e.target.value)
                    }
                    className="w-16 p-2 text-center text-2xl border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    placeholder="🎯"
                  />
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={stat.title}
                      onChange={(e) =>
                        handleStatChange(index, "title", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      placeholder="Stat title"
                    />
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) =>
                        handleStatChange(index, "value", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      placeholder="Stat value"
                    />
                  </div>
                  <button
                    onClick={() => removeStat(index)}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition"
                  >
                    <Trash2 size={20} />
                  </button>
                </>
              ) : (
                <>
                  <div className="text-3xl">{stat.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-teal-700">{stat.title}</h3>
                    <p className="text-gray-600">{stat.value}</p>
                  </div>
                </>
              )}
            </div>
          ))}

          {editMode && (
            <button
              onClick={addStat}
              className="w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed border-teal-300 text-teal-600 rounded-xl hover:bg-teal-50 transition"
            >
              <Plus size={20} />
              Add New Stat
            </button>
          )}
        </div>
      </Card>
    </div>
  );
}