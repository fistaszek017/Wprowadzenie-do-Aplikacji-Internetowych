const express = require("express");
const app = express();

const sequelize = require("./models");
const Book = require("./models/book");

app.use(express.json());

const PORT = 3001; // tu ustawiasz port serwisu

app.get("/", (req, res) => {
  res.send("Serwis działa!");
});

app.get("/books/api", async(req, res) => {
    const books = await Book.findAll();
    res.json(books);
});

app.post("/books/api", async(req, res) =>{
    const {title, author, year} = req.body;
    const book = await Book.create({title, author, year});
    res.json({id: book.id});
});

app.get("/books/api/:bookId", async (req, res) => {
  const { bookId } = req.params;
  const book = await Book.findByPk(bookId);
  if (!book) {
    return res.status(404).json({ error: "Nie znaleziono książki" });
  }
  res.json(book);
});

app.delete("/books/api/:bookId", async (req, res) => {
  const { bookId } = req.params;
  const deleted = await Book.destroy({where:{id: bookId}});
  if (deleted === 0) {
    return res.status(404).json({ error: "Nie znaleziono książki" });
  }
  res.json(deleted);
});


sequelize.sync();

app.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});
