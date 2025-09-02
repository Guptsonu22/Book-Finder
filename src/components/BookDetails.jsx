import React from "react";

const BookDetails = ({ book, onClose }) => {
  if (!book) return null;

  const coverImage = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : "https://via.placeholder.com/300x400?text=No+Image";

  return (
    <div className="book-details-overlay">
      <div className="book-details">
        <button className="close-btn" onClick={onClose}>×</button>
        <img src={coverImage} alt={book.title} />
        <h2>{book.title}</h2>
        <p><strong>Author:</strong> {book.author_name ? book.author_name.join(", ") : "Unknown"}</p>
        <p><strong>First Published:</strong> {book.first_publish_year || "N/A"}</p>
        <p><strong>Publisher:</strong> {book.publisher ? book.publisher.join(", ") : "N/A"}</p>
        <p><strong>Edition Count:</strong> {book.edition_count || "N/A"}</p>
      </div>
    </div>
  );
};

export default BookDetails;
