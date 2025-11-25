api/index.js
export default function handler(req, res) {
  const email = req.query.email || "email-not-provided";

  res.status(200).json({
    ok: true,
    message: "Correo recibido correctamente",
    email: email
  });
}
