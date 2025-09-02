import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import BookDetails from "./components/BookDetails";
import "./App.css";

const App = () => {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchBooks(query, page);
  }, [query, page]);

  const fetchBooks = async (searchQuery, pageNum) => {
    setLoading(true);
    setError("");

    const searchParam = searchQuery ? `title=${searchQuery}` : `q=the`;

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?${searchParam}&limit=12&page=${pageNum}`
      );
      const data = await response.json();

      if (pageNum === 1) {
        setBooks(data.docs);
      } else {
        setBooks((prevBooks) => [...prevBooks, ...data.docs]);
      }

      if (data.docs.length === 0) {
        setError("No results found.");
      }
    } catch (err) {
      setError("     ");
    }
    setLoading(false);
  };

  const handleSearch = (searchText) => {
    setQuery(searchText);
    setPage(1); // reset to first page when searching
  };

  return (
    <div className="app">
      <h1>📚 Book Finder</h1>
      <SearchBar onSearch={handleSearch} />

      {loading && <div className="loader">Loading books...</div>}
      {error && <p className="error">{error}</p>}

      <div className="books-container">
        {books.map((book, index) => (
          <BookCard key={index} book={book} onSelect={setSelectedBook} />
        ))}
      </div>

      {!loading && books.length > 0 && (
        <button
          className="load-more"
          onClick={() => setPage((prev) => prev + 1)}
        >
          Load More
        </button>
      )}

      {selectedBook && (
        <BookDetails book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
};

export default App;
