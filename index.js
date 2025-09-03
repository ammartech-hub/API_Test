// index.js
import express from "express";
import supabase from "./config/db.js"; // ✅ ensure correct path

const app = express();
app.use(express.json());

// ✅ Get all thing
app.get("/all", async (req, res) => {
  const { data, error } = await supabase.from("thing").select("*").order("id");
  if (error) return res.status(500).json({ error: error.message });
  res.json({ data });
});

// ✅ Get thing by ID
app.get("/get/:id", async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from("thing").select("*").eq("id", id).single();
  if (error) return res.status(404).json({ error: error.message });
  res.json({ data });
});

// ✅ Create new thing
app.post("/create", async (req, res) => {
  const { name, price, quantity } = req.body;
  const { data, error } = await supabase.from("thing").insert([{ name, price, quantity }]).select().single();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ data });
});

// ✅ Update thing
app.put("/update/:id", async (req, res) => {
  const { id } = req.params;
  const { name, price, quantity } = req.body;
  const { data, error } = await supabase
    .from("thing")
    .update({ name, price, quantity, updated_at: new Date() })
    .eq("id", id)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json({ data });
});

// ✅ Delete thing
app.delete("/delete/:id", async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from("thing").delete().eq("id", id);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "thing deleted successfully" });
});

// ✅ Seed data
app.post("/seed", async (req, res) => {
  const seedData = [
    { name: "Ammar", price: 10.0, quantity: 5 },
    { name: "Laptop", price: 55000.0, quantity: 3 },
    { name: "Mobile", price: 15000.0, quantity: 10 },
    { name: "Headphones", price: 2000.0, quantity: 25 },
    { name: "Keyboard", price: 800.0, quantity: 15 },
  ];
  const { data, error } = await supabase.from("thing").insert(seedData).select();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ message: "Seed data inserted successfully 🚀", data });
});

// ✅ Root route
app.get("/", (req, res) => {
  res.send("Supabase CRUD API for 'thing' table is running 🚀");
});

// ✅ export app (no listen here)
export default app;
