import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="board-header">
      <div className="board-header__row">
        <div>
          <h1 className="board-title">
            <span className="board-title__pin" />
            Smart Notice Board
          </h1>
          <p className="board-subtitle">Department of Computer Science · Est. 2026</p>
        </div>

        <nav style={{ display: "flex", gap: 10 }}>
          <Link className="nav-link" to="/">
            Board
          </Link>
          {admin ? (
            <>
              <Link className="nav-link" to="/admin/dashboard">
                Dashboard
              </Link>
              <button className="nav-link nav-link--primary" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <Link className="nav-link nav-link--primary" to="/admin/login">
              Admin login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}