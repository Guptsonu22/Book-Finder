import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

const BookCard = ({ book, onSelect }) => {
  const coverImage = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Image";

  return (
    <div className="book-card" onClick={() => onSelect(book)}>
      <LazyLoadImage
        src={coverImage}
        alt={book.title}
        effect="blur"
        width="120"
        height="180"
      />
      <h3>{book.title}</h3>
      <h4>{book.first_publish_year}</h4>
      <p>{book.author_name ? book.author_name.join(", ") : "Unknown Author"}</p>
    </div>
  );
};

export default BookCard;
