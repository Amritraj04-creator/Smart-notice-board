import NoticeCard from "./NoticeCard";

export default function NoticeList({ notices, loading, isAdmin, onEdit, onDelete }) {
  if (loading) {
    return <div className="empty-state">Loading notices...</div>;
  }

  if (!notices.length) {
    return (
      <div className="empty-state">
        No notices match your search yet. Try a different keyword or category.
      </div>
    );
  }

  return (
    <div className="notice-grid">
      {notices.map((notice) => (
        <NoticeCard
          key={notice._id}
          notice={notice}
          isAdmin={isAdmin}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}