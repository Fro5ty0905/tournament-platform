import { useState } from "react";
import { api } from "../api";

export function RegisterPage() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  return (
    <section className="auth-page">
      <h2>Реєстрація</h2>
      <form
        className="card form-stack"
        onSubmit={async (e) => {
          e.preventDefault();
          await api("/auth/register", {
            method: "POST",
            body: JSON.stringify({ displayName, email, password }),
          });
          setMessage("Обліковий запис успішно створено");
        }}
      >
        <label>Ім'я<input value={displayName} onChange={(e) => setDisplayName(e.target.value)} /></label>
        <label>Email<input value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Пароль<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        <button type="submit">Створити обліковий запис</button>
        {message && <div className="success">{message}</div>}
      </form>
    </section>
  );
}
