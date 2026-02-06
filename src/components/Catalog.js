import React, { useState } from "react";
import "./Catalog.css";

function Catalog() {
  const [books] = useState([
    { id: "PriyaDiwakar23BCE0901_book1", title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 12.99, image: "/images/1.jpg" },
    { id: "PriyaDiwakar23BCE0901_book2", title: "To Kill a Mockingbird", author: "Harper Lee", price: 14.99, image: "/images/2.jpg" },
    { id: "PriyaDiwakar23BCE0901_book3", title: "1984", author: "George Orwell", price: 11.99, image: "/images/3.jpg" },
    { id: "PriyaDiwakar23BCE0901_book4", title: "Pride and Prejudice", author: "Jane Austen", price: 9.99, image: "/images/4.jpg" },
    { id: "PriyaDiwakar23BCE0901_book5", title: "The Catcher in the Rye", author: "J.D. Salinger", price: 13.99, image: "/images/5.jpg" },
  ]);

  return (
    <div className="catalog">
      <h1>Our Catalog</h1>
      <div className="book-list">
        {books.map((book) => (
          <div key={book.id} className="book-item">
            <img src={book.image} alt={book.title} />
            <h3>{book.title}</h3>
            <p>by {book.author}</p>
            <p className="price">${book.price.toFixed(2)}</p>
            <button className="button">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalog;