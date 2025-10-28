import { useEffect, useMemo, useRef, useState } from "react";

const STORAGE_KEY = "streamlist.items.v1";
const uid = () => (crypto.randomUUID?.() ?? String(Date.now() + Math.random()));

export default function StreamList() {
  // State variables required by the brief
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
    catch { return []; }
  });
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | completed
  const inputRef = useRef(null);
  const editRef = useRef(null);

  // Persist to localStorage
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }, [items]);

  useEffect(() => { inputRef.current?.focus(); }, []);
  useEffect(() => { if (editingId) editRef.current?.focus(); }, [editingId]);

  const filtered = useMemo(() => {
    if (filter === "active") return items.filter(i => !i.completed);
    if (filter === "completed") return items.filter(i => i.completed);
    return items;
  }, [items, filter]);

  const activeCount = items.filter(i => !i.completed).length;

  // Add item (clears input after submit)
  function handleAdd(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setItems(prev => [{ id: uid(), text, completed: false, createdAt: Date.now() }, ...prev]);
    setInput("");
  }

  function toggleComplete(id) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, completed: !i.completed } : i));
  }
  function startEdit(id, text) { setEditingId(id); setEditText(text); }
  function saveEdit(id) {
    const t = editText.trim(); if (!t) return;
    setItems(prev => prev.map(i => i.id === id ? { ...i, text: t } : i));
    setEditingId(null); setEditText("");
  }
  function cancelEdit() { setEditingId(null); setEditText(""); }
  function remove(id) { setItems(prev => prev.filter(i => i.id !== id)); }
  function clearCompleted() { setItems(prev => prev.filter(i => !i.completed)); }

  function keyHandler(e, id) {
    if (e.key === "Enter") saveEdit(id);
    if (e.key === "Escape") cancelEdit();
  }

  return (
    <div>
      <header className="row" style={{ justifyContent: "space-between" }}>
        <h1 className="row" style={{ gap: 8 }}>
          <span className="icon" aria-hidden>checklist</span> StreamList
        </h1>
        <button className="icon-btn" onClick={clearCompleted} title="Clear completed">
          <span className="icon">delete_sweep</span> Clear Completed
        </button>
      </header>

      <form onSubmit={handleAdd} className="row" style={{ marginTop: 16 }}>
        <input
          ref={inputRef}
          className="input"
          placeholder="Add an item and press Enter…"
          value={input}
          onChange={e => setInput(e.target.value)}
          aria-label="New item"
        />
        <button className="btn brand" type="submit" title="Add">
          <span className="icon" aria-hidden>add</span> Add
        </button>
      </form>

      <div className="tools">
        <button className="icon-btn" aria-pressed={filter==="all"} onClick={()=>setFilter("all")} title="Show all">
          <span className="icon">select_all</span> All
        </button>
        <button className="icon-btn" aria-pressed={filter==="active"} onClick={()=>setFilter("active")} title="Show active">
          <span className="icon">radio_button_unchecked</span> Active
        </button>
        <button className="icon-btn" aria-pressed={filter==="completed"} onClick={()=>setFilter("completed")} title="Show completed">
          <span className="icon">task_alt</span> Completed
        </button>
      </div>

      <div className="count">{activeCount} item{activeCount !== 1 ? "s" : ""} left</div>

      <div className="list">
        {filtered.map(item => (
          <div key={item.id} className={`item ${item.completed ? "completed" : ""}`}>
            <button className="icon-btn" onClick={() => toggleComplete(item.id)}
              aria-pressed={item.completed}
              title={item.completed ? "Mark as active" : "Mark as completed"}>
              <span className="icon">{item.completed ? "check_circle" : "circle"}</span>
            </button>

            <div>
              {editingId === item.id ? (
                <input
                  ref={editRef}
                  className="input"
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  onKeyDown={e => keyHandler(e, item.id)}
                  aria-label="Edit item text"
                />
              ) : (
                <div className="text">{item.text}</div>
              )}
              <div className="meta">{new Date(item.createdAt).toLocaleString()}</div>
            </div>

            <div className="row">
              {editingId === item.id ? (
                <>
                  <button className="icon-btn" onClick={() => saveEdit(item.id)} title="Save">
                    <span className="icon">save</span>
                  </button>
                  <button className="icon-btn btn warn" onClick={cancelEdit} title="Cancel">
                    <span className="icon">close</span>
                  </button>
                </>
              ) : (
                <>
                  <button className="icon-btn" onClick={() => startEdit(item.id, item.text)} title="Edit">
                    <span className="icon">edit</span>
                  </button>
                  <button className="icon-btn btn danger" onClick={() => remove(item.id)} title="Delete">
                    <span className="icon">delete</span>
                  </button>
                </>
              )}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="item">
            <span className="icon" aria-hidden>info</span>
            <div className="text">No items to show. Add one above!</div>
          </div>
        )}
      </div>
    </div>
  );
}
