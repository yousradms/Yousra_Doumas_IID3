"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const body_parser_1 = __importDefault(require("body-parser"));
const Book_1 = require("./models/Book");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(body_parser_1.default.json());
// Connect MongoDB
mongoose_1.default.connect("mongodb://127.0.0.1:27017/booktracker", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});
const bookSchema = new mongoose_1.default.Schema({
    title: String,
    author: String,
    pages: Number,
    status: String,
    price: Number,
    pagesRead: Number,
    format: String,
    suggestedBy: String,
    finished: Boolean,
});
const BookModel = mongoose_1.default.model("Book", bookSchema);
// Routes CRUD
app.get("/books", async (req, res) => {
    const books = await BookModel.find();
    res.json(books);
});
app.post("/books", async (req, res) => {
    const { title, author, pages, status, price, pagesRead, format, suggestedBy } = req.body;
    const finished = pagesRead >= pages;
    const book = new BookModel({ title, author, pages, status, price, pagesRead, format, suggestedBy, finished });
    await book.save();
    res.json(book);
});
app.put("/books/:id", async (req, res) => {
    const { pagesRead } = req.body;
    const book = await BookModel.findById(req.params.id);
    if (!book)
        return res.status(404).send("Book not found");
    book.pagesRead = pagesRead;
    book.finished = pagesRead >= book.pages;
    await book.save();
    res.json(book);
});
app.delete("/books/:id", async (req, res) => {
    await BookModel.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
//# sourceMappingURL=index.js.map