import { useEffect, useState } from "react";
import axios from "axios";
import type { Author } from "../../types";

function Authors() {
  const [authors, setAuthors] = useState<Author[]>([]);

  const fetchAuthors = async () => {
    const response = await axios.get("http://localhost:3000/authors");
    setAuthors(response.data);
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  return (
    <div>
      <h2>Authors</h2>
      <ul>
        {authors.map((author) => (
          <li key={author.id}>{author.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Authors;