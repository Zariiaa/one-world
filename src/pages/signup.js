import { supabase } from "../lib/supabaseClient";
import { useState } from "react"; 

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("model");

  const handleSignup = async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    const user = data.user || data.session?.user;

    const { error: dbError } = await supabase.from("profiles").insert([
      {
        id: user.id,
        email: email,
        role: role,
      },
    ]);

    if (dbError) {
      alert(dbError.message);
      return;
    }

    alert("Account created successfully!");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Sign Up - One World</h1>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="model">Model</option>
        <option value="agency">Agency</option>
      </select>

      <br />

      <button onClick={handleSignup}>Create Account</button>
    </div>
  );
}