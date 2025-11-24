// const express = require("express");
// const cors = require("cors");
// const path = require("path");
// const fs = require("fs");
// const CryptoJS = require("crypto-js");

// const app = express();
// const PORT = process.env.PORT || 4000;

// app.use(cors());
// app.use(express.json());

// app.get("/api/ping", (req, res) => {
//   res.json({ ok: true, time: new Date().toISOString() });
// });
// const frontDist = path.join(__dirname, "..", "encrypto-front", "dist");
// if (fs.existsSync(frontDist)) {
//   app.use(express.static(frontDist));
//   app.get("*", (req, res) => {
//     res.sendFile(path.join(frontDist, "index.html"));
//   });
// } else {
//   app.get("/", (req, res) => {
//     res.send(
//       "<h2>encrypto-back running</h2><p>Front build not found. Run `npm run build` in `encrypto-front` then restart this server to serve the front.</p>"
//     );
//   });
// }

// app.post("/api/encrypt", (req, res) => {
//   const { text, pass } = req.body;

//   const hash = CryptoJS.AES.encrypt(text, pass).toString();
//   res.json({ hash });
// });

// app.post("/api/decrypt", (req, res) => {
//   const { text, pass } = req.body;
//   const match = CryptoJS.AES.decrypt(text, pass).toString(CryptoJS.enc.Utf8);

//   var decryptedData = match.toString(CryptoJS.enc.Utf8);

//   res.json({ decryptedData });
// });

// app.listen(PORT, () => {
//   console.log(`encrypto-back listening on http://localhost:${PORT}`);
// });
