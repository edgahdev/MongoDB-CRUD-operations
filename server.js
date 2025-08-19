const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB (local MongoDB)
mongoose.connect("mongodb://127.0.0.1:27017/contact", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

// ✅ Schema + Model
const contactSchema = new mongoose.Schema({
  lastName: String,
  firstName: String,
  email: String,
  age: Number,
});
const Contact = mongoose.model("contactlist", contactSchema);

// ✅ Seed route (insert data)
app.get("/seed", async (req, res) => {
  await Contact.insertMany([
    { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
    { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
    { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
    { lastName: "Alex", firstName: "brown", age: 4 },
    { lastName: "Denzel", firstName: "Washington", age: 3 }
  ]);
  res.send("✅ Data inserted");
});

// ✅ Show all contacts
app.get("/contacts", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

// ✅ Show one by ID
app.get("/contacts/:id", async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  res.json(contact);
});

// ✅ Age > 18
app.get("/contacts/age/above18", async (req, res) => {
  const contacts = await Contact.find({ age: { $gt: 18 } });
  res.json(contacts);
});

// ✅ Age > 18 & name contains "ah"
app.get("/contacts/age/above18ah", async (req, res) => {
  const contacts = await Contact.find({
    age: { $gt: 18 },
    $or: [
      { firstName: { $regex: "ah", $options: "i" } },
      { lastName: { $regex: "ah", $options: "i" } }
    ]
  });
  res.json(contacts);
});

// ✅ Update Seif → Anis
app.put("/contacts/update-seif", async (req, res) => {
  await Contact.updateOne(
    { lastName: "Kefi", firstName: "Seif" },
    { $set: { firstName: "Anis" } }
  );
  res.send("Updated Seif → Anis");
});

// ✅ Delete under age < 5
app.delete("/contacts/delete-under5", async (req, res) => {
  await Contact.deleteMany({ age: { $lt: 5 } });
  res.send("Deleted contacts with age < 5");
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
