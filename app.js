require("dotenv").config(); // Loads env variables
const express = require("express");
const { Sequelize, DataTypes } = require("sequelize");

const app = express();
app.use(express.json());

// Initialize Database connection dynamically using env strings
const dbUrl = process.env.DATABASE_URL || "sqlite::memory:";
const sequelize = new Sequelize(dbUrl, { logging: false });

// Define Database Model schema
const Item = sequelize.define("Item", {
  name: { type: DataTypes.STRING, allowNull: false },
});

// Synchronize database schema helper
app.locals.syncDb = async () => {
  await sequelize.sync({ force: true });
};

// CREATE
app.post("/items", async (req, res) => {
  try {
    const newItem = await Item.create({ name: req.body.name });
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ (All)
app.get("/items", async (req, res) => {
  const items = await Item.findAll();
  res.status(200).json(items);
});

// UPDATE
app.put("/items/:id", async (req, res) => {
  const item = await Item.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  item.name = req.body.name;
  await item.save();
  res.status(200).json(item);
});

// DELETE
app.delete("/items/:id", async (req, res) => {
  const item = await Item.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  await item.destroy();
  res.status(204).send();
});

module.exports = app;
