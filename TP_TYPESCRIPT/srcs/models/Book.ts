export type Status = "Read" | "Re-read" | "DNF" | "Currently reading" | "Returned Unread" | "Want to read";
export type Format = "Print" | "PDF" | "Ebook" | "AudioBook";

export class Book {
    title: string;
    author: string;
    pages: number;
    status: Status;
    price: number;
    pagesRead: number;
    format: Format;
    suggestedBy: string;
    finished: boolean;

    constructor(
        title: string,
        author: string,
        pages: number,
        status: Status,
        price: number,
        pagesRead: number,
        format: Format,
        suggestedBy: string
    ) {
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

    currentlyAt(): number {
        return Math.floor((this.pagesRead / this.pages) * 100);
    }

    updatePagesRead(pagesRead: number) {
        this.pagesRead = pagesRead;
        this.finished = pagesRead >= this.pages;
    }
}
