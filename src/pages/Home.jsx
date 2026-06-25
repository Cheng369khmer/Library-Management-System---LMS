import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={styles.container}>
      <div style={styles.navbar}>
        <h1 style={styles.logo}>📚 LMS Portal</h1>
        <div>
          <Link to="/login" style={styles.navButton}>Sign In</Link>
        </div>
      </div>

      <div style={styles.heroSection}>
        <h2 style={styles.heroTitle}>Welcome to the Library Management System</h2>
        <p style={styles.heroSubtitle}>
          Explore our vast collection of books, manage your borrowing history, 
          and stay up to date with your reading goals.
        </p>
        
        <div style={styles.actionButtons}>
          <Link to="/login" style={styles.primaryButton}>
            Get Started (Login)
          </Link>
          {/* បើមានទំព័រ Register អាចដាក់នៅទីនេះបាន */}
          <button style={styles.secondaryButton}>Learn More</button>
        </div>
      </div>

      <footer style={styles.footer}>
        <p>© 2026 Library Management System. All rights reserved.</p>
      </footer>
    </div>
  );
};

// ការរចនា (Styles) ឲ្យត្រូវនឹង Dark Theme
const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#1a1b26', // ពណ៌ផ្ទៃខាងក្រោយ
    color: '#ffffff',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 50px',
    backgroundColor: '#24283b',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
  },
  logo: {
    margin: 0,
    fontSize: '24px',
    color: '#7aa2f7'
  },
  navButton: {
    textDecoration: 'none',
    color: '#ffffff',
    fontWeight: 'bold',
    padding: '8px 16px',
    borderRadius: '4px',
    border: '1px solid #7aa2f7',
    transition: 'background 0.3s'
  },
  heroSection: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    padding: '0 20px'
  },
  heroTitle: {
    fontSize: '48px',
    marginBottom: '20px',
    color: '#c0caf5'
  },
  heroSubtitle: {
    fontSize: '18px',
    color: '#a9b1d6',
    maxWidth: '600px',
    lineHeight: '1.6',
    marginBottom: '40px'
  },
  actionButtons: {
    display: 'flex',
    gap: '20px'
  },
  primaryButton: {
    textDecoration: 'none',
    backgroundColor: '#7aa2f7',
    color: '#1a1b26',
    padding: '12px 24px',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    color: '#7aa2f7',
    padding: '12px 24px',
    borderRadius: '6px',
    border: '2px solid #7aa2f7',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  footer: {
    textAlign: 'center',
    padding: '20px',
    color: '#565f89',
    fontSize: '14px'
  }
};

export default Home;