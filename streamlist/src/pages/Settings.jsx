import { useEffect, useState } from "react";

export default function Settings() {
  const [fill, setFill] = useState(0);

  useEffect(() => {
    document.body.style.setProperty("--icon-fill", String(fill));
    return () => document.body.style.removeProperty("--icon-fill");
  }, [fill]);

  return (
    <div>
      <h2 className="row" style={{ gap: 8 }}>
        <span className="icon">settings</span> Settings
      </h2>
      <p style={{ marginTop: 8 }}>
        Toggle Material Symbols between outlined and filled.
      </p>
      <div className="tools">
        <button className="icon-btn" onClick={() => setFill(0)}>
          <span className="icon">contrast</span> Outlined
        </button>
        <button className="icon-btn" onClick={() => setFill(1)}>
          <span className="icon">contrast</span> Filled
        </button>
      </div>
      <style>
        {`.icon{font-variation-settings:"FILL" var(--icon-fill,0),"wght" 400,"GRAD" 0,"opsz" 24 !important;}`}
      </style>
    </div>
  );
}
