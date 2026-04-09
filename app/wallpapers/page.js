"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Wallpapers() {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    setMounted(true);
    const isAuth = localStorage.getItem("auth");
    setAuth(isAuth === "true");
  }, []);

  if (!mounted || auth === null) return null;

  if (!auth) {
    return (
      <div className="center">
        <div className="glass">
          <h2>🔒 Login Required</h2>
          <button className="btn" onClick={() => router.push("/login")}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const wallpapers = ["/IMG1.jpg", "/IMG4.jpg", "/IMG3.jpg" , "/IMG6.jpg" , "/IMG7.jpg" ,"/IMG11.jpg" , 
    "/IMG8.jpg", "/IMG9.jpg", "/IMG10.jpg"
  ];

  return (
    <div style={{ padding: "40px" }}>
      
      {/* 🔥 HEADER WITH LOGOUT */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px"
      }}>
        <h1>Wallpapers</h1>

        <button
          className="btn"
          onClick={() => {
            localStorage.removeItem("auth");
            router.push("/");
          }}
        >
          Logout
        </button>
      </div>

      <div className="grid">
        {wallpapers.map((src, i) => (
          <div className="card" key={i}>
            <img src={src} />
            <a href={src} download className="download">⬇</a>
          </div>
        ))}
      </div>
    </div>
  );
}