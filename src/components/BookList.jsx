import { Link } from "react-router-dom";
import books from "../data/books";

function BookList() {
  return (
    <div>
      <h2>Book List</h2>

      {books.map((book) => (
        <div key={book.id} style={{ marginBottom: "10px" }}>
          <h3>{book.title}</h3>

          <Link to={`/books/${book.id}`}>
            <button>Read More</button>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default BookList;