const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());

// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// In-memory book collection
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", year: 1988 },
  { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 }
];

// Welcome route
app.get('/welcome', (req, res) => {
  res.send('Welcome to the Book API!');
});

// READ - Get all books
app.get('/books', (req, res) => {
  res.json(books);
});

// READ - Get book by ID
app.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});

// CREATE - Add new book
app.post('/books', (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json({ message: 'Title, author and year are required' });
  }
  const newId = books.length > 0 ? books[books.length - 1].id + 1 : 1;
  const newBook = { id: newId, title, author, year };
  books.push(newBook);
  res.status(201).json(newBook);
});

// UPDATE - Modify book
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author, year } = req.body;
  const bookIndex = books.findIndex(b => b.id === bookId);
  if (bookIndex === -1) return res.status(404).json({ message: 'Book not found' });

  const updatedBook = {
    ...books[bookIndex],
    title: title ?? books[bookIndex].title,
    author: author ?? books[bookIndex].author,
    year: year ?? books[bookIndex].year
  };
  books[bookIndex] = updatedBook;
  res.json(updatedBook);
});

// DELETE - Remove book
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);
  if (bookIndex === -1) return res.status(404).json({ message: 'Book not found' });

  const deletedBook = books.splice(bookIndex, 1)[0];
  res.json({ message: 'Book deleted successfully', book: deletedBook });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});