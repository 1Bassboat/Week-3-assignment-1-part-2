import { useState, useEffect } from "react";

export default function StreamList() {
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("");

  // Optional: sanity log so you know the component mounted
  useEffect(() => {
    console.log("StreamList mounted");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !platform.trim()) return;

    // Requirement: log input to the console
    console.log({ title, platform });

    // Optional UX: clear fields after logging
    setTitle("");
    setPlatform("");
  };

  return (
    <section style={{ padding: "2rem" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem", color: "#243b53" }}>
        Home
      </h1>
      <p style={{ marginBottom: "1.5rem" }}>
        Welcome to StreamList. Enter a title and platform and submit.
      </p>

      <form onSubmit={handleSubmit} style={formStyles.form}>
        <div style={formStyles.row}>
          <label htmlFor="title" style={formStyles.label}>
            Title
          </label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Dune: Part Two"
            style={formStyles.input}
          />
        </div>

        <div style={formStyles.row}>
          <label htmlFor="platform" style={formStyles.label}>
            Platform
          </label>
          <input
            id="platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            placeholder="e.g., Max, Netflix, Prime Video"
            style={formStyles.input}
          />
        </div>

        <button type="submit" style={formStyles.button}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 18, marginRight: 6 }}
          >
            send
          </span>
          Submit
        </button>
      </form>
    </section>
  );
}

/* Inline styles used by the component */
const formStyles = {
  form: {
    maxWidth: 560,
    background: "#ffffff",
    padding: "1.25rem",
    borderRadius: 12,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    border: "1px solid #e5e7eb",
  },
  row: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "1rem",
  },
  label: { fontWeight: 600, marginBottom: 6 },
  input: {
    padding: "0.65rem 0.8rem",
    borderRadius: 8,
    border: "1px solid #cfd8e3",
    outline: "none",
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    background: "#3f51b5",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "0.6rem 1rem",
    cursor: "pointer",
    transition: "background 0.3s ease",
  },
};
