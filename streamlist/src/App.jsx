import { Routes, Route, NavLink } from "react-router-dom";
import StreamList from "./pages/StreamList.jsx";
import Movies from "./pages/Movies.jsx";
import About from "./pages/About.jsx";
import Settings from "./pages/Settings.jsx";

export default function App() {
  // Apply "pill" plus "active" when on the route
  const pill = ({ isActive }) => `pill${isActive ? " active" : ""}`;

  return (
    <>
      <nav className="nav">
        <NavLink to="/" end className={pill}>
          <span className="icon" aria-hidden>home</span>
          <span>Home</span>
        </NavLink>

        <NavLink to="/movies" className={pill}>
          <span className="icon" aria-hidden>movie</span>
          <span>Movies</span>
        </NavLink>

        <NavLink to="/about" className={pill}>
          <span className="icon" aria-hidden>info</span>
          <span>About</span>
        </NavLink>

        <NavLink to="/settings" className={pill}>
          <span className="icon" aria-hidden>settings</span>
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="container">
        <div className="panel">
          <Routes>
            <Route path="/" element={<StreamList />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/about" element={<About />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </>
  );
}
