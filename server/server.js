const express = require("express");
const app = express();

const users = [
  { id: 1, name: "Тимур" },
  { id: 2, name: "Андрій" },
  { id: 3, name: "Олена" }
];

app.get("/api", (req, res) => {
  res.json({ status: "ok", users });
});

app.listen(5000, () => {
  console.log("🚀 Сервер працює на http://localhost:5000");
});
