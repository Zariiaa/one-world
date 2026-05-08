import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: 50, fontFamily: "Arial" }}>
      <h1>One World</h1>

      <p>
        A global platform connecting models and agencies.
      </p>

      <div style={{ marginTop: 20 }}>
        <Link href="/signup">Sign Up</Link>
        <br />
        <Link href="/login">Login</Link>
      </div>
    </div>
  );
}