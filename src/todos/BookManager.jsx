import { useState } from "react";
import "./BookManager.css";
const BookManager = () => {
    const [books, setBooks] = useState([
        {
            id: 1,
            title: "ROGER",
            author: "THOR",
            price: 1500,
        },
        {
            id: 2,
            title: "XING THE TING",
            author: "BING FROM XIAN",
            price: 2500,
        },
    ]);
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [price, setPrice] = useState("");
    const [editId, setEditId] = useState(null);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !author || !price) {
            alert("Please fill all fields.");
            return;
        }
        if (editId !== null) {
            const updatedBooks = books.map((book) =>
                book.id === editId
                    ? {
                          book,
                          title,
                          author,
                          price,
                      }
                    : book
            );
            setBooks(updatedBooks);
            setEditId(null);
        } else {
            // Add Book
            const newBook = {
                id: Date.now(),
                title,
                author,
                price,
            };
            setBooks([...books, newBook]);
        }
        setTitle("");
        setAuthor("");
        setPrice("");
    };
    const handleDelete = (id) => {
        const updatedBooks = books.filter((book) => book.id !== id);
        setBooks(updatedBooks);
    };
    const handleEdit = (book) => {
        setTitle(book.title);
        setAuthor(book.author);
        setPrice(book.price);
        setEditId(book.id);
    };
    return (
        <div className="book-container">
            <h1 className="nice"> Marvel Book Manager</h1>
            <form className="book-form" onSubmit={handleSubmit}>
                <input
                className="title"
                    type="text"
                    placeholder="Book Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}/>
            
                <input
                    type="text"
                    placeholder="Author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}/>
                
                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}/>
                
                <button type="submit">
                    {editId ? "Update Book" : "Add Book"}
                </button>
            </form>
            <h2 className="dora">Marvel Book Collection</h2>
            <div className="book-list">                              
                {books.map((book) => (
                    <div className="book-card" key={book.id}>
                        <h3>{book.title}</h3>

                        <p>
                            <strong>Author:</strong> {book.author}
                        </p>

                        <p>
                            <strong>Price:</strong> . ${book.price}
                        </p>

                        <button
                            className="edit-btn"
                            onClick={() => handleEdit(book)}
                        >
                             Edit
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() => handleDelete(book.id)}
                        >
                             Delete
                        </button>

                    </div>
                ))}

            </div>

        </div>
    );
};
export default BookManager;