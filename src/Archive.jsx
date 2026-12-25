import React, { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

const filters = ["All", "Photographs", "Videos", "Audio", "Documents", "Articles"];

export default function Archive() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    supabase
      .from("archive_items")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        setItems(data || []);
        setMessage(error ? "Could not load the archive. Please refresh." : "");
      });
  }, []);

  const shown = items.filter((i) => filter === "All" || i.category === filter);
  const fileUrl = (path) =>
    supabase.storage.from("archive").getPublicUrl(path).data.publicUrl;

  return (
    <div style={{ marginTop: 40 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            style={{ padding: "8px 16px", cursor: "pointer", border: "1px solid #355c47",
              background: filter === f ? "#355c47" : "transparent",
              color: filter === f ? "#fff" : "#355c47" }}>
            {f}
          </button>
        ))}
      </div>

      {message && <p>{message}</p>}
      {!message && shown.length === 0 && <p>Nothing here yet.</p>}

      <div style={{ display: "grid", gap: 24, marginTop: 24,
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
        {shown.map((item) => {
          const url = item.file_path ? fileUrl(item.file_path) : null;
          return (
            <article key={item.id} style={{ borderTop: "2px solid #a6843f", paddingTop: 12 }}>
              {url && item.category === "Photographs" && (
                <img src={url} alt={item.title} loading="lazy" style={{ width: "100%" }} />
              )}
              {url && item.category === "Videos" && (
                <video src={url} controls preload="metadata" style={{ width: "100%" }} />
              )}
              {url && item.category === "Audio" && (
                <audio src={url} controls preload="none" style={{ width: "100%" }} />
              )}
              <h3>{item.title}</h3>
              {item.description && <p style={{ whiteSpace: "pre-wrap" }}>{item.description}</p>}
              {url && (item.category === "Documents" || item.category === "Articles") && (
                <a href={url} target="_blank" rel="noreferrer">Open file</a>
              )}
              {item.link_url?.startsWith("https://") && (
                <a href={item.link_url} target="_blank" rel="noreferrer">Open link</a>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
