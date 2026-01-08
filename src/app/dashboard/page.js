"use client";

import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  async function onLogout() {
    const res = await fetch("/api/logout", {
      method: "POST",
    });

    if (res.ok) {
      router.push("/login");
    }
  }

  return (
    <div>
      <h1>This is Dashboard</h1>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}
