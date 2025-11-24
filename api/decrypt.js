const CryptoJS = require("crypto-js");

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { text, pass } = req.body || {};
  if (typeof text !== "string" || typeof pass !== "string") {
    return res
      .status(400)
      .json({ error: "Invalid request: provide `text` and `pass` strings" });
  }

  try {
    const decrypted = CryptoJS.AES.decrypt(text, pass).toString(
      CryptoJS.enc.Utf8
    );
    return res.status(200).json({ decryptedData: decrypted });
  } catch (err) {
    return res.status(500).json({ error: "Decryption failed" });
  }
}
