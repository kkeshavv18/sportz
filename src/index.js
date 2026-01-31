import express from "express";

const app = express();
const PORT = 8000;

// JSON middleware
app.use(express.json());

// GET route that returns a short message
app.get("/", (req, res) => {
  res.json({ message: "Hello, World!" });
});

// Start server and log URL
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
