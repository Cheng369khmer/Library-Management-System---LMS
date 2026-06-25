import { useState } from 'react';

const ManageUsers = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'user@library.com', role: 'Member', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@library.com', role: 'Member', status: 'Inactive' },
  ]);

  // CREATE: បន្ថែម User ថ្មី (Register Placeholder)
  const handleAddUser = () => {
    const name = prompt("Enter New User's Name:");
    const email = prompt("Enter New User's Email:");
    
    if (name && email) {
      const newUser = { id: Date.now(), name, email, role: 'Member', status: 'Active' };
      setUsers([...users, newUser]);
    }
  };

  // UPDATE: កែប្រែព័ត៌មាន User
  const handleEditUser = (user) => {
    const newName = prompt("Edit User Name:", user.name);
    if (newName) {
      setUsers(users.map(u => u.id === user.id ? { ...u, name: newName } : u));
    }
  };

  // DELETE: លុប User ចោល
  const handleDeleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div>
      <div style={styles.tabHeader}>
        <h3>👥 User Management</h3>
        <button style={styles.addBtn} onClick={handleAddUser}>+ Add New User</button>
      </div>
      
      {/* នេះជាតារាងដែលបាត់ពីមុន ឥឡូវត្រូវបានដាក់បញ្ចូលវិញហើយ */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Role</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td style={styles.td}>{user.name}</td>
              <td style={styles.td}>{user.email}</td>
              <td style={styles.td}>{user.role}</td>
              <td style={styles.td}>
                <span style={{
                  padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', color: '#1a1b26',
                  backgroundColor: user.status === 'Active' ? '#9ece6a' : '#f7768e'
                }}>
                  {user.status}
                </span>
              </td>
              <td style={styles.td}>
                <button style={styles.editBtn} onClick={() => handleEditUser(user)}>Edit</button>
                <button style={styles.deleteBtn} onClick={() => handleDeleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {/* បង្ហាញអត្ថបទនេះប្រសិនបើគ្មាន User */}
          {users.length === 0 && (
            <tr><td colSpan="5" style={{padding: '20px', textAlign: 'center'}}>No users found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  tabHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  addBtn: { backgroundColor: '#9ece6a', color: '#1a1b26', border: 'none', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  th: { padding: '12px', textAlign: 'left', backgroundColor: '#1f2335', color: '#a9b1d6', borderBottom: '2px solid #292e42' },
  td: { padding: '12px', borderBottom: '1px solid #292e42' },
  editBtn: { backgroundColor: '#7aa2f7', color: '#1a1b26', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' },
  deleteBtn: { backgroundColor: '#f7768e', color: '#1a1b26', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }
};

export default ManageUsers;