export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="app-footer">
      <div className="inner">
        <div className="muted">© {year} StreamList</div>
        <div>
          <a href="#" aria-label="Privacy">Privacy</a>
          {" · "}
          <a href="#" aria-label="Terms">Terms</a>
        </div>
      </div>
    </footer>
  );
}
