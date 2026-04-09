"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="center">
      <div className="glass">
        <h1 className="title">🔥 Premium Wallpapers</h1>
        <p>Download HD wallpapers instantly</p>

        <button className="btn" onClick={() => router.push("/login")}>
          Let's Go 🚀
        </button>
      </div>
    </div>
  );
}