import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function Login() {
  const {
    user,
    isAdmin,
    loading,
    authError,
    login,
  } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  async function manejarEnvio(e) {
    e.preventDefault();
    setError(null);
    setSending(true);

    try {
      await login(email.trim(), password);
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      setError(
        "No se pudo iniciar sesión. Revisá el correo y la contraseña."
      );
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return <p role="status">Comprobando sesión y permisos...</p>;
  }

  if (user && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const mensaje = error
    || authError
    || (user ? "Esta cuenta no tiene permisos de administrador." : null);

  return (
    <section>
      <h1>Acceso de administrador</h1>

      <form
        className="formulario-login"
        onSubmit={manejarEnvio}
      >
        <label htmlFor="email">
          Correo electrónico
        </label>

        <input
          id="email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">
          Contraseña
        </label>

        <input
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {mensaje && (
          <p className="mensaje-error" role="alert">
            {mensaje}
          </p>
        )}

        <button
          type="submit"
          className="boton"
          disabled={sending}
        >
          {sending ? "Ingresando..." : "Iniciar sesión"}
        </button>

        <Link to="/" className="enlace-volver">
          Volver a la tienda
        </Link>
      </form>
    </section>
  );
}