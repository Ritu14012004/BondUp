import express from "express";

const app = express();
const PORT = 3001;

app.get("/", (req, res) => {
  res.send("Hello, TypeScript + Express!");
});
app.get("/signup", (req, res) => {
  res.send("signup");
});
app.get("/signin", (req, res) => {
  res.send("signin");
});
app.get("/chat", (req, res) => {
  res.send("chat page");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

