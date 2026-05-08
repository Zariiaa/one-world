import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function ModelProfile() {
  const router = useRouter();
  const { id } = router.query;

  const [model, setModel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchModel();
  }, [id]);

  const fetchModel = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single();

    if (!error) {
      setModel(data);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div style={{ padding: 40 }}>
        Loading profile...
      </div>
    );
  }

  if (!model) {
    return (
      <div style={{ padding: 40 }}>
        Profile not found
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Arial", background: "#f5f6f8", minHeight: "100vh" }}>
      
      {/* TOP BANNER */}
      <div
        style={{
          height: 220,
          background: "linear-gradient(135deg, #111, #444)",
        }}
      />

      {/* PROFILE CONTAINER */}
      <div style={{ padding: 20, marginTop: -70, maxWidth: 900, marginLeft: "auto", marginRight: "auto" }}>
        
        {/* HEADER SECTION */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          
          {/* AVATAR */}
          <img
            src={model.avatar_url || "https://via.placeholder.com/140"}
            style={{
              width: 140,
              height: 140,
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid white",
              background: "white",
            }}
          />

          {/* INFO */}
          <div>
            <h1 style={{ margin: 0, fontSize: 28 }}>
              {model.name || "Unnamed Model"}
            </h1>

            <p style={{ color: "gray", marginTop: 5 }}>
              📍 {model.location || "Not set"}
            </p>

            <button
              style={{
                marginTop: 10,
                padding: "10px 14px",
                border: "none",
                borderRadius: 8,
                background: "black",
                color: "white",
                cursor: "pointer",
              }}
            >
              Contact Model
            </button>
          </div>
        </div>

        {/* ABOUT SECTION */}
        <div style={{ marginTop: 30 }}>
          <h2>About</h2>
          <p style={{ color: "#444", lineHeight: 1.6 }}>
            {model.bio || "No bio added yet."}
          </p>
        </div>

        {/* STATS / PLACEHOLDER SECTION */}
        <div
          style={{
            marginTop: 30,
            padding: 20,
            background: "white",
            borderRadius: 12,
          }}
        >
          <h3>Profile Info</h3>
          <p>Email: {model.email}</p>
          <p>Role: {model.role}</p>
        </div>
      </div>
    </div>
  );
}