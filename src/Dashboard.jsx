import React, { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [email, setEmail] = useState("");

  const ADMIN_ID = "baa79df4-6d73-469b-81c5-69c40011419f";

  useEffect(() => {
    async function checkAdmin() {
      const { data } = await supabase.auth.getUser();
      const user = data?.user;

      if (user && user.id === ADMIN_ID) {
        setEmail(user.email || "");
        setAuthorized(true);
      } else {
        await supabase.auth.signOut();
        window.location.href = "/admin";
      }

      setLoading(false);
    }

    checkAdmin();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/admin";
  }

  if (loading) return <p>Loading dashboard...</p>;

  if (!authorized) return null;

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Gowarikh Balochistan</h1>
      <h2>Admin Dashboard</h2>

      <p>Welcome, Administrator</p>
      <p>Logged in as: {email}</p>

      <hr />

      <h3>Archive Management</h3>
      <p>Manage photographs, videos, audio, documents and articles.</p>

      <button onClick={logout}>Logout</button>
    </main>
  );
}
