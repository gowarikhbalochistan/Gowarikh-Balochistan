 import React, { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

const ADMIN_ID = "baa79df4-6d73-469b-81c5-69c40011419f";
const categories = ["Photographs", "Videos", "Audio", "Documents", "Articles"];
const field = { display: "block", width: "100%", boxSizing: "border-box", padding: 10, marginBottom: 12 };

export default function Dashboard() {
  const [authorized, setAuthorized] = useState(false);
  const [email, setEmail] = useState("");
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadItems() {
    const { data, error } = await supabase
      .from("archive_items")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setStatus("Error: " + error.message);
    else setItems(data);
  }

  useEffect(() => {
    async function checkAdmin() {
      const { data } = await supabase.auth.getUser();
      const user = data?.user;
      if (user && user.id === ADMIN_ID) {
        setEmail(user.email || "");
        setAuthorized(true);
        loadItems();
      } else {
        await supabase.auth.signOut();
        window.location.href = "/admin";
      }
    }
    checkAdmin();
  }, []);

  async function upload(e) {
    e.preventDefault();
    const form = e.target;
    const values = new FormData(form);
    const file = values.get("file");
    const link = values.get("link").trim();
    const description = values.get("description").trim();
    if (!file.size && !link && !description) {
      setStatus("Add a file, a link or some text.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setStatus("File is over 50 MB. Put it on YouTube and paste the link.");
      return;
    }
    setBusy(true);
    setStatus("Uploading...");

    let path = null;
    if (file.size) {
      const ext = file.name.split(".").pop().toLowerCase().replace(/[^a-z0-9]/g, "");
      path = `${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from("archive").upload(path, file);
      if (error) {
        setStatus("Upload failed: " + error.message);
        setBusy(false);
        return;
      }
    }

    const { error } = await supabase.from("archive_items").insert({
      title: values.get("title").trim(),
      category: values.get("category"),
      description,
      file_path: path,
      link_url: link || null,
    });

    if (error) {
      if (path) await supabase.storage.from("archive").remove([path]);
      setStatus("Save failed: " + error.message);
    } else {
      setStatus("Published.");
      form.reset();
      loadItems();
    }
    setBusy(false);
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    if (item.file_path) {
      const { error } = await supabase.storage.from("archive").remove([item.file_path]);
      if (error) return setStatus("Delete failed: " + error.message);
    }
    const { error } = await supabase.from("archive_items").delete().eq("id", item.id);
    setStatus(error ? "Delete failed: " + error.message : "Deleted.");
    loadItems();
  }

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/admin";
  }

  if (!authorized) return <p>Loading dashboard...</p>;

  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: 24, fontFamily: "Arial" }}>
      <h1>Admin Dashboard</h1>
      <p>Logged in as: {email}</p>
      <p><a href="/">View website</a> <button onClick={logout}>Logout</button></p>

      <form onSubmit={upload}>
        <h2>Add to the archive</h2>
        <input name="title" placeholder="Title" required style={field} />
        <select name="category" style={field}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <textarea name="description" placeholder="Description or article text" rows="6" style={field} />
        <input type="file" name="file" accept="image/*,video/*,audio/*,.pdf" style={field} />
        <input type="url" name="link" placeholder="Or a link (https://...)" style={field} />
        <button disabled={busy} style={{ ...field, background: "#355c47", color: "#fff", border: 0 }}>
          {busy ? "Uploading..." : "Publish"}
        </button>
        <p role="status">{status}</p>
      </form>

      <h2>Published items</h2>
      {items.length === 0 && <p>Nothing published yet.</p>}
      {items.map((item) => (
        <p key={item.id}>
          <strong>{item.title}</strong> ({item.category}){" "}
          <button onClick={() => remove(item)}>Delete</button>
        </p>
      ))}
    </main>
  );
}
