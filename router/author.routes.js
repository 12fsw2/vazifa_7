const { Router } = require("express");
const {
  getAllAuthors,
  getOneAuthor,
  addAuthor,
  updateAuthor,
  deleteAuthor,
  search
} = require("../controller/author.controller");
const authorValidatorMiddleware = require("../middleware/author.validator.middleware");
const authorization = require("../middleware/authorization");

const authorRouter = Router();

authorRouter.get("/search", search);

// Barcha authorlarni olish
authorRouter.get("/get_all_authors", getAllAuthors);

// Yagona authorni olish
authorRouter.get("/get_one_author/:id", getOneAuthor);


// Yangi author qo'shish
authorRouter.post("/add_author", authorValidatorMiddleware, authorization, addAuthor);

// Authorni yangilash
authorRouter.put("/update_author/:id", authorization, updateAuthor);

// Authorni o'chirish
authorRouter.delete("/delete_author/:id", authorization, deleteAuthor);

module.exports = authorRouter;