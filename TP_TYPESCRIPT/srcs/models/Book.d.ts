export type Status = "Read" | "Re-read" | "DNF" | "Currently reading" | "Returned Unread" | "Want to read";
export type Format = "Print" | "PDF" | "Ebook" | "AudioBook";
export declare class Book {
    title: string;
    author: string;
    pages: number;
    status: Status;
    price: number;
    pagesRead: number;
    format: Format;
    suggestedBy: string;
    finished: boolean;
    constructor(title: string, author: string, pages: number, status: Status, price: number, pagesRead: number, format: Format, suggestedBy: string);
    currentlyAt(): number;
    updatePagesRead(pagesRead: number): void;
}
//# sourceMappingURL=Book.d.ts.map