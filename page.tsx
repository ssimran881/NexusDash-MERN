"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async (e: any) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/signup", { name, email, password });
      alert("Signup Successful! Now Login.");
      router.push("/login");
    } catch (err) {
      alert("Signup Failed!");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "50px" }}>
      <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "10px", width: "300px" }}>
        <h2>Signup</h2>
        <input placeholder="Name" onChange={(e) => setName(e.target.value)} required style={{padding: "10px"}} />
        <input placeholder="Email" type="email" onChange={(e) => setEmail(e.target.value)} required style={{padding: "10px"}} />
        <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} required style={{padding: "10px"}} />
        <button type="submit" style={{ padding: "10px", background: "#00d1b2", color: "white", border: "none", cursor: "pointer" }}>Sign Up</button>
      </form>
    </div>
  );
}