import { Router } from "express";
import { parseId, valideazaInterventie } from "../validation.js";

const router = Router();

let maintenanceTasks = [
  {
    id: 1,
    title: "Schimb ulei motor",
    description: "Înlocuirea uleiului și a filtrului de ulei",
    category: "Motor",
    completed: false,
  },
  {
    id: 2,
    title: "Verificare frâne",
    description: "Verificarea plăcuțelor și discurilor de frână",
    category: "Frâne",
    completed: true,
  },
  {
    id: 3,
    title: "Verificare anvelope",
    description: "Verificarea presiunii și a uzurii anvelopelor",
    category: "Anvelope",
    completed: false,
  },
  {
    id: 4,
    title: "Schimb filtru aer",
    description: "Înlocuirea filtrului de aer al motorului",
    category: "Filtre",
    completed: false,
  },
  {
    id: 5,
    title: "Verificare baterie",
    description: "Verificarea stării bateriei și a încărcării",
    category: "Electric",
    completed: true,
  },
];
let nextId = 6;

function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }

  const index = maintenanceTasks.findIndex((task) => task.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Intervenția nu există" });
  }
  return index;
}

router.get("/", (req, res) => {
  res.json(maintenanceTasks);
});

router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(maintenanceTasks[index]);
});

router.post("/", (req, res) => {
  const { erori, date } = valideazaInterventie(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const task = { id: nextId++, ...date };
  maintenanceTasks.push(task);
  res.status(201).json(task);
});

router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  const { erori, date } = valideazaInterventie(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  maintenanceTasks[index] = { ...maintenanceTasks[index], ...date };
  res.json(maintenanceTasks[index]);
});

router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  maintenanceTasks.splice(index, 1);
  res.status(204).end();
});

export default router;
