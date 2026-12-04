import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  deleteMaintenanceTask,
  fetchCategorii,
  fetchMaintenanceTask,
  updateMaintenanceTask,
} from "../api.js";
import TaskForm from "../components/TaskForm.jsx";
import styles from "./MaintenanceDetailPage.module.css";

export default function MaintenanceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;

    Promise.all([fetchMaintenanceTask(id), fetchCategorii()])
      .then(([dateTask, dateCategorii]) => {
        if (!ignore) {
          setTask(dateTask);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Intervenția nu a putut fi încărcată.");
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSave(modificari) {
    const actualizat = await updateMaintenanceTask(task.id, modificari);
    setTask(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi „${task.title}”?`)) return;
    try {
      await deleteMaintenanceTask(task.id);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Intervenția nu a putut fi ștearsă.");
    }
  }

  if (loading) {
    return (
      <p className="info" role="status" data-testid="loading">
        Se încarcă intervenția...
      </p>
    );
  }

  if (error && !task) {
    return (
      <section className="panel">
        <p className="error" role="alert" data-testid="error">
          Intervenția nu a putut fi încărcată: {error}
        </p>
        <Link to="/" className={styles.back}>Înapoi la intervenții</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>Înapoi la intervenții</Link>
      {editare ? (
        <>
          <h2>Editează intervenția</h2>
          <TaskForm
            categorii={categorii}
            initial={task}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button className={styles.cancel} onClick={() => setEditare(false)}>
            Renunță
          </button>
        </>
      ) : (
        <>
          <h2 className={task.completed ? styles.completed : undefined} data-testid="detail-title">
            {task.title}
          </h2>
          <dl className={styles.fields}>
            <dt>Categorie</dt>
            <dd>{task.category || "Fără categorie"}</dd>
            <dt>Descriere</dt>
            <dd>{task.description || "Fără descriere."}</dd>
            <dt>Stare</dt>
            <dd>{task.completed ? "Efectuată" : "Activă"}</dd>
            <dt>Creat la</dt>
            <dd>{new Date(task.created_at).toLocaleString("ro-RO")}</dd>
          </dl>
          {error && (
            <p className="error" role="alert" data-testid="error">
              {error}
            </p>
          )}
          <div className={styles.actions}>
            <button className="btn" onClick={() => setEditare(true)} data-testid="detail-edit">
              Editează
            </button>
            <button className="btn-danger" onClick={handleDelete} data-testid="detail-delete">
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}
