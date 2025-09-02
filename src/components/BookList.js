import BookShow from './BookShow';

import useBooksContext from '../hooks/use-books-context';

function BookList() {
  const { books } = useBooksContext();
  // const { books } = useContext(BooksContext);

  // const renderBooks = books.map(book) => {
  //   return <BookShow key={book.id} book={book} />;
  // };

  const renderBooks = books.map((book) => {
    return <BookShow key={book.id} book={book} />;
  });

  return <div className="book-list">{renderBooks}</div>;
}

export default BookList;
