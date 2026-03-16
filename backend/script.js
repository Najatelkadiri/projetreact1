import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import Book from "./models/books.js";

dotenv.config(); // خاصو يكون فوق أي استعمال لـ process.env.DB_URL
mongoose.set('strictQuery', false); // لتجنب warnings في Node v24+

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Seed Books
const seedBooks = async () => {
  const initialBooks = [
    { titre: "Le Petit Prince", author: "Antoine de Saint-Exupéry", price: 100 },
    { titre: "1984", author: "George Orwell", price: 120 },
    { titre: "Harry Potter", author: "J.K. Rowling", price: 150 },
    { titre: "Les Misérables", author: "Victor Hugo", price: 130 },
    { titre: "Le Comte de Monte-Cristo", author: "Alexandre Dumas", price: 140 }
  ];

  // امسح القديم قبل الإدراج
  await Book.deleteMany({});
  await Book.insertMany(initialBooks);
  console.log("Books seeded successfully");
};

// Routes
app.get("/api/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete("/api/books/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Start server + MongoDB connection
const startServer = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("MongoDB connected");
    await seedBooks();
    app.listen(5000, () => console.log("Server running on port 5000"));
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};

startServer();