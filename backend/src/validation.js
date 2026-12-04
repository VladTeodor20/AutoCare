export const CATEGORII = ["Motor", "Frâne", "Anvelope", "Filtre", "Electric"];

const TITLU_MAX = 100;
const DESCRIERE_MAX = 1000;

export function valideazaInterventie(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
      erori.push("title este obligatoriu");
    } else if (body.title.trim().length > TITLU_MAX) {
      erori.push(`title are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.title = body.title.trim();
    }
  }

  if (!partial || body.description !== undefined) {
    if (body.description !== undefined && typeof body.description !== "string") {
      erori.push("description trebuie să fie text");
    } else if (
      typeof body.description === "string" &&
      body.description.trim().length > DESCRIERE_MAX
    ) {
      erori.push(`description are maximum ${DESCRIERE_MAX} de caractere`);
    } else if (typeof body.description === "string") {
      date.description = body.description.trim();
    } else if (!partial) {
      date.description = "";
    }
  }

  if (!partial || body.category !== undefined) {
    const categorie = body.category ?? "Motor";
    if (!CATEGORII.includes(categorie)) {
      erori.push(`category trebuie să fie una din: ${CATEGORII.join(", ")}`);
    } else {
      date.category = categorie;
    }
  }

  if (!partial || body.completed !== undefined) {
    if (body.completed !== undefined && typeof body.completed !== "boolean") {
      erori.push("completed trebuie să fie true sau false");
    } else if (typeof body.completed === "boolean") {
      date.completed = body.completed;
    } else if (!partial) {
      date.completed = false;
    }
  }

  return { erori, date };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
