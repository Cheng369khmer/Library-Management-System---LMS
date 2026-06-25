import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // សម្រាប់ការផ្លាស់ប្តូរទំព័រ (Navigation)
import { 
  BookOpen, Search, Bookmark, DollarSign, User, Bell, Clock, LogOut, 
  ChevronDown, Star, Calendar, AlertTriangle, Settings
} from 'lucide-react';

const MemberDashboard = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [showProfileCard, setShowProfileCard] = useState(false); // State សម្រាប់ Profile Dropdown

  // ទិន្នន័យអ្នកប្រើប្រាស់ (អាចប្តូរបានពេលភ្ជាប់ API)
  const userData = {
    name: "Chan David",
    role: "Member",
    email: "chandavid@example.com",
    avatar: "https://ui-avatars.com/api/?name=Chan+David&background=e2e8f0&color=334155"
  };

  // មុខងារចាកចេញ (Logout)
  const handleLogout = () => {
    // កន្លែងនេះអាចបន្ថែមមុខងារលុប Token មុនពេលបញ្ជូនទៅ Login
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      {/* បិទ Scrollbar */}
      <style>
        {`
          .hide-scroll::-webkit-scrollbar { display: none; }
          .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
          .hover-card:hover { transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
          .btn-outline:hover { background-color: #f8fafc; }
        `}
      </style>

      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.logoIcon}><BookOpen size={24} color="white" /></div>
          <div>
            <h2 style={styles.logoTitle}>LIBRARY SYSTEM</h2>
            <p style={styles.logoSubtitle}>Member Panel</p>
          </div>
        </div>

        <div style={styles.navContainer} className="hide-scroll">
          <nav style={styles.nav}>
            <NavItem icon={<BookOpen size={18}/>} text="Dashboard" active={activeMenu === 'Dashboard'} onClick={() => setActiveMenu('Dashboard')} />
            <NavItem icon={<Search size={18}/>} text="Search Books" active={activeMenu === 'Search Books'} onClick={() => setActiveMenu('Search Books')} />
            <NavItem icon={<BookOpen size={18}/>} text="My Borrowed Books" active={activeMenu === 'My Borrowed Books'} onClick={() => setActiveMenu('My Borrowed Books')} />
            <NavItem icon={<Bookmark size={18}/>} text="Reservations" active={activeMenu === 'Reservations'} onClick={() => setActiveMenu('Reservations')} />
            <NavItem icon={<DollarSign size={18}/>} text="My Fines" active={activeMenu === 'My Fines'} onClick={() => setActiveMenu('My Fines')} />
            <NavItem icon={<User size={18}/>} text="My Profile" active={activeMenu === 'My Profile'} onClick={() => setActiveMenu('My Profile')} />
            <NavItem icon={<Bell size={18}/>} text="Notifications" badge="3" active={activeMenu === 'Notifications'} onClick={() => setActiveMenu('Notifications')} />
            <NavItem icon={<Clock size={18}/>} text="History" active={activeMenu === 'History'} onClick={() => setActiveMenu('History')} />
          </nav>
        </div>
        
        <div style={styles.sidebarFooter}>
          {/* ចំណុចទី ៣៖ Link to Login */}
          <button style={styles.logoutBtn} onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
          
          {/* Promo Card */}
          <div style={styles.promoCard}>
            <div style={{fontSize: '24px', marginBottom: '10px'}}>📚</div>
            <p style={styles.promoText}>Visit our library and explore more than <strong>10,000+ books</strong></p>
            <button style={styles.promoBtn} onClick={() => setActiveMenu('Search Books')}>Explore Now</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.mainContent}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.searchBox}>
            <Search size={18} color="#9ca3af" style={{marginLeft: '12px'}} />
            <input type="text" placeholder="Search books, authors, categories..." style={styles.searchInput} />
          </div>
          
          <div style={styles.headerRight}>
            <div style={styles.iconWrapperWithBadge} onClick={() => setActiveMenu('Notifications')}>
              <Bell size={20} color="#4b5563" />
              <span style={styles.badge}>3</span>
            </div>
            
            {/* ចំណុចទី ១ និង ២៖ Show Profile Card & Dynamic Name */}
            <div style={{position: 'relative'}}>
              <div style={styles.userProfile} onClick={() => setShowProfileCard(!showProfileCard)}>
                <img src={userData.avatar} alt="User" style={styles.profilePic} />
                <div style={styles.userInfo}>
                  <h4 style={styles.userName}>{userData.name}</h4>
                  <p style={styles.userRole}>{userData.role}</p>
                </div>
                <ChevronDown size={16} color="#64748b" />
              </div>

              {/* Dropdown Profile Card */}
              {showProfileCard && (
                <div style={styles.profileCard}>
                  <div style={styles.profileCardHeader}>
                    <img src={userData.avatar} alt="User" style={styles.profileCardPic} />
                    <div>
                      <strong style={{color: '#0f172a', fontSize: '14px'}}>{userData.name}</strong>
                      <span style={{fontSize: '12px', color: '#64748b', display: 'block'}}>{userData.email}</span>
                    </div>
                  </div>
                  <div style={styles.profileCardBody}>
                    <button style={styles.profileLinkBtn} onClick={() => { setActiveMenu('My Profile'); setShowProfileCard(false); }}>
                      <User size={16} /> My Profile
                    </button>
                    <button style={styles.profileLinkBtn} onClick={() => { setActiveMenu('History'); setShowProfileCard(false); }}>
                      <Settings size={16} /> Settings
                    </button>
                    <div style={{borderTop: '1px solid #e2e8f0', margin: '4px 0'}}></div>
                    <button style={{...styles.profileLinkBtn, color: '#dc2626'}} onClick={handleLogout}>
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </header>

        <div style={styles.contentArea} className="hide-scroll">
          
          {/* Top Row: Welcome Banner & Summary */}
          <div style={styles.topRow}>
            {/* Welcome Banner */}
            <div style={styles.welcomeBanner}>
              <div>
                <p style={styles.welcomeText}>Welcome back,</p>
                {/* ចំណុចទី ២៖ បង្ហាញឈ្មោះ Login Dynamic */}
                <h1 style={styles.welcomeName}>{userData.name}! 👋</h1>
                <p style={styles.welcomeSubtext}>Keep learning and exploring new knowledge.</p>
                
                <div style={styles.dateContainer}>
                  <div style={styles.dateBadge}><Calendar size={14} /> 30 May 2024</div>
                  <div style={styles.dateBadge}><Clock size={14} /> 10:30 AM</div>
                </div>
              </div>
              <div style={styles.illustration}>🧑‍💻📚</div>
            </div>

            {/* Member Summary */}
            <div style={styles.summaryCard}>
              <h3 style={styles.cardTitle}>Member Summary</h3>
              <div style={styles.summaryList}>
                <SummaryItem icon={<BookOpen size={16} color="#2563eb" />} label="Borrowed Books" value="3" bg="#dbeafe" />
                <SummaryItem icon={<Clock size={16} color="#dc2626" />} label="Overdue Books" value="1" bg="#fee2e2" />
                <SummaryItem icon={<Bookmark size={16} color="#d97706" />} label="Reservations" value="2" bg="#fef3c7" />
                <SummaryItem icon={<DollarSign size={16} color="#16a34a" />} label="Unpaid Fines" value="$2.50" bg="#dcfce3" />
              </div>
            </div>
          </div>

          {/* Find Your Next Book */}
          <div style={styles.searchSection}>
            <h3 style={styles.sectionTitle}>Find Your Next Book</h3>
            <div style={styles.advancedSearch}>
              <input type="text" placeholder="Search by title, author, category or ISBN..." style={{...styles.advSearchInput, flex: 2}} />
              <select style={styles.selectBox}><option>All Categories</option></select>
              <select style={styles.selectBox}><option>All Authors</option></select>
              <button style={styles.searchBtn} onClick={() => setActiveMenu('Search Books')}>Search</button>
            </div>
          </div>

          {/* Middle Row: Recommended & My Borrowed */}
          <div style={styles.middleRow}>
            {/* Recommended Books */}
            <div style={{flex: 1.5}}>
              <div style={styles.sectionHeader}>
                <h3 style={styles.sectionTitle}>Recommended Books for You</h3>
                {/* ចំណុចទី ៤៖ Click to Show All */}
                <button style={styles.viewAllBtn} onClick={() => setActiveMenu('Search Books')}>View All</button>
              </div>
              <div style={styles.bookGrid}>
                {recommendedBooks.map((book, idx) => (
                  <div key={idx} style={styles.bookCard} className="hover-card">
                    <div style={styles.bookCoverPlaceholder}>{book.title.charAt(0)}</div>
                    <div style={styles.bookInfo}>
                      <h4 style={styles.bookTitle}>{book.title}</h4>
                      <p style={styles.bookAuthor}>{book.author}</p>
                      <div style={styles.rating}><Star size={12} color="#fbbf24" fill="#fbbf24" /> <span style={{fontSize:'12px', color:'#4b5563', fontWeight:'500'}}>{book.rating}</span></div>
                    </div>
                    <button style={styles.viewDetailsBtn} className="btn-outline">View Details</button>
                  </div>
                ))}
              </div>
            </div>

            {/* My Borrowed Books */}
            <div style={{flex: 1}}>
              <div style={styles.sectionHeader}>
                <h3 style={styles.sectionTitle}>My Borrowed Books</h3>
                {/* ចំណុចទី ៥៖ Click to Show All */}
                <button style={styles.viewAllBtn} onClick={() => setActiveMenu('My Borrowed Books')}>View All</button>
              </div>
              <div style={styles.cardSection}>
                {borrowedBooks.map((book, idx) => (
                  <div key={idx} style={styles.borrowedItem}>
                    <div style={styles.borrowedCoverPlaceholder}>{book.title.charAt(0)}</div>
                    <div style={{flex: 1}}>
                      <h4 style={styles.borrowedTitle}>{book.title}</h4>
                      <p style={styles.borrowedAuthor}>{book.author}</p>
                      <p style={styles.borrowedDate}>Borrowed: {book.bDate}</p>
                    </div>
                    <div style={{textAlign: 'right'}}>
                      <p style={styles.dueDateText}>Due: {book.dDate}</p>
                      <span style={{...styles.statusBadge, ...(book.status === 'Overdue' ? styles.statusOverdue : book.status === 'Due Soon' ? styles.statusDueSoon : styles.statusOnTime)}}>{book.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row: Notifications & Quick Links */}
          <div style={styles.bottomRow}>
            {/* Notifications */}
            <div style={{flex: 1.5}}>
              <div style={styles.sectionHeader}>
                <h3 style={styles.sectionTitle}>Recent Notifications</h3>
                <button style={styles.viewAllBtn} onClick={() => setActiveMenu('Notifications')}>View All</button>
              </div>
              <div style={styles.cardSection}>
                <NotificationItem icon={<AlertTriangle size={16} color="#dc2626"/>} bg="#fee2e2" text='Your borrowed book "Clean Code" is overdue.' time="30 May 2024, 09:30 AM" />
                <NotificationItem icon={<Bell size={16} color="#d97706"/>} bg="#fef3c7" text='Your reservation for "Design Patterns" is ready for pickup.' time="30 May 2024, 08:45 AM" />
                <NotificationItem icon={<BookOpen size={16} color="#2563eb"/>} bg="#dbeafe" text='New book "Clean Architecture" has been added.' time="30 May 2024, 08:00 AM" />
              </div>
            </div>

            {/* Quick Links */}
            <div style={{flex: 1}}>
              <h3 style={styles.sectionTitle}>Quick Links</h3>
              <div style={styles.quickLinksGrid}>
                <QuickLink icon={<Search size={20} color="#2563eb"/>} text="Search Books" onClick={() => setActiveMenu('Search Books')} />
                <QuickLink icon={<BookOpen size={20} color="#16a34a"/>} text="My Borrowed" onClick={() => setActiveMenu('My Borrowed Books')} />
                <QuickLink icon={<Bookmark size={20} color="#d97706"/>} text="Reservations" onClick={() => setActiveMenu('Reservations')} />
                <QuickLink icon={<DollarSign size={20} color="#dc2626"/>} text="My Fines" onClick={() => setActiveMenu('My Fines')} />
                <QuickLink icon={<User size={20} color="#8b5cf6"/>} text="My Profile" onClick={() => setActiveMenu('My Profile')} />
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

/* ----- Reusable Components ----- */
const NavItem = ({ icon, text, active, badge, onClick }) => (
  <button style={{...styles.navItem, ...(active ? styles.navItemActive : {})}} onClick={onClick}>
    <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
      <span style={{color: active ? '#2563eb' : '#64748b'}}>{icon}</span> 
      <span style={{color: active ? '#1d4ed8' : '#4b5563', fontWeight: active ? '600' : '500'}}>{text}</span>
    </div>
    {badge && <span style={styles.navBadge}>{badge}</span>}
  </button>
);

const SummaryItem = ({ icon, label, value, bg }) => (
  <div style={styles.summaryItem}>
    <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
      <div style={{...styles.summaryIcon, backgroundColor: bg}}>{icon}</div>
      <span style={styles.summaryLabel}>{label}</span>
    </div>
    <span style={styles.summaryValue}>{value}</span>
  </div>
);

const NotificationItem = ({ icon, bg, text, time }) => (
  <div style={styles.notificationItem}>
    <div style={{...styles.notifIcon, backgroundColor: bg}}>{icon}</div>
    <div style={styles.notifContent}>
      <p style={styles.notifText}>{text}</p>
      <p style={styles.notifTime}>{time}</p>
    </div>
  </div>
);

const QuickLink = ({ icon, text, onClick }) => (
  <div style={styles.quickLinkBox} className="hover-card" onClick={onClick}>
    <div style={styles.quickLinkIcon}>{icon}</div>
    <span style={styles.quickLinkText}>{text}</span>
  </div>
);

/* ----- Dummy Data ----- */
const recommendedBooks = [
  { title: 'Clean Code', author: 'Robert C. Martin', rating: '4.8' },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', rating: '4.7' },
  { title: 'Design Patterns', author: 'Erich Gamma', rating: '4.6' },
  { title: 'Atomic Habits', author: 'James Clear', rating: '4.9' }
];

const borrowedBooks = [
  { title: 'Clean Code', author: 'Robert C. Martin', bDate: '15 May 2024', dDate: '29 May 2024', status: 'Overdue' },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', bDate: '14 May 2024', dDate: '28 May 2024', status: 'Due Soon' },
  { title: 'Atomic Habits', author: 'James Clear', bDate: '12 May 2024', dDate: '26 May 2024', status: 'On Time' }
];

/* ----- Styles ----- */
const styles = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'Inter', sans-serif" },
  
  // Sidebar
  sidebar: { width: '260px', backgroundColor: 'white', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0, zIndex: 50 },
  sidebarHeader: { padding: '24px', display: 'flex', alignItems: 'center', gap: '12px' },
  logoIcon: { backgroundColor: '#2563eb', padding: '8px', borderRadius: '8px', display:'flex' },
  logoTitle: { color: '#0f172a', fontSize: '16px', margin: 0, fontWeight: '700', letterSpacing: '0.5px' },
  logoSubtitle: { fontSize: '12px', margin: 0, color: '#64748b' },
  
  navContainer: { flex: 1, overflowY: 'auto', padding: '0 12px' },
  nav: { display: 'flex', flexDirection: 'column', gap: '4px' },
  navItem: { display: 'flex', justifyContent: 'space-between', alignItems:'center', padding: '10px 12px', width: '100%', background: 'none', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', transition: 'all 0.2s' },
  navItemActive: { backgroundColor: '#eff6ff' },
  navBadge: { backgroundColor: '#2563eb', color: 'white', fontSize: '10px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '12px' },
  
  sidebarFooter: { padding: '24px 16px', borderTop: '1px solid #e2e8f0' },
  logoutBtn: { display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '10px 12px', background: 'none', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: '500', cursor: 'pointer', marginBottom: '20px', transition: 'color 0.2s' },
  promoCard: { backgroundColor: '#f1f5f9', padding: '16px', borderRadius: '12px', textAlign: 'center' },
  promoText: { fontSize: '13px', color: '#334155', margin: '0 0 12px 0', lineHeight: '1.5' },
  promoBtn: { backgroundColor: '#2563eb', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: '500', cursor: 'pointer', width: '100%' },

  // Main Content
  mainContent: { flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' },
  
  // Header
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 100 },
  searchBox: { display: 'flex', alignItems: 'center', backgroundColor: '#f1f5f9', borderRadius: '8px', width: '400px', border: '1px solid #e2e8f0' },
  searchInput: { border: 'none', backgroundColor: 'transparent', outline: 'none', padding: '10px 12px', fontSize: '14px', width: '100%', color: '#334155' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '24px' },
  iconWrapperWithBadge: { position: 'relative', cursor: 'pointer' },
  badge: { position: 'absolute', top: '-4px', right: '-4px', backgroundColor: '#dc2626', color: 'white', borderRadius: '50%', width:'16px', height:'16px', display:'flex', justifyContent:'center', alignItems:'center', fontSize: '10px', fontWeight:'bold', border:'2px solid white' },
  
  userProfile: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '4px', borderRadius: '8px', transition: 'background 0.2s' },
  profilePic: { width: '36px', height: '36px', borderRadius: '50%' },
  userInfo: { display: 'flex', flexDirection: 'column' },
  userName: { margin: 0, fontSize: '14px', fontWeight: '600', color: '#0f172a' },
  userRole: { margin: 0, fontSize: '12px', color: '#64748b' },

  // Dropdown Profile Card Styles
  profileCard: { position: 'absolute', top: '55px', right: '0', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0', width: '240px', zIndex: 200, overflow: 'hidden' },
  profileCardHeader: { padding: '16px', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: '12px', alignItems: 'center' },
  profileCardPic: { width: '40px', height: '40px', borderRadius: '50%' },
  profileCardBody: { padding: '8px 0' },
  profileLinkBtn: { width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 20px', background: 'none', border: 'none', color: '#4b5563', fontSize: '14px', cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s' },

  contentArea: { padding: '32px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' },

  // Layout Rows
  topRow: { display: 'flex', gap: '24px' },
  middleRow: { display: 'flex', gap: '24px' },
  bottomRow: { display: 'flex', gap: '24px' },

  // Welcome Banner
  welcomeBanner: { flex: 2, backgroundColor: '#eff6ff', borderRadius: '16px', padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', overflow: 'hidden' },
  welcomeText: { margin: 0, fontSize: '16px', color: '#1e40af', fontWeight: '500' },
  welcomeName: { margin: '4px 0 8px 0', fontSize: '28px', color: '#1d4ed8', fontWeight: '700' },
  welcomeSubtext: { margin: '0 0 24px 0', fontSize: '14px', color: '#3b82f6' },
  dateContainer: { display: 'flex', gap: '12px' },
  dateBadge: { display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'white', padding: '6px 12px', borderRadius: '8px', fontSize: '13px', color: '#475569', fontWeight: '500', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' },
  illustration: { fontSize: '100px', opacity: 0.9 },

  // Member Summary
  summaryCard: { flex: 1, backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' },
  cardTitle: { margin: '0 0 20px 0', fontSize: '16px', fontWeight: '600', color: '#0f172a' },
  summaryList: { display: 'flex', flexDirection: 'column', gap: '16px' },
  summaryItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  summaryIcon: { width: '32px', height: '32px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  summaryLabel: { fontSize: '14px', color: '#4b5563', fontWeight: '500' },
  summaryValue: { fontSize: '16px', color: '#0f172a', fontWeight: '700' },

  // Search Section
  searchSection: { backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' },
  sectionTitle: { margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600', color: '#0f172a' },
  advancedSearch: { display: 'flex', gap: '12px' },
  advSearchInput: { padding: '10px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '14px', outline: 'none' },
  selectBox: { padding: '10px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '14px', outline: 'none', backgroundColor: 'white', flex: 1, color: '#4b5563' },
  searchBtn: { padding: '10px 24px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: 'white', fontSize: '14px', fontWeight: '500', cursor: 'pointer', flex: 0.5 },

  // Sections Header & View All Button
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  viewAllBtn: { color: '#2563eb', fontSize: '13px', fontWeight: '600', textDecoration: 'none', background: 'none', border: 'none', cursor: 'pointer' },

  // Recommended Books
  bookGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' },
  bookCard: { backgroundColor: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', transition: 'all 0.2s' },
  bookCoverPlaceholder: { height: '140px', backgroundColor: '#1e293b', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontSize: '32px', fontWeight: 'bold', marginBottom: '12px' },
  bookInfo: { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '16px' },
  bookTitle: { margin: 0, fontSize: '14px', fontWeight: '600', color: '#0f172a', lineHeight: '1.4' },
  bookAuthor: { margin: 0, fontSize: '12px', color: '#64748b' },
  rating: { display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' },
  viewDetailsBtn: { width: '100%', padding: '8px 0', borderRadius: '6px', border: '1px solid #2563eb', backgroundColor: 'transparent', color: '#2563eb', fontSize: '13px', fontWeight: '500', cursor: 'pointer', transition: 'background 0.2s' },

  // My Borrowed Books & Notifications Cards
  cardSection: { backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' },
  
  borrowedItem: { display: 'flex', gap: '16px', padding: '16px', borderBottom: '1px solid #f1f5f9', alignItems: 'center' },
  borrowedCoverPlaceholder: { width: '48px', height: '64px', backgroundColor: '#1e293b', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontSize: '18px', fontWeight: 'bold' },
  borrowedTitle: { margin: 0, fontSize: '14px', fontWeight: '600', color: '#0f172a' },
  borrowedAuthor: { margin: '4px 0', fontSize: '12px', color: '#64748b' },
  borrowedDate: { margin: 0, fontSize: '12px', color: '#64748b' },
  dueDateText: { margin: '0 0 8px 0', fontSize: '12px', color: '#0f172a', fontWeight: '500' },
  statusBadge: { padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '600' },
  statusOverdue: { backgroundColor: '#fee2e2', color: '#dc2626' },
  statusDueSoon: { backgroundColor: '#fef3c7', color: '#d97706' },
  statusOnTime: { backgroundColor: '#dcfce3', color: '#16a34a' },

  notificationItem: { display: 'flex', gap: '16px', padding: '16px', borderBottom: '1px solid #f1f5f9', alignItems: 'flex-start' },
  notifIcon: { width: '32px', height: '32px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  notifContent: { flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  notifText: { margin: 0, fontSize: '13px', color: '#334155' },
  notifTime: { margin: 0, fontSize: '12px', color: '#94a3b8' },

  // Quick Links
  quickLinksGrid: { display: 'flex', gap: '12px', flexWrap: 'nowrap' },
  quickLinkBox: { flex: 1, backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', cursor: 'pointer', transition: 'transform 0.2s' },
  quickLinkIcon: { padding: '12px', backgroundColor: '#f8fafc', borderRadius: '10px' },
  quickLinkText: { fontSize: '12px', fontWeight: '500', color: '#4b5563', textAlign: 'center' }
};

export default MemberDashboard;