import { useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("Admin123!");
  const [error, setError] = useState("");

  return (
    <section className="auth-page">
      <h2>Вхід</h2>
      <form
        className="card form-stack"
        onSubmit={async (e) => {
          e.preventDefault();
          setError("");
          try {
            const data = await api<{ token: string; user: any }>("/auth/login", {
              method: "POST",
              body: JSON.stringify({ email, password }),
            });
            login(data.token, data.user);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Помилка входу");
          }
        }}
      >
        <label>Email<input value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Пароль<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <div className="error">{error}</div>}
        <button type="submit">Увійти</button>
      </form>
    </section>
  );
}
