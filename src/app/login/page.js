"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });

  const router = useRouter();

  async function onSubmitHandler(e) {
    e.preventDefault();

    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formValues),
    });

    if (res.ok) {
      router.push("/dashboard");
    } else {
      alert("Login Failed");
    }
  }

  return (
    <div>
      <h1>Login Page</h1>

      <form onSubmit={onSubmitHandler}>
        <label>Email</label>
        <input
          type="email"
          value={formValues.email}
          onChange={(e) =>
            setFormValues({ ...formValues, email: e.target.value })
          }
        />

        <br />

        <label>Password</label>
        <input
          type="password"
          value={formValues.password}
          onChange={(e) =>
            setFormValues({ ...formValues, password: e.target.value })
          }
        />

        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
