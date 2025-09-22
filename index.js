const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/hello", (req, res) => {
  const name = req.query.name || "Stranger";
  res.send(`Hello ${name}`);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
