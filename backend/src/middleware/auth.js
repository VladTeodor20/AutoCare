import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
  const [scheme, token, extra] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token || extra) {
    return res.status(401).json({ error: "Autentificare necesară" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    const id = Number(payload.sub);
    if (!Number.isInteger(id) || id <= 0 || typeof payload.email !== "string") {
      return res.status(401).json({ error: "Token invalid sau expirat" });
    }
    req.user = { id, email: payload.email };
    return next();
  } catch {
    return res.status(401).json({ error: "Token invalid sau expirat" });
  }
}
