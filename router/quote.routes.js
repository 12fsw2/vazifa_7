const { Router } = require("express");
const {
  createQuote,
  getQuotesByBook,
  deleteQuote
} = require("../controller/quote.controller");

const authorization = require("../middleware/authorization");

const quoteRouter = Router();

quoteRouter.post("/", authorization, createQuote);
quoteRouter.get("/book/:bookId", getQuotesByBook);
quoteRouter.delete("/:id", authorization, deleteQuote);

module.exports = quoteRouter;