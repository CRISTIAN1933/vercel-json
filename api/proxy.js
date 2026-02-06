import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    // URL de destino que quieres proxiar
    const url = req.query.url;

    if (!url) {
      return res.status(400).json({ error: "No URL provided" });
    }

    // Hacer fetch al recurso original
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({ error: "Failed to fetch resource" });
    }

    const contentType = response.headers.get("content-type") || "application/json";
    const data = await response.text(); // lo devolvemos tal cual

    // Headers CORS
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", contentType);

    res.status(200).send(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}