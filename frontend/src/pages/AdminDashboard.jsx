import { useEffect, useState, useCallback } from "react";
import { Navigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import NoticeForm from "../components/NoticeForm";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function AdminDashboard() {
  const { admin, loading: authLoading } = useAuth();
  const [notices, setNotices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingNotice, setEditingNotice] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchAll = useCallback(() => {
    api.get("/notices", { params: { sort: "newest" } }).then((res) => setNotices(res.data.notices));
  }, []);

  useEffect(() => {
    fetchAll();
    api.get("/notices/meta/categories").then((res) => setCategories(res.data.categories));
  }, [fetchAll]);

  if (!authLoading && !admin) {
    return <Navigate to="/admin/login" replace />;
  }

  const clearBanners = () => {
    setMessage("");
    setError("");
  };

  const handleSubmit = async (formData) => {
    clearBanners();
    setSubmitting(true);
    try {
      if (editingNotice) {
        await api.put(`/notices/${editingNotice._id}`, formData);
        setMessage("Notice updated.");
      } else {
        await api.post("/notices", formData);
        setMessage("Notice posted to the board.");
      }
      setEditingNotice(null);
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the notice.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this notice from the board?")) return;
    clearBanners();
    try {
      await api.delete(`/notices/${id}`);
      setMessage("Notice removed.");
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the notice.");
    }
  };

  return (
    <div className="dashboard-grid">
      <div className="panel">
        <h2>{editingNotice ? "Edit notice" : "Post a new notice"}</h2>
        {message && <div className="success-banner">{message}</div>}
        {error && <div className="error-banner">{error}</div>}
        <NoticeForm
          categories={categories}
          editingNotice={editingNotice}
          onSubmit={handleSubmit}
          onCancelEdit={() => setEditingNotice(null)}
          submitting={submitting}
        />
      </div>

      <div className="panel">
        <h2>All notices ({notices.length})</h2>
        {notices.length === 0 && <p className="hint">No notices posted yet.</p>}
        {notices.map((n) => (
          <div className="admin-notice-row" key={n._id}>
            <div>
              <h4>{n.title}</h4>
              <span className="meta-line">
                {n.category} · Posted {formatDate(n.createdAt)}
                {n.expiresAt ? ` · Expires ${formatDate(n.expiresAt)}` : ""}
              </span>
            </div>
            <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
              <button className="icon-btn" onClick={() => setEditingNotice(n)}>
                Edit
              </button>
              <button className="icon-btn icon-btn--danger" onClick={() => handleDelete(n._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}