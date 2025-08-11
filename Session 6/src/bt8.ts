class Book {
    constructor(
        public id: number,
        public title: string,
        public author: string,
        public stock: number,
        public status: string
    ) {}
}

class Member {
    public books: Book[] = [];
    constructor(
        public id: number,
        public name: string,
        public contact: string,
        public status: string
    ) {}
}
class LendedBook {
    constructor(
        public memberId: number,
        public bookId: number,
        public dueDate: Date
    ) {}
}
class Library {
    public books: Book[] = [];
    public members: Member[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    showBooks(): void {
        if (this.books.length === 0) {
            return;
        }
        this.books.forEach(b => {
            console.log(
                `ID: ${b.id}, Tiêu đề: ${b.title}, Tác giả: ${b.author}, Số lượng: ${b.stock}, Trạng thái: ${b.status}`
            );
        });
    }
}
const myLibrary = new Library();
const book1 = new Book(1, "Doraemon tập 34", "Nguyễn Văn A", 5, "available");
const book2 = new Book(2, "Shin-cậu bé bút chì tập 24", "Trần Văn B", 3, "available");
const book3 = new Book(3, "One piece tập 2", "Lê Văn C", 2, "available");
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.showBooks();
