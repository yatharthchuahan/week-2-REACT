import { useParams } from "react-router-dom";
import books from "../data/books";

function BookDetail() {
  const { id } = useParams();

  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return <h2>Book not found</h2>;
  }

  return (
    <div>
      <h2>{book.title}</h2>
      <p><b>Author:</b> {book.author}</p>
      <p>{book.description}</p>
    </div>
  );
}

export default BookDetail;