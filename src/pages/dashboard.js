import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const { data: userData } = await supabase.auth.getUser();

    if (!userData?.user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userData.user.id)
      .single();

    if (error) {
      console.log(error);
    } else {
      setProfile(data);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Dashboard - One World</h1>

      {loading ? (
        <p>Loading...</p>
      ) : profile ? (
        <>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Role:</strong> {profile.role}</p>
          <p><strong>Bio:</strong> {profile.bio}</p>
          <p><strong>Location:</strong> {profile.location}</p>
        </>
      ) : (
        <p>No profile found</p>
      )}

      <br />

      <a href="/profile">Edit Profile</a>
      <br />
      <a href="/models">Browse Models</a>
    </div>
  );
}