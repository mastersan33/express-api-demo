const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET /hello route
app.get("/hello", (req, res) => {
  res.send("Hello World");
});

// POST /user route
app.post("/user", (req, res) => {
  const { name } = req.body;
  console.log(`User received: ${name}`);
  res.send("User Added");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
