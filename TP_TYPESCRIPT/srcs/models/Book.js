"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
class Book {
    title;
    author;
    pages;
    status;
    price;
    pagesRead;
    format;
    suggestedBy;
    finished;
    constructor(title, author, pages, status, price, pagesRead, format, suggestedBy) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.status = status;
        this.price = price;
        this.pagesRead = pagesRead;
        this.format = format;
        this.suggestedBy = suggestedBy;
        this.finished = pagesRead >= pages;
    }
    currentlyAt() {
        return Math.floor((this.pagesRead / this.pages) * 100);
    }
    updatePagesRead(pagesRead) {
        this.pagesRead = pagesRead;
        this.finished = pagesRead >= this.pages;
    }
}
exports.Book = Book;
//# sourceMappingURL=Book.js.map