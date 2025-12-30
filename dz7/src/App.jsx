import { useState } from "react";
import { useAuthStore } from "./store";

export default function App() {
  const [email, setEmail] = useState("eve.holt@reqres.in");
  const [password, setPassword] = useState("cityslicka");

  const { login, message } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Пароль"
      />

      <button type="submit">Войти</button>

      {message && <p>{message}</p>}
    </form>
  );
}
