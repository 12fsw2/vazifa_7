const Quote = require("../schema/quote.schema");
const CustomErrorhandler = require("../error/custom-error.handler");

// Iqtibos qo‘shish
const createQuote = async (req, res, next) => {
  try {
    const { bookId, text } = req.body;

    if (!bookId || !text) {
      return res.status(400).json({ message: "BookId and text are required" });
    }

    const newQuote = await Quote.create({
      book: bookId,
      author: req.user.id,
      text
    });

    res.status(201).json(newQuote);

  } catch (error) {
    next(error);
  }
};

// Kitobga tegishli iqtiboslarni olish
const getQuotesByBook = async (req, res, next) => {
  try {
    const { bookId } = req.params;

    const quotes = await Quote.find({ book: bookId })
      .populate("book", "title description")
      .populate("author", "fullName role");

    if (!quotes || quotes.length === 0) {
      throw CustomErrorhandler.NotFound("No quotes found for this book");
    }

    res.status(200).json(quotes);

  } catch (error) {
    next(error);
  }
};

// Iqtibosni o‘chirish
const deleteQuote = async (req, res, next) => {
  try {
    const { id } = req.params;

    const quote = await Quote.findById(id);
    if (!quote) {
      throw CustomErrorhandler.NotFound("Quote not found");
    }

    await Quote.findByIdAndDelete(id);
    res.status(200).json({ message: "Quote deleted successfully" });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createQuote,
  getQuotesByBook,
  deleteQuote
};