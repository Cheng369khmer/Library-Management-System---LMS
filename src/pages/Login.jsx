import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
// import api from '../services/api'; // Uncomment when your backend is ready

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // REAL API CALL (Commented out until your backend is running):
      // const response = await api.post('/auth/login', { email, password });
      // const { token, role } = response.data;
      // login(token, role);
      // navigate(role === 'admin' ? '/admin' : '/member');

      // --- SIMULATED LOGIN FOR TESTING ---
      // We will simulate a delay to show the loading state
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (email === 'admin@library.com' && password === 'admin123') {
        login('dummy-jwt-token-admin', 'admin');
        navigate('/admin'); // Redirects to Admin Dashboard
      } else if (email === 'user@library.com' && password === 'user123') {
        login('dummy-jwt-token-user', 'member');
        navigate('/member'); // Redirects to Member Dashboard
      } else {
        throw new Error('Invalid email or password. Please try again.');
      }
      // -----------------------------------

    } catch (err) {
      setError(err.message || 'Failed to connect to the server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Library Login</h2>
        
        {error && <div style={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              placeholder="Enter your email"
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              placeholder="Enter your password"
              required
            />
          </div>

          <button 
            type="submit" 
            style={styles.button} 
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

// Basic Styling to match your dark theme screenshot
const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1b26', // Dark background
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  card: {
    backgroundColor: '#24283b',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
    width: '100%',
    maxWidth: '400px',
  },
  title: {
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: '24px',
    fontSize: '24px'
  },
  error: {
    backgroundColor: '#f87171',
    color: '#ffffff',
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '20px',
    fontSize: '14px',
    textAlign: 'center'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    color: '#a9b1d6',
    fontSize: '14px'
  },
  input: {
    padding: '10px 12px',
    borderRadius: '4px',
    border: '1px solid #414868',
    backgroundColor: '#1a1b26',
    color: '#ffffff',
    fontSize: '16px',
    outline: 'none'
  },
  button: {
    backgroundColor: '#7aa2f7',
    color: '#1a1b26',
    padding: '12px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px'
  }
};

export default Login;