import { useEffect, useState } from "react";
import axios from "axios";

type Book = {
  id: number;
  title: string;
  genre: string;
  published_year: number;
  author_id: number;
  Author?: {
    name: string;
  };
};

type Author = {
  id: number;
  name: string;
};

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const fetchBooks = async () => {
    const response = await axios.get("http://localhost:3000/books");
    setBooks(response.data);
  };

  const fetchAuthors = async () => {
  const response = await axios.get("http://localhost:3000/authors");
  setAuthors(response.data);
};


  useEffect(() => {
    fetchBooks();
    fetchAuthors();
  }, []);

  return (
    <div>
      <h1>My Library</h1>

      <h2>{books.length} books in the library</h2>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.Author?.name} ({book.published_year})
          </li>
        ))}
      </ul>

    <h2>Authors</h2>
    <ul>
      {authors.map((author) => (
        <li key={author.id}>
          {author.name}
        </li>
      ))}
    </ul>
  </div>
  
);
}

export default App;


