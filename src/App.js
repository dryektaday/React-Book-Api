import { useState, useEffect } from 'react';
import BookCreate from './components/BookCreate';
import BookList from './components/BookList';
import axios from 'axios';

function App() {
  const [books, setBooks] = useState([]);
  // const [selectedBookId, setSelectedBookId] = useState(null);

  const fetchBooks = async () => {
    const response = await axios.get('http://localhost:3001/books');
    setBooks(response.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const editBookById = async (id, newTitle) => {
    const response = await axios.put(`http://localhost:3001/books/${id}`, {
      title: newTitle,
    });
    console.log(response);

    // Update My Books Local
    const updateBooks = books.map((book) => {
      if (book.id === id) {
        return { ...book, ...response.data };
      }
      return book;
    });
    setBooks(updateBooks);
  };

  // Create Book on Api
  const createBook = async (title) => {
    const response = await axios.post('http://localhost:3001/books', {
      title,
    });

    console.log(response);

    setBooks([...books, response.data]);
    // setBooks(updatedBooks);
    // Add the new book to the state
  };

  // const createBook = async (title) => {
  // // add hard code
  //     const updateBooks= [
  //         ...books,
  //         {id: Math.round(Math.random() * 9999), title}
  //     ];

  //     setBooks(updateBooks);
  // };

  const deleteBookById = async (id) => {
    await axios.delete(`http://localhost:3001/books/${id}`);

    const updatedBooks = books.filter((book) => book.id !== id);
    setBooks(updatedBooks);
  };

  return (
    <div className="app">
      <h1>Reading List</h1>
      <BookList onEdit={editBookById} books={books} onDelete={deleteBookById} />
      <BookCreate onCreate={createBook} />
    </div>
  );
}

export default App;
