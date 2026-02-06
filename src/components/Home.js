import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <h1 style={{color: '#2c3e50', fontSize: '2.5em', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.1)',marginBottom: '20px'}}>
        Welcome to Priya Diwakar 23BCE0901 Bookstore</h1>
      <p>Discover your next favorite book with us!</p>
      <div className="featured-books">
        <h2>Featured Books</h2>
        <div className="featured-books-list">
          <div className="featured-book">
            <img src="/images/8.jpg" alt="The Great Gatsby" />
            <p>The Great Gatsby by F. Scott Fitzgerald</p>
          </div>
          <div className="featured-book">
            <img src="/images/6.jpg" alt="To Kill a Mockingbird" />
            <p>To Kill a Mockingbird by Harper Lee</p>
          </div>
          <div className="featured-book">
            <img src="/images/7.jpg" alt="1984" />
            <p>1984 by George Orwell</p>
          </div>
        </div>
      </div>
      <Link to="/catalog" className="button">Browse Catalog</Link>
    </div>
  );
}

export default Home;