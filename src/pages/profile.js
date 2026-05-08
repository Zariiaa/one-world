import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Profile() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadImage = async () => {
    if (!file) return null;

    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("avatars")
      .upload(fileName, file);

    if (error) {
      console.log(error);
      return null;
    }

    const { data } = supabase.storage
      .from("avatars")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const updateProfile = async () => {
    setLoading(true);

    const { data: userData } = await supabase.auth.getUser();

    if (!userData?.user) {
      alert("Not logged in");
      setLoading(false);
      return;
    }

    const imageUrl = await uploadImage();

    const { error } = await supabase
      .from("profiles")
      .update({
        name,
        bio,
        location,
        avatar_url: imageUrl,
      })
      .eq("id", userData.user.id);

    if (error) {
      alert(error.message);
    } else {
      alert("Profile updated!");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Edit Profile</h1>

      <input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Bio"
        onChange={(e) => setBio(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Location"
        onChange={(e) => setLocation(e.target.value)}
      />
      <br /><br />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <br /><br />

      <button onClick={updateProfile} disabled={loading}>
        {loading ? "Saving..." : "Save Profile"}
      </button>
    </div>
  );
}
