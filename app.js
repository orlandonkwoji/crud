const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// In-memory data store
let items = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" },
];

// Create
app.post("/items", (req, res) => {
  const newItem = { id: items.length + 1, ...req.body };
  items.push(newItem);
  res.status(201).json(newItem);
});

// Read(All)
app.get("/items", (req, res) => {
  res.status(200).json(items);
});

// Update
app.put("/items/:id", (req, res) => {
  const item = items.find((item) => item.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ message: "Not found" });
  item.name = req.body.name || item.name;
  res.status(200).json(item);
});

// Delete
app.delete("/items/:id", (req, res) => {
  const index = items.findIndex((item) => item.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Not found" });
  items.splice(index, 1);
  res.status(204).send();
});

module.exports = app;
