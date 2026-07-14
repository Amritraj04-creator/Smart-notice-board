import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  category: "General",
  priority: "Normal",
  expiresAt: "",
};

export default function NoticeForm({ categories, editingNotice, onSubmit, onCancelEdit, submitting }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingNotice) {
      setForm({
        title: editingNotice.title,
        description: editingNotice.description,
        category: editingNotice.category,
        priority: editingNotice.priority,
        expiresAt: editingNotice.expiresAt ? editingNotice.expiresAt.slice(0, 10) : "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingNotice]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      expiresAt: form.expiresAt || null,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={form.title}
          onChange={handleChange("title")}
          required
          maxLength={150}
          placeholder="e.g. Mid-term exam schedule released"
        />
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={form.description}
          onChange={handleChange("description")}
          required
          maxLength={3000}
          placeholder="Write the full notice text..."
        />
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <select id="category" value={form.category} onChange={handleChange("category")}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="priority">Priority</label>
        <select id="priority" value={form.priority} onChange={handleChange("priority")}>
          <option value="Normal">Normal</option>
          <option value="High">High</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="expiresAt">Expires on (optional)</label>
        <input
          id="expiresAt"
          type="date"
          value={form.expiresAt}
          onChange={handleChange("expiresAt")}
        />
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn btn--block" type="submit" disabled={submitting}>
          {submitting ? "Saving..." : editingNotice ? "Update notice" : "Post notice"}
        </button>
        {editingNotice && (
          <button
            type="button"
            className="icon-btn"
            onClick={onCancelEdit}
            style={{ whiteSpace: "nowrap" }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}