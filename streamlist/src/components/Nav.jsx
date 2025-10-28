import { NavLink } from "react-router-dom";

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(248, 249, 250, 0.7)",
    borderBottom: "1px solid rgb(229, 231, 235)",
    padding: "0.75rem 2rem",
    gap: "2rem",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontWeight: 700,
    fontSize: "1.5rem",
  },
  icon: {
    verticalAlign: "middle",
    marginRight: "0.25rem",
  },
  menu: {
    display: "flex",
    listStyle: "none",
    gap: "1.25rem",
    margin: 0,
    padding: 0,
  },
  link: {
    display: "flex",
    alignItems: "center",
    gap: "0.35rem",
    textDecoration: "none",
    color: "#3f51b5",
    fontWeight: 500,
  },
  active: {
    background: "rgba(63, 81, 181, 0.1)",
    borderRadius: 10,
    padding: "0.35rem 0.65rem",
  },
};

export default function Nav() {
  return (
    <nav style={styles.nav} className="nav">
      <h2 style={styles.logo}>
        <span className="material-symbols-outlined" style={styles.icon}>list_alt</span>
        StreamList
      </h2>

      <ul style={styles.menu}>
        <li>
          <NavLink to="/" end style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.active : {}) })}>
            <span className="material-symbols-outlined">home</span>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/movies" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.active : {}) })}>
            <span className="material-symbols-outlined">movie</span>
            Movies
          </NavLink>
        </li>
        <li>
          <NavLink to="/cart" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.active : {}) })}>
            <span className="material-symbols-outlined">shopping_cart</span>
            Cart
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.active : {}) })}>
            <span className="material-symbols-outlined">info</span>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
