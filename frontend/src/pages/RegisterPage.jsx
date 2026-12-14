import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

const PAROLA_MIN = 8;

export default function RegisterPage() {
  const { user, verificare, register } = useAuth();
  const navigate = useNavigate();
  const [nume, setNume] = useState("");
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [confirmare, setConfirmare] = useState("");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  if (verificare) {
    return <p className="info" role="status">Se verifică sesiunea...</p>;
  }
  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setEroare("");
    if (!nume.trim()) {
      setEroare("Numele este obligatoriu.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEroare("Email invalid.");
      return;
    }
    if (parola.length < PAROLA_MIN) {
      setEroare(`Parola trebuie să aibă minimum ${PAROLA_MIN} caractere.`);
      return;
    }
    if (parola !== confirmare) {
      setEroare("Parolele nu coincid.");
      return;
    }

    setTrimite(true);
    try {
      await register(nume.trim(), email, parola);
      navigate("/", { replace: true });
    } catch (error) {
      setEroare(error instanceof Error ? error.message : "Înregistrarea nu a reușit.");
    } finally {
      setTrimite(false);
    }
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <h2>Cont nou</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Nume
          <input
            type="text"
            value={nume}
            onChange={(event) => setNume(event.target.value)}
            autoComplete="name"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
        </label>
        <label>
          Parolă
          <input
            type="password"
            value={parola}
            onChange={(event) => setParola(event.target.value)}
            autoComplete="new-password"
          />
        </label>
        <label>
          Confirmă parola
          <input
            type="password"
            value={confirmare}
            onChange={(event) => setConfirmare(event.target.value)}
            autoComplete="new-password"
          />
        </label>
        {eroare && <p className="error" role="alert">{eroare}</p>}
        <button className={styles.submit} type="submit" disabled={trimite}>
          {trimite ? "Se creează..." : "Creează cont"}
        </button>
      </form>
      <p className={styles.alt}>
        Ai deja cont? <Link to="/login">Autentifică-te</Link>
      </p>
    </section>
  );
}
