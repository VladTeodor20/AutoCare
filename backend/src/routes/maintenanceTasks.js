import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaInterventie } from "../validation.js";

const router = Router();
const DEMO_USER_ID = 1;

const SELECT_TASK = `
  SELECT t.id, t.title, t.description, t.completed, t.categorie_id,
         c.nume AS category, t.created_at
  FROM maintenance_tasks t
  LEFT JOIN categorii c ON c.id = t.categorie_id
`;

function mapTask(row) {
  return { ...row, completed: Boolean(row.completed) };
}

async function getTask(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_TASK} WHERE t.id = ? AND t.user_id = ?`,
    [id, userId],
  );
  return rows.length ? mapTask(rows[0]) : null;
}

async function loadTask(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }

  const task = await getTask(id, DEMO_USER_ID);
  if (!task) {
    res.status(404).json({ error: "Intervenția nu există" });
    return null;
  }
  return task;
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_TASK} WHERE t.user_id = ? ORDER BY t.completed ASC, t.created_at DESC, t.id DESC`,
    [DEMO_USER_ID],
  );
  res.json(rows.map(mapTask));
});

router.get("/:id", async (req, res) => {
  const task = await loadTask(req, res);
  if (task) res.json(task);
});

router.post("/", async (req, res) => {
  const { erori, date } = valideazaInterventie(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const [result] = await pool.query(
    `INSERT INTO maintenance_tasks
      (user_id, categorie_id, title, description, completed)
     VALUES (?, ?, ?, ?, ?)`,
    [
      DEMO_USER_ID,
      date.categorie_id,
      date.title,
      date.description,
      date.completed,
    ],
  );
  res.status(201).json(await getTask(result.insertId, DEMO_USER_ID));
});

router.patch("/:id", async (req, res) => {
  const task = await loadTask(req, res);
  if (!task) return;

  const { erori, date } = valideazaInterventie(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE maintenance_tasks SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), task.id, DEMO_USER_ID],
  );
  res.json(await getTask(task.id, DEMO_USER_ID));
});

router.delete("/:id", async (req, res) => {
  const task = await loadTask(req, res);
  if (!task) return;

  await pool.query(
    "DELETE FROM maintenance_tasks WHERE id = ? AND user_id = ?",
    [task.id, DEMO_USER_ID],
  );
  res.status(204).end();
});

export default router;
