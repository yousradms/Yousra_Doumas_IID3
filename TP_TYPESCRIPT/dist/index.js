"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
// MongoDB Atlas URI
const uri = "mongodb+srv://yousradoumas9_db_user:yousra1234@cluster0.mgjowvy.mongodb.net/booktracker?retryWrites=true&w=majority";
// Mongoose schema
const bookSchema = new mongoose_1.default.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    pages: { type: Number, required: true },
    status: { type: String, required: true },
    price: { type: Number, required: true },
    pagesRead: { type: Number, required: true },
    format: { type: String, required: true },
    suggestedBy: { type: String },
    finished: { type: Boolean, default: false }
});
const BookModel = mongoose_1.default.model("Book", bookSchema);
async function seedBooks() {
    try {
        await mongoose_1.default.connect(uri);
        console.log("MongoDB Atlas connected");
        // Supprime les livres existants pour éviter les doublons
        await BookModel.deleteMany({});
        // Tableau de livres de test
        const books = [
            {
                title: "Le Petit Prince",
                author: "Antoine de Saint-Exupéry",
                pages: 120,
                status: "Read",
                price: 15,
                pagesRead: 120,
                format: "Print",
                suggestedBy: "Yousra",
                finished: true
            },
            {
                title: "Harry Potter à l'école des sorciers",
                author: "J.K. Rowling",
                pages: 320,
                status: "Currently reading",
                price: 25,
                pagesRead: 100,
                format: "Ebook",
                suggestedBy: "Yousra",
                finished: false
            },
            {
                title: "1984",
                author: "George Orwell",
                pages: 300,
                status: "Want to read",
                price: 20,
                pagesRead: 0,
                format: "PDF",
                suggestedBy: "Yousra",
                finished: false
            }
        ];
        // Insère les livres dans la DB
        await BookModel.insertMany(books);
        console.log("Books seeded successfully");
        // Ferme la connexion
    }
    catch (err) {
        console.error("Error seeding books:", err);
    }
}
seedBooks();
