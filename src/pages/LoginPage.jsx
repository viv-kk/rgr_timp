import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { token, authError, setAuthError, login } = useAuth();
  const [pending, setPending] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    setAuthError("");
    setPending(true);
    const formData = new FormData(event.currentTarget);
    const ok = await login(formData.get("username"), formData.get("password"));
    setPending(false);
    if (ok) {
      event.currentTarget.reset();
    }
  }

  if (token) {
    return <Navigate to="/sales" replace />;
  }

  return (
    <main className="container login-container">
      <section className="login-intro card">
        <p className="eyebrow">Учебный проект РГР</p>
        <h1>Event Security</h1>
        <p className="muted">Контроль продажи и прохода по одноразовому QR-коду.</p>
        <p className="muted">Тестовые сотрудники: admin / admin123, cashier / cashier123</p>
      </section>
      <form className="card login-card" onSubmit={handleLogin}>
        <h2>Вход в систему</h2>
        <label>
          Логин
          <input name="username" required />
        </label>
        <label>
          Пароль
          <input name="password" type="password" required />
        </label>
        <button type="submit" disabled={pending}>
          {pending ? "Входим..." : "Войти"}
        </button>
        {authError && <p className="error">{authError}</p>}
      </form>
    </main>
  );
}
