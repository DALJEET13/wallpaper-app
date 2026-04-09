"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isLogin ? "/api/login" : "/api/signup";

    const res = await fetch(url, {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("auth", "true");
      router.push("/wallpapers");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="center">
      <div className="glass">
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>

        <form onSubmit={handleSubmit}>
          <input onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="btn">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p
          className="toggle-text"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Create Account" : "Already have account?"}
        </p>
      </div>
    </div>
  );
}