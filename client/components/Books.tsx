import { useEffect, useState } from "react";
import axios from "axios";
import type { Book, Author } from "../types";

function Books() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [authorId, setAuthorId] = useState("");

  const fetchBooks = async () => {
    const response = await axios.get("http://localhost:3000/books");
    setBooks(response.data);
  };

  const fetchAuthors = async () => {
    const response = await axios.get("http://localhost:3000/authors");
    setAuthors(response.data);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault(); 
    await axios.post("http://localhost:3000/books", {
      title,
      genre,
      published_year: Number(publishedYear),
      author_id: Number(authorId),
    });

    await fetchBooks();
    setTitle("");
    setGenre("");
    setPublishedYear("");
    setAuthorId("");
  };

  useEffect(() => {
    fetchBooks();
    fetchAuthors();
  }, []);


  return (
    <div className="container">
      <h2>{books.length} books in the library</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Title"value={title} onChange={(event) => setTitle(event.target.value)}/>
        <input placeholder="Genre" value={genre} onChange={(event) => setGenre(event.target.value)}/>
        <input type="number"placeholder="Published year" value={publishedYear} onChange={(event) => setPublishedYear(event.target.value)}/>
        
        <select value={authorId} onChange={(event) => setAuthorId(event.target.value)}>
          <option value="">Choose an author</option>{authors.map((author) => (
          <option key={author.id} value={author.id}>{author.name}</option>))}
        </select>
        
        <button type="submit">Add book</button>
      </form>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.Author?.name} ({book.published_year})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Books;