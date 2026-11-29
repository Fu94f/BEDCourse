import { useEffect, useState } from "react";
import axios from "axios";
import { z } from "zod";
import { bookFormSchema } from "../schema";
import type { Book, Author } from "../../types";


function Books() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);

  // add 
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});

  // edit
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editGenre, setEditGenre] = useState("");
  const [editYear, setEditYear] = useState("");
  const [editAuthorId, setEditAuthorId] = useState("");
  const [editErrors, setEditErrors] = useState<Record<string, string[] | undefined>>({});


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

  const handleEdit = (book: Book) => {
    setEditingId(book.id);
    setEditTitle(book.title);
    setEditGenre(book.genre);
    setEditYear(String(book.published_year));
    setEditAuthorId(String(book.author_id));
    setEditErrors({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditErrors({});
  };

  const handleSave = async (id: number) => {
    const result = bookFormSchema.safeParse({
      title: editTitle,
      genre: editGenre,
      published_year: editYear,
      author_id: editAuthorId,
    });

    if (!result.success) {
      setEditErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    await axios.put(`http://localhost:3000/books/${id}`, result.data);
    await fetchBooks();
    setEditingId(null);
    setEditErrors({});
  };


  return (
    <div className="container">
      <h2>{books.length} books available</h2>
      <h2>ADD YOUR BOOK HERE</h2>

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

      <h2>TITLES AVAILABLE</h2>
      <ul>{books.map((book) => (
          <li key={book.id}> {editingId === book.id ? (
            <div className="edit-form">
              <input
                value={editTitle}
                onChange={(event) => setEditTitle(event.target.value)}
              />
                {editErrors.title && (
                  <p style={{ color: "red" }}>{editErrors.title[0]}</p>
                )}

              <input
                value={editGenre}
                onChange={(event) => setEditGenre(event.target.value)}
              />
                {editErrors.genre && (
                  <p style={{ color: "red" }}>{editErrors.genre[0]}</p>
                )}

              <input
                type="number"
                value={editYear}
                onChange={(event) => setEditYear(event.target.value)}
              />
                {editErrors.published_year && (
                  <p style={{ color: "red" }}>{editErrors.published_year[0]}</p>
                )}

              <select
                value={editAuthorId}
                onChange={(event) => setEditAuthorId(event.target.value)}
              >
                <option value=""> Choose an author </option>
                  {authors.map((author) => (
                <option key={author.id} value={author.id}>
                      {author.name}
                    </option>
                  ))}
              </select> {editErrors.author_id && (
                  <p style={{ color: "red" }}>{editErrors.author_id[0]}</p>
              )}
              <div className="book-btn">
                <button type="button" onClick={() => handleSave(book.id)}>Save</button>{" "}
                <button type="button" onClick={handleCancel}>Cancel</button>
              </div>
            </div>
            ) : (
              <div className="book-row">
                <span>
                 {book.title} by {book.Author?.name} ({book.published_year})
                </span>
                <div className="book-btn">
                  <button onClick={() => handleEdit(book)}>Edit</button>
                  <button className="delete" onClick={() => handleDelete(book)}>Delete</button>
                </div>
             </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}


export default Books;