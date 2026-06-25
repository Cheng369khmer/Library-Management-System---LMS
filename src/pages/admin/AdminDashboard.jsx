import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ត្រូវប្រាកដថាអ្នកបានដំឡើង react-router-dom
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BookOpen, Search, Bell, Mail, Maximize, LayoutDashboard, Users, Shield, Book, ListTree, UserCheck, Building2, Repeat, ArrowDownToLine, DollarSign, CreditCard, CalendarCheck, FileText, Settings, History, ArrowLeftToLine, UserPlus, ShieldPlus, FileOutput, Library, LogIn, UserPlus as RegisterIcon } from 'lucide-react';

const AdminDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [showProfileCard, setShowProfileCard] = useState(false); // State សម្រាប់បង្ហាញ/លាក់ Profile Card
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* បញ្ចូល CSS ដើម្បីលាក់ Scrollbar ប៉ុន្តែនៅតែអាចអូសបាន */}
      <style>
        {`
          .hide-scroll::-webkit-scrollbar { display: none; }
          .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>

      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.logoIcon}><BookOpen size={28} color="white" /></div>
          <div>
            <h2 style={styles.logoTitle}>ចេង</h2>
            <p style={styles.logoSubtitle}>MANAGEMENT SYSTEM</p>
          </div>
        </div>

        <div style={styles.adminProfile}>
          <img src="https://ui-avatars.com/api/?name=Super+Admin&background=1e293b&color=fff" alt="Admin" style={styles.profilePic} />
          <div>
            <h4 style={styles.profileName}>Super Admin</h4>
            <p style={styles.profileEmail}>superadmin@lms.com</p>
            <p style={styles.onlineStatus}><span style={styles.onlineDot}></span> Online</p>
          </div>
        </div>

        {/* លាក់ Scrollbar ត្រង់កន្លែងនេះ (ចំណុចទី ១) */}
        <div style={styles.navContainer} className="hide-scroll">
          <nav style={styles.nav}>
            <button style={{...styles.navItem, ...(activeMenu === 'Dashboard' ? styles.navItemActive : {})}}>
              <span style={styles.navItemIcon}><LayoutDashboard size={18} /></span> Dashboard
            </button>

            <div style={styles.navGroupTitle}>MANAGEMENT</div>
            <NavItem icon={<Users size={16}/>} text="Users" />
            <NavItem icon={<Shield size={16}/>} text="Roles" />
            <NavItem icon={<Book size={16}/>} text="Books" />
            <NavItem icon={<ListTree size={16}/>} text="Categories" />
            <NavItem icon={<UserCheck size={16}/>} text="Authors" />
            <NavItem icon={<Building2 size={16}/>} text="Publishers" />

            <div style={styles.navGroupTitle}>CIRCULATION</div>
            <NavItem icon={<Repeat size={16}/>} text="Borrow Transactions" />
            <NavItem icon={<ArrowDownToLine size={16}/>} text="Returns" />
            <NavItem icon={<DollarSign size={16}/>} text="Fines" />
            <NavItem icon={<CreditCard size={16}/>} text="Payments" />
            <NavItem icon={<CalendarCheck size={16}/>} text="Reservations" />

            <div style={styles.navGroupTitle}>REPORTS</div>
            <NavItem icon={<FileText size={16}/>} text="Reports" />

            <div style={styles.navGroupTitle}>SYSTEM</div>
            <NavItem icon={<Settings size={16}/>} text="System Settings" />
            <NavItem icon={<History size={16}/>} text="Audit Logs" />
          </nav>
        </div>
        
        <div style={styles.collapseMenu}>
          <button style={styles.collapseBtn}>
            <ArrowLeftToLine size={16} /> Collapse Menu
          </button>
        </div>
      </aside>

      {/* Main Content (មាន Sticky Header) */}
      <main style={styles.mainContent}>
        {/* Header (ចំណុចទី ២: Sticky Header) */}
        <header style={styles.header}>
          <div>
            <h2 style={styles.pageTitle}>Administrator Dashboard</h2>
            <p style={styles.breadcrumb}>Home <span style={{margin: '0 5px', color: '#9ca3af'}}>›</span> Dashboard</p>
          </div>
          <div style={styles.headerActions}>
            <div style={styles.searchBox}>
              <Search size={16} color="#9ca3af" />
              <input type="text" placeholder="Search books, users, transactions..." style={styles.searchInput} />
            </div>
            <div style={styles.headerIcons}>
              <div style={styles.iconWrapperWithBadge}><Bell size={20} /><span style={styles.badge}>5</span></div>
              <div style={styles.iconWrapperWithBadge}><Mail size={20} /><span style={styles.badge}>3</span></div>
              <div><Maximize size={20} /></div>
            </div>
            
            {/* Profile & Dropdown Card (ចំណុចទី ៣ និង ៤) */}
            <div style={{position: 'relative'}}>
              <div style={styles.adminDropdown} onClick={() => setShowProfileCard(!showProfileCard)}>
                <img src="https://ui-avatars.com/api/?name=Super+Admin&background=1e293b&color=fff" alt="Admin" style={{width: '32px', borderRadius: '50%'}} />
                <span>Super Admin </span><span style={{fontSize: '10px'}}>{showProfileCard ? '▲' : '▼'}</span>
              </div>

              {/* Card Profile Links */}
              {showProfileCard && (
                <div style={styles.profileCard}>
                  <div style={styles.profileCardHeader}>
                    <strong style={{color: '#111827', fontSize: '14px'}}>Super Admin</strong>
                    <span style={{fontSize: '12px', color: '#6b7280', display: 'block'}}>superadmin@lms.com</span>
                  </div>
                  <div style={styles.profileCardBody}>
                    <button style={styles.profileLinkBtn} onClick={() => navigate('/login')}>
                      <LogIn size={16} /> Secure Login
                    </button>
                    <button style={styles.profileLinkBtn} onClick={() => navigate('/register')}>
                      <RegisterIcon size={16} /> Register User
                    </button>
                  </div>
                </div>
              )}
            </div>
            
          </div>
        </header>

        <div style={styles.contentArea}>
          
          {/* Top Stat Cards */}
          <div style={styles.topCardsGrid}>
            <StatCard icon={<Users size={24}/>} title="Total Users" value="1,245" trend="↑ 12.5% from last month" color="#4f46e5" />
            <StatCard icon={<Book size={24}/>} title="Total Books" value="3,678" trend="↑ 8.2% from last month" color="#16a34a" />
            <StatCard icon={<BookOpen size={24}/>} title="Borrowed Books" value="842" trend="↑ 5.4% from last month" color="#f59e0b" />
            <StatCard icon={<History size={24}/>} title="Overdue Books" value="54" trend="↓ 3.6% from last month" color="#dc2626" trendColor="red" />
            <StatCard icon={<DollarSign size={24}/>} title="Total Fines" value="$1,245.50" trend="↑ 18.7% from last month" color="#0ea5e9" />
            <StatCard icon={<CreditCard size={24}/>} title="Total Payments" value="$2,340.00" trend="↑ 15.3% from last month" color="#4f46e5" />
          </div>

          {/* Row 2: Chart & Recent Transactions */}
          <div style={styles.gridRow2}>
            {/* Borrowing Overview Chart */}
            <div style={styles.cardSection}>
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitleText}>Borrowing Overview</h3>
                <div style={styles.chartLegends}>
                  <span style={styles.legendItem}><span style={{...styles.legendDot, backgroundColor: '#4f46e5'}}></span> Borrowed</span>
                  <span style={styles.legendItem}><span style={{...styles.legendDot, backgroundColor: '#22c55e'}}></span> Returned</span>
                </div>
                <select style={styles.selectBox}><option>This Month</option></select>
              </div>
              <div style={styles.chartContainer}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={borrowingData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6b7280'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6b7280'}} />
                    <Tooltip />
                    <Line type="monotone" dataKey="borrowed" stroke="#4f46e5" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} />
                    <Line type="monotone" dataKey="returned" stroke="#22c55e" strokeWidth={2} dot={{r: 4}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Recent Borrow Transactions */}
            <div style={styles.cardSection}>
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitleText}>Recent Borrow Transactions</h3>
                <a href="#" style={styles.viewAll}>View All</a>
              </div>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>ID</th><th style={styles.th}>User</th><th style={styles.th}>Book</th><th style={styles.th}>Borrow Date</th><th style={styles.th}>Due Date</th><th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map((tr, index) => (
                    <tr key={index} style={styles.tr}>
                      <td style={styles.td}>{tr.id}</td><td style={styles.td}>{tr.user}</td><td style={styles.td}>{tr.book}</td><td style={styles.td}>{tr.bDate}</td><td style={styles.td}>{tr.dDate}</td>
                      <td style={{...styles.td, color: tr.status === 'Overdue' ? '#dc2626' : tr.status === 'Returned' ? '#4f46e5' : '#16a34a'}}>{tr.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Row 3: Categories, Top Books, Overdue */}
          <div style={styles.gridRow3}>
             <div style={styles.cardSection}>
                <h3 style={styles.cardTitleText}>Books by Category</h3>
                <div style={styles.pieChartWrapper}>
                  <ResponsiveContainer width="50%" height={200}>
                    <PieChart>
                      <Pie data={categoryData} innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value">
                        {categoryData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={styles.pieLegends}>
                    {categoryData.map((item, idx) => (
                      <div key={idx} style={styles.pieLegendItem}>
                        <div><span style={{...styles.legendDot, backgroundColor: item.color}}></span> <span style={{fontSize: '12px'}}>{item.name}</span></div>
                        <span style={{fontSize: '12px', color: '#6b7280'}}>{item.value} ({item.percent})</span>
                      </div>
                    ))}
                  </div>
                </div>
             </div>

             <div style={styles.cardSection}>
                <div style={styles.cardHeader}>
                  <h3 style={styles.cardTitleText}>Top Borrowed Books</h3>
                  <a href="#" style={styles.viewAll}>View All</a>
                </div>
                <div style={styles.listContainer}>
                  {topBooks.map((book, idx) => (
                    <div key={idx} style={styles.topBookItem}>
                      <span style={styles.topBookNumber}>{idx + 1}</span>
                      <img src={book.img} alt="cover" style={styles.bookCover} />
                      <div style={styles.topBookInfo}>
                        <h5 style={styles.topBookTitle}>{book.title}</h5>
                        <p style={styles.topBookAuthor}>{book.author}</p>
                      </div>
                      <span style={styles.topBookTimes}>{book.times} times</span>
                    </div>
                  ))}
                </div>
             </div>

             <div style={styles.cardSection}>
                <div style={styles.cardHeader}>
                  <h3 style={styles.cardTitleText}>Overdue Books</h3>
                  <a href="#" style={styles.viewAll}>View All</a>
                </div>
                <table style={styles.table}>
                  <thead><tr><th style={styles.th}>Book</th><th style={styles.th}>User</th><th style={styles.th}>Due Date</th><th style={styles.th}>Days Late</th></tr></thead>
                  <tbody>
                    {overdueBooks.map((ob, idx) => (
                      <tr key={idx} style={styles.tr}>
                        <td style={styles.td}>{ob.book}</td><td style={styles.td}>{ob.user}</td><td style={styles.td}>{ob.date}</td>
                        <td style={{...styles.td, color: '#dc2626'}}>{ob.days} days</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>

          {/* Row 4: Summary, Actions, Notifications */}
          <div style={styles.gridRow3}>
             <div style={styles.cardSection}>
                <h3 style={styles.cardTitleText}>System Summary</h3>
                <div style={styles.summaryList}>
                  <div style={styles.summaryItem}><span><Users size={14} style={{marginRight:'5px'}}/> Active Users</span> <strong>1,102</strong></div>
                  <div style={styles.summaryItem}><span><UserCheck size={14} style={{marginRight:'5px'}}/> Inactive Users</span> <strong>143</strong></div>
                  <div style={styles.summaryItem}><span><Shield size={14} style={{marginRight:'5px'}}/> Total Roles</span> <strong>4</strong></div>
                  <div style={styles.summaryItem}><span><ShieldPlus size={14} style={{marginRight:'5px'}}/> Total Permissions</span> <strong>36</strong></div>
                  <div style={{...styles.summaryItem, borderBottom: 'none', paddingBottom: '5px'}}>
                    <span><DatabaseIcon/> System Storage</span> <strong>62%</strong>
                  </div>
                  <div style={styles.progressBarBg}><div style={{...styles.progressBarFill, width: '62%'}}></div></div>
                </div>
             </div>

             <div style={styles.cardSection}>
                <h3 style={styles.cardTitleText}>Quick Actions</h3>
                <div style={styles.quickActionsGrid}>
                  <QuickAction icon={<Book size={20} color="#3b82f6"/>} text="Add New Book" />
                  <QuickAction icon={<UserPlus size={20} color="#10b981"/>} text="Add New User" />
                  <QuickAction icon={<ShieldPlus size={20} color="#8b5cf6"/>} text="Add New Role" />
                  <QuickAction icon={<FileOutput size={20} color="#f59e0b"/>} text="Generate Report" />
                  <QuickAction icon={<Library size={20} color="#3b82f6"/>} text="View All Books" />
                  <QuickAction icon={<Users size={20} color="#10b981"/>} text="View All Users" />
                  <QuickAction icon={<Settings size={20} color="#64748b"/>} text="System Settings" />
                  <QuickAction icon={<History size={20} color="#f97316"/>} text="Audit Logs" />
                </div>
             </div>

             <div style={styles.cardSection}>
                <div style={styles.cardHeader}>
                  <h3 style={styles.cardTitleText}>Notifications</h3>
                  <a href="#" style={styles.viewAll}>View All</a>
                </div>
                <div style={styles.notificationList}>
                  <Notification icon={<UserPlus size={16}/>} color="#f59e0b" bg="#fef3c7" text="New user registered: William Johnson" time="30 May 2024, 09:45 AM" />
                  <Notification icon={<Shield size={16}/>} color="#4f46e5" bg="#e0e7ff" text='Book "Clean Architecture" has been borrowed.' time="30 May 2024, 09:30 AM" />
                  <Notification icon={<DollarSign size={16}/>} color="#10b981" bg="#d1fae5" text="Payment of $1.00 received from Sophia Lee" time="30 May 2024, 09:15 AM" />
                  <Notification icon={<History size={16}/>} color="#ef4444" bg="#fee2e2" text='Book "Design Patterns" is overdue.' time="30 May 2024, 09:05 AM" />
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

/* ----- Dummy Data ----- */
const borrowingData = [
  { name: '01 May', borrowed: 20, returned: 10 }, { name: '06 May', borrowed: 40, returned: 25 },
  { name: '11 May', borrowed: 30, returned: 20 }, { name: '16 May', borrowed: 85, returned: 45 },
  { name: '21 May', borrowed: 35, returned: 25 }, { name: '26 May', borrowed: 60, returned: 20 },
  { name: '30 May', borrowed: 80, returned: 35 }
];

const categoryData = [
  { name: 'Programming', value: 1245, percent: '33.9%', color: '#4f46e5' },
  { name: 'Computer Science', value: 987, percent: '26.8%', color: '#22c55e' },
  { name: 'Business', value: 654, percent: '17.8%', color: '#f59e0b' },
  { name: 'Science', value: 456, percent: '12.4%', color: '#8b5cf6' },
  { name: 'Others', value: 336, percent: '9.1%', color: '#94a3b8' }
];

const recentTransactions = [
  { id: 'BRW00123', user: 'David Chan', book: 'Clean Code', bDate: 'May 15, 2024', dDate: 'May 29, 2024', status: 'Borrowed' },
  { id: 'BRW00122', user: 'Sophia Lee', book: 'The Pragmatic Programmer', bDate: 'May 14, 2024', dDate: 'May 28, 2024', status: 'Borrowed' },
  { id: 'BRW00121', user: 'John Smith', book: 'Design Patterns', bDate: 'May 13, 2024', dDate: 'May 27, 2024', status: 'Returned' },
  { id: 'BRW00120', user: 'Emily Johnson', book: 'Atomic Habits', bDate: 'May 12, 2024', dDate: 'May 26, 2024', status: 'Borrowed' },
  { id: 'BRW00119', user: 'Michael Brown', book: 'Clean Architecture', bDate: 'May 11, 2024', dDate: 'May 25, 2024', status: 'Overdue' }
];

const topBooks = [
  { title: 'Clean Code', author: 'Robert C. Martin', times: 128, img: 'https://via.placeholder.com/30x40?text=C' },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', times: 96, img: 'https://via.placeholder.com/30x40?text=P' },
  { title: 'Design Patterns', author: 'Erich Gamma', times: 78, img: 'https://via.placeholder.com/30x40?text=D' },
  { title: 'Atomic Habits', author: 'James Clear', times: 65, img: 'https://via.placeholder.com/30x40?text=A' },
  { title: 'Clean Architecture', author: 'Robert C. Martin', times: 54, img: 'https://via.placeholder.com/30x40?text=C' }
];

const overdueBooks = [
  { book: 'The Pragmatic Programmer', user: 'Sophia Lee', date: 'May 14, 2024', days: 16 },
  { book: 'Design Patterns', user: 'John Smith', date: 'May 13, 2024', days: 17 },
  { book: 'Clean Architecture', user: 'Michael Brown', date: 'May 11, 2024', days: 19 },
  { book: 'Refactoring', user: 'Emily Johnson', date: 'May 10, 2024', days: 20 },
  { book: 'The Clean Code', user: 'David Chan', date: 'May 09, 2024', days: 21 }
];

/* ----- Sub Components ----- */
const NavItem = ({ icon, text }) => (
  <button style={styles.navItem}>
    <div style={{display:'flex', alignItems:'center', gap:'12px'}}><span style={styles.navItemIcon}>{icon}</span> {text}</div>
    <span style={{fontSize:'12px'}}>›</span>
  </button>
);

const StatCard = ({ icon, title, value, trend, color, trendColor = 'green' }) => (
  <div style={styles.statCard}>
    <div style={{...styles.iconWrapper, backgroundColor: color}}>{icon}</div>
    <div style={styles.cardInfo}>
      <h4 style={styles.cardTitle}>{title}</h4>
      <p style={styles.cardValue}>{value}</p>
      <p style={{...styles.cardTrend, color: trendColor === 'red' ? '#dc2626' : '#16a34a'}}>{trend}</p>
    </div>
  </div>
);

const QuickAction = ({ icon, text }) => (
  <div style={styles.quickActionBtn}>
    <div style={styles.quickActionIcon}>{icon}</div>
    <span style={styles.quickActionText}>{text}</span>
  </div>
);

const Notification = ({ icon, color, bg, text, time }) => (
  <div style={styles.notificationItem}>
    <div style={{...styles.notifIconWrapper, color: color, backgroundColor: bg}}>{icon}</div>
    <div style={styles.notifContent}>
      <p style={styles.notifText}>{text}</p>
      <p style={styles.notifTime}>{time}</p>
    </div>
  </div>
);

const DatabaseIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight:'5px'}}><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>;

/* ----- Detailed Styles ----- */
const styles = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#f4f7fe', fontFamily: "'Inter', sans-serif", overflow: 'hidden' }, // overflow: hidden ជួយផ្តាច់ការអូសពេញទំព័រ
  
  // Sidebar (Dark Blue matching image)
  sidebar: { width: '260px', backgroundColor: '#111827', color: '#9ca3af', display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0 },
  sidebarHeader: { padding: '20px 24px', display: 'flex', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', backgroundColor: '#4f46e5' },
  logoIcon: { backgroundColor: '#ffffff33', padding: '6px', borderRadius: '8px', marginRight: '12px', display:'flex' },
  logoTitle: { color: 'white', fontSize: '20px', margin: 0, fontWeight: '700', letterSpacing: '0.5px' },
  logoSubtitle: { fontSize: '10px', margin: 0, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.5px' },
  
  adminProfile: { padding: '20px 24px', display: 'flex', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' },
  profilePic: { width: '42px', height: '42px', borderRadius: '50%', marginRight: '12px', border: '2px solid #374151' },
  profileName: { margin: 0, color: 'white', fontSize: '14px', fontWeight: '600' },
  profileEmail: { margin: '2px 0', fontSize: '12px' },
  onlineStatus: { margin: 0, fontSize: '11px', color: '#10b981', display:'flex', alignItems:'center', gap:'4px' },
  onlineDot: { width:'8px', height:'8px', borderRadius:'50%', backgroundColor:'#10b981' },
  
  navContainer: { flex: 1, overflowY: 'auto' },
  nav: { padding: '15px 0' },
  navGroupTitle: { fontSize: '11px', fontWeight: '600', padding: '15px 24px 8px', color: '#6b7280', letterSpacing: '1px' },
  navItem: { display: 'flex', justifyContent: 'space-between', alignItems:'center', padding: '12px 24px', width: '100%', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: '14px', transition: '0.2s' },
  navItemActive: { backgroundColor: '#4f46e5', color: 'white', borderLeft: '3px solid #fff' },
  navItemIcon: { opacity: 0.8 },
  
  collapseMenu: { padding: '15px 24px', borderTop: '1px solid rgba(255,255,255,0.05)' },
  collapseBtn: { background:'none', border:'none', color:'#9ca3af', display:'flex', alignItems:'center', gap:'10px', cursor:'pointer', fontSize:'14px' },

  // Main Content & Sticky Header
  mainContent: { flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto' }, // អូសបានតែក្នុង Main Content
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 30px', backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(5px)', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 100 },
  pageTitle: { margin: 0, fontSize: '20px', color: '#111827', fontWeight: '600' },
  breadcrumb: { margin: '4px 0 0 0', fontSize: '13px', color: '#6b7280' },
  
  headerActions: { display: 'flex', alignItems: 'center', gap: '24px' },
  searchBox: { display: 'flex', alignItems: 'center', backgroundColor: '#f3f4f6', padding: '8px 16px', borderRadius: '20px', gap:'8px' },
  searchInput: { border: 'none', backgroundColor: 'transparent', outline: 'none', width: '240px', fontSize: '14px', color:'#374151' },
  headerIcons: { display: 'flex', gap: '16px', color: '#6b7280', cursor: 'pointer', alignItems:'center' },
  iconWrapperWithBadge: { position: 'relative' },
  badge: { position: 'absolute', top: '-6px', right: '-6px', backgroundColor: '#ef4444', color: 'white', borderRadius: '50%', width:'16px', height:'16px', display:'flex', justifyContent:'center', alignItems:'center', fontSize: '10px', fontWeight:'bold', border:'2px solid white' },
  adminDropdown: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '500', color:'#374151', cursor: 'pointer', paddingLeft:'16px', borderLeft:'1px solid #e5e7eb' },

  // Profile Card Styles
  profileCard: { position: 'absolute', top: '50px', right: '0', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', border: '1px solid #e5e7eb', width: '220px', zIndex: 200, overflow: 'hidden' },
  profileCardHeader: { padding: '16px', backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' },
  profileCardBody: { padding: '8px 0' },
  profileLinkBtn: { width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'none', border: 'none', color: '#374151', fontSize: '14px', cursor: 'pointer', textAlign: 'left', transition: '0.2s' },

  contentArea: { padding: '30px', display: 'flex', flexDirection: 'column', gap: '24px' },

  // Top Stat Cards
  topCardsGrid: { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '20px' },
  statCard: { display: 'flex', alignItems: 'center', backgroundColor: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.02)', border: '1px solid #f3f4f6' },
  iconWrapper: { width: '56px', height: '56px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', marginRight: '16px' },
  cardInfo: { flex: 1 },
  cardTitle: { margin: 0, fontSize: '13px', color: '#6b7280', fontWeight: '500' },
  cardValue: { margin: '4px 0', fontSize: '24px', fontWeight: '700', color: '#111827' },
  cardTrend: { margin: 0, fontSize: '12px', fontWeight:'500' },

  // Grids
  gridRow2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' },
  gridRow3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1.2fr', gap: '24px' },

  // Base Card Section
  cardSection: { backgroundColor: 'white', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.02)', border: '1px solid #f3f4f6', display:'flex', flexDirection:'column' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  cardTitleText: { margin: 0, fontSize: '16px', fontWeight: '600', color: '#111827' },
  viewAll: { color: '#4f46e5', textDecoration: 'none', fontSize: '13px', fontWeight: '600' },
  
  // Borrowing Chart specific
  chartLegends: { display:'flex', gap:'16px', fontSize:'12px', color:'#6b7280' },
  legendItem: { display:'flex', alignItems:'center', gap:'6px' },
  legendDot: { width:'8px', height:'8px', borderRadius:'50%' },
  selectBox: { padding: '6px 12px', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '13px', outline: 'none', color:'#374151', cursor:'pointer' },
  chartContainer: { height: '300px', width: '100%', marginTop:'10px' },

  // Tables
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' },
  th: { padding: '12px 0', borderBottom: '1px solid #e5e7eb', color: '#6b7280', fontWeight: '600' },
  tr: { borderBottom: '1px solid #f3f4f6' },
  td: { padding: '12px 0', color: '#374151' },

  // Pie Chart specific
  pieChartWrapper: { display:'flex', alignItems:'center', height:'250px' },
  pieLegends: { flex: 1, display:'flex', flexDirection:'column', gap:'12px' },
  pieLegendItem: { display:'flex', justifyContent:'space-between', alignItems:'center' },

  // Top Books specific
  listContainer: { display: 'flex', flexDirection: 'column', gap: '16px', flex:1 },
  topBookItem: { display: 'flex', alignItems: 'center', gap:'12px' },
  topBookNumber: { fontSize:'12px', color:'#6b7280', width:'15px' },
  bookCover: { width:'36px', height:'48px', borderRadius:'4px', objectFit:'cover', border:'1px solid #e5e7eb' },
  topBookInfo: { flex:1 },
  topBookTitle: { margin:0, fontSize:'14px', fontWeight:'600', color:'#111827' },
  topBookAuthor: { margin:'2px 0 0 0', fontSize:'12px', color:'#6b7280' },
  topBookTimes: { fontSize:'13px', color:'#4f46e5', fontWeight:'500' },

  // Summary list
  summaryList: { display: 'flex', flexDirection: 'column', flex:1 },
  summaryItem: { display: 'flex', justifyContent: 'space-between', alignItems:'center', padding: '14px 0', borderBottom: '1px dashed #e5e7eb', fontSize: '14px', color: '#4b5563' },
  progressBarBg: { width: '100%', height: '6px', backgroundColor: '#e5e7eb', borderRadius: '3px', marginTop: '4px' },
  progressBarFill: { height: '100%', backgroundColor: '#4f46e5', borderRadius: '3px' },
  
  // Quick Actions
  quickActionsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', flex:1 },
  quickActionBtn: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px 8px', backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '12px', cursor: 'pointer', gap: '10px', transition:'0.2s', boxShadow:'0 1px 2px rgba(0,0,0,0.02)' },
  quickActionIcon: { padding:'10px', backgroundColor:'#f8fafc', borderRadius:'10px' },
  quickActionText: { fontSize: '11px', color: '#4b5563', fontWeight: '500', textAlign: 'center' },

  // Notifications
  notificationList: { display: 'flex', flexDirection: 'column', gap: '16px', flex:1 },
  notificationItem: { display: 'flex', alignItems: 'flex-start', gap: '12px' },
  notifIconWrapper: { width: '36px', height: '36px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  notifContent: { flex: 1 },
  notifText: { margin: 0, fontSize: '13px', color: '#374151', lineHeight:'1.4' },
  notifTime: { margin: '4px 0 0 0', fontSize: '11px', color: '#9ca3af' }
};

export default AdminDashboard;