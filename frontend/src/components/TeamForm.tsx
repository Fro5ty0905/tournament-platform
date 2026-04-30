import { useState } from "react";

export function TeamForm({ onCreate }: { onCreate: (name: string) => Promise<void> }) {
  const [name, setName] = useState("");

  return (
    <form
      className="inline-form"
      onSubmit={async (e) => {
        e.preventDefault();
        await onCreate(name);
        setName("");
      }}
    >
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Назва команди" />
      <button type="submit">Створити команду</button>
    </form>
  );
}
