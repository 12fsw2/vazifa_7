const { Router } = require("express");
const {
  getAllBooks,
  getOneBook,
  addBook,
  updateBook,
  deleteBook,
  search
} = require("../controller/book.controller");
const bookValidatorMiddleware = require("../middleware/book.validator.middleware");
const authorization = require("../middleware/authorization");

const bookRouter = Router();

// Barcha kitoblarni olish
bookRouter.get("/get_all_books", getAllBooks);

bookRouter.get("/search", search);

// Yagona kitobni olish
bookRouter.get("/get_one_book/:id", getOneBook);

// Yangi kitob qo'shish
bookRouter.post("/add_book", bookValidatorMiddleware, authorization, addBook);

// Kitobni yangilash
bookRouter.put("/update_book/:id", authorization, updateBook);

// Kitobni o'chirish
bookRouter.delete("/delete_book/:id", authorization, deleteBook);

module.exports = bookRouter;