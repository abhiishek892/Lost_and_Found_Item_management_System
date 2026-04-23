import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="topbar">
      <Link className="brand" to="/">
        Lost & Found
      </Link>

      <nav className="navlinks">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/lost-items">Lost Items</NavLink>
        <NavLink to="/found-items">Found Items</NavLink>
        {token && <NavLink to="/add-item">Add Item</NavLink>}
        {token && <NavLink to="/dashboard">Dashboard</NavLink>}
      </nav>

      <div className="authbox">
        {token ? (
          <>
            <span className="welcome">Hi, {user?.name || "User"}</span>
            <button className="ghost-btn" type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="ghost-btn" to="/login">
              Login
            </Link>
            <Link className="solid-btn" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
