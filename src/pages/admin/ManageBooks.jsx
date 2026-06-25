import { useState } from 'react';

const ManageBooks = () => {
  const [books, setBooks] = useState([
    { id: 1, isbn: '978-0451524935', title: '1984', author: 'George Orwell', category: 'Literature', publisher: 'Signet Classic, 1949', available: 3, total: 5, location: 'Floor 1, Shelf B2', type: 'Physical' },
  ]);

  // CREATE: បន្ថែមសៀវភៅ
  const handleAddBook = () => {
    const id = prompt("ID:"); // បន្ថែមការវាយបញ្ចូល ID ដោយដៃ
    const isbn = prompt("ISBN / ISSN:");
    const title = prompt("Title:");
    const author = prompt("Author:");
    const category = prompt("Category / Major:");
    const publisher = prompt("Publisher & Year:");
    const location = prompt("Location / Shelf:");
    const type = prompt("Resource Type (Physical/E-Book/Journal):");
    const total = prompt("Total Copies:");

    if (id && isbn && title && author) {
      const newBook = { 
        id, isbn, title, author, category, publisher, 
        available: parseInt(total), total: parseInt(total), location, type 
      };
      setBooks([...books, newBook]);
    }
  };

  // UPDATE: កែប្រែសៀវភៅ
  const handleEditBook = (book) => {
    const newTitle = prompt("Edit Book Title:", book.title);
    if (newTitle) {
      setBooks(books.map(b => b.id === book.id ? { ...b, title: newTitle } : b));
    }
  };

  return (
    <div>
      <div style={styles.tabHeader}>
        <h3>📚 Book Management</h3>
        <button style={styles.addBtn} onClick={handleAddBook}>+ Add New Book</button>
      </div>
      
      <div style={{overflowX: 'auto'}}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>ISBN</th>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Pub. & Year</th>
              <th style={styles.th}>Location</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map(book => (
              <tr key={book.id}>
                <td style={styles.td}>{book.id}</td>
                <td style={styles.td}>{book.isbn}</td>
                <td style={styles.td}>{book.title}<br/><small style={{color: '#7aa2f7'}}>{book.author}</small></td>
                <td style={styles.td}>{book.category}</td>
                <td style={styles.td}>{book.publisher}</td>
                <td style={styles.td}>{book.location}</td>
                <td style={styles.td}>
                  <span style={{color: book.available > 0 ? '#9ece6a' : '#f7768e'}}>
                    {book.available} / {book.total} ({book.type})
                  </span>
                </td>
                <td style={styles.td}>
                  {/* ប៊ូតុង Edit នៅសល់តែមួយ គ្មាន Delete ទៀតទេ */}
                  <button style={styles.editBtn} onClick={() => handleEditBook(book)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  tabHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  addBtn: { backgroundColor: '#9ece6a', color: '#1a1b26', border: 'none', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px', fontSize: '14px' },
  th: { padding: '12px', textAlign: 'left', backgroundColor: '#1f2335', color: '#a9b1d6', borderBottom: '2px solid #292e42' },
  td: { padding: '12px', borderBottom: '1px solid #292e42' },
  editBtn: { backgroundColor: '#7aa2f7', color: '#1a1b26', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }
};

export default ManageBooks;