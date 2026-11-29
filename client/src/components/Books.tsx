import { useEffect, useState } from "react";
import axios from "axios";
import { z } from "zod";
import { bookFormSchema } from "../schema";
import type { Book, Author } from "../../types";


function Books() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});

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

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const result = bookFormSchema.safeParse({
      title,
      genre,
      published_year: publishedYear,
      author_id: authorId,
    });

    if (!result.success) {
     setErrors(z.flattenError(result.error).fieldErrors);
     return;
    }

    setErrors({});
    await axios.post("http://localhost:3000/books", result.data);
    await fetchBooks();
    setTitle("");
    setGenre("");
    setPublishedYear("");
    setAuthorId("");

  };

  const handleDelete = async (book: Book) => {
    if (!window.confirm(`Are you sure you want to delete "${book.title}" by ${book.Author?.name} ?`)) {
     return;
    }

    try {
     await axios.delete(`http://localhost:3000/books/${book.id}`);
     setBooks(books.filter((b) => b.id !== book.id));
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        window.alert(`"${book.title}" by ${book.Author?.name} has a loan and cannot be deleted.`);
      } else {
        window.alert("Something went wrong. The book was not deleted.");
      }
    }

  };


  return (
    <div className="container">
      <h2>{books.length} books in the library</h2>
      <form onSubmit={handleSubmit}>
         <div>
          <input placeholder="Title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          {errors.title && <p style={{ color: "red" }}>{errors.title[0]}</p>}
        </div>

        <div>
          <input placeholder="Genre"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          />
          {errors.genre && <p style={{ color: "red" }}>{errors.genre[0]}</p>}
        </div>

        <div>
          <input type="number"
            placeholder="Published year"
            value={publishedYear}
            onChange={(event) => setPublishedYear(event.target.value)}
          />
          {errors.published_year && (
            <p style={{ color: "red" }}>{errors.published_year[0]}</p>
          )}
        </div>

        <div>
          <select value={authorId}
            onChange={(event) => setAuthorId(event.target.value)}
          >
            <option value=""> Choose an author</option>
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>
          {errors.author_id && (
            <p style={{ color: "red" }}>{errors.author_id[0]}</p>
          )}
        </div>


        
        <button type="submit"> Add book</button>
      </form>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.Author?.name} ({book.published_year}){" "}
            <button onClick={() => handleDelete(book)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Books;