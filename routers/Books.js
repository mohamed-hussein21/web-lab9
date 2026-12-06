const express = require("express");
const router = express.Router();

const Book = require("../models/Books");

// GET all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// GET book by ID
router.get("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.status(404).send("Book not found");
  }

  res.json(book);
});

// POST new book
router.post("/", async (req, res) => {
  const { title, author, year } = req.body;

  if (!title || !author || !year) {
    return res.status(400).send("Missing required fields");
  }

  const newBook = await Book.create({
    title,
    author,
    year,
    available: true,
  });

  res.status(201).json(newBook);
});

// DELETE book
router.delete("/:id", async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);

  if (!book) {
    return res.status(404).send("Book not found");
  }

  res.send("Book deleted successfully");
});

module.exports = router;
