const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function NoticeCard({ notice, isAdmin, onEdit, onDelete }) {
  return (
    <article className={`notice-card ${notice.priority === "High" ? "notice-card--high" : ""}`}>
      <span className={`stamp stamp--${notice.category}`}>{notice.category}</span>
      <h3>{notice.title}</h3>
      <p>{notice.description}</p>
      <div className="notice-card__meta">
        <span>Posted {formatDate(notice.createdAt)}</span>
        {notice.expiresAt && <span>Expires {formatDate(notice.expiresAt)}</span>}
      </div>

      {isAdmin && (
        <div className="notice-card__actions">
          <button className="icon-btn" onClick={() => onEdit(notice)}>
            Edit
          </button>
          <button className="icon-btn icon-btn--danger" onClick={() => onDelete(notice._id)}>
            Delete
          </button>
        </div>
      )}
    </article>
  );
}