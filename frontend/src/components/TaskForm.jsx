import { useState } from "react";
import styles from "./TaskForm.module.css";

const TITLU_MAX = 100;
const GOL = {
  title: "",
  description: "",
  categorie_id: null,
  completed: false,
};

export default function TaskForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă intervenția",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [titlu, setTitlu] = useState(initial.title || "");
  const [descriere, setDescriere] = useState(initial.description || "");
  const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
  const [efectuata, setEfectuata] = useState(Boolean(initial.completed));
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const text = titlu.trim();
    if (text === "") return "Titlul este obligatoriu.";
    if (text.length > TITLU_MAX) {
      return `Titlul poate avea maximum ${TITLU_MAX} de caractere.`;
    }
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);
    try {
      await onSubmit({
        title: titlu.trim(),
        description: descriere.trim(),
        categorie_id: categorieId,
        completed: efectuata,
      });
      if (resetDupaSalvare) {
        setTitlu(GOL.title);
        setDescriere(GOL.description);
        setCategorieId(GOL.categorie_id);
        setEfectuata(GOL.completed);
      }
    } catch (err) {
      setEroare(err instanceof Error ? err.message : "Intervenția nu a putut fi salvată.");
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label className={styles.label} htmlFor="form-title">Titlu</label>
      <input
        className={styles.input}
        id="form-title"
        type="text"
        value={titlu}
        onChange={(event) => setTitlu(event.target.value)}
        placeholder="Ex: Schimb ulei motor"
        maxLength={TITLU_MAX}
        aria-invalid={Boolean(eroare)}
        disabled={trimite}
        data-testid="form-title"
      />

      <label className={styles.label} htmlFor="form-description">Descriere</label>
      <input
        className={styles.input}
        id="form-description"
        type="text"
        value={descriere}
        onChange={(event) => setDescriere(event.target.value)}
        placeholder="Detalii despre intervenție (opțional)"
        disabled={trimite}
        data-testid="form-description"
      />

      <label className={styles.label} htmlFor="form-categorie_id">Categorie</label>
      <select
        className={styles.input}
        id="form-categorie_id"
        value={categorieId ?? ""}
        onChange={(event) =>
          setCategorieId(event.target.value === "" ? null : Number(event.target.value))
        }
        disabled={trimite}
        data-testid="form-categorie_id"
      >
        <option value="">Fără categorie</option>
        {categorii.map((categorie) => (
          <option key={categorie.id} value={categorie.id}>
            {categorie.nume}
          </option>
        ))}
      </select>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={efectuata}
            onChange={(event) => setEfectuata(event.target.checked)}
            disabled={trimite}
            data-testid="form-completed"
          />
          Efectuată
        </label>
      )}

      {eroare && (
        <p className="error" id="form-error" role="alert" data-testid="form-error">
          {eroare}
        </p>
      )}
      <button className={styles.submitButton} type="submit" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}
