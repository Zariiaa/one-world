import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import Link from "next/link";

export default function Models() {
  const [models, setModels] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchModels();
  }, []);

  const fetchModels = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("role", "model");

    if (!error) {
      setModels(data);
    }

    setLoading(false);
  };

  const filteredModels = models.filter((model) => {
    const text = (
      (model.name || "") +
      " " +
      (model.bio || "") +
      " " +
      (model.location || "")
    ).toLowerCase();

    return text.includes(search.toLowerCase());
  });

  // FEATURED MODELS (first 2 for now)
  const featured = models.slice(0, 2);

  return (
    <div
      style={{
        padding: 40,
        background: "#f5f6f8",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      {/* HEADER */}
      <h1 style={{ fontSize: 32, marginBottom: 5 }}>
        Discover Models
      </h1>

      <p style={{ color: "#666", marginBottom: 20 }}>
        Browse and connect with models worldwide
      </p>

      {/* SEARCH */}
      <input
        placeholder="Search models..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: 12,
          width: "100%",
          maxWidth: 450,
          marginBottom: 25,
          borderRadius: 10,
          border: "1px solid #ddd",
        }}
      />

      {/* FEATURED SECTION */}
      {!loading && featured.length > 0 && (
        <div style={{ marginBottom: 30 }}>
          <h2 style={{ marginBottom: 10 }}>⭐ Featured Models</h2>

          <div
            style={{
              display: "flex",
              gap: 15,
              overflowX: "auto",
              paddingBottom: 10,
            }}
          >
            {featured.map((model) => (
              <div
                key={model.id}
                style={{
                  minWidth: 200,
                  background: "white",
                  borderRadius: 12,
                  padding: 15,
                  textAlign: "center",
                  boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
                }}
              >
                <img
                  src={
                    model.avatar_url ||
                    "https://via.placeholder.com/100"
                  }
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: 10,
                  }}
                />

                <h4>{model.name || "Model"}</h4>

                <Link href={`/model/${model.id}`}>
                  View →
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* GRID */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {filteredModels.map((model) => (
            <div
              key={model.id}
              style={{
                background: "white",
                borderRadius: 16,
                padding: 18,
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                textAlign: "center",
              }}
            >
              <img
                src={
                  model.avatar_url ||
                  "https://via.placeholder.com/120"
                }
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: 10,
                }}
              />

              <h3>{model.name || "Unnamed Model"}</h3>

              <p style={{ fontSize: 13, color: "#666" }}>
                {model.bio || "No bio yet"}
              </p>

              <p style={{ fontSize: 12 }}>
                📍 {model.location || "Not set"}
              </p>

              <div style={{ marginTop: 10 }}>
                <Link href={`/model/${model.id}`}>
                  View Profile →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}