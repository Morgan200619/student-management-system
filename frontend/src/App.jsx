

import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, Users } from 'lucide-react';
import StudentsPage from './pages/StudentsPage.jsx';
import StudentDetail from './pages/StudentDetail.jsx';
import StudentForm from './pages/StudentForm.jsx';

export default function App() {
  const location = useLocation();
  const isForm = location.pathname.includes('/new') || location.pathname.endsWith('/edit');
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><GraduationCap size={23}/></span><span>THEGYM<span className="brand-light">Students</span></span></div>
      <p className="nav-caption">MENU</p>
      <NavLink to="/" end className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><LayoutDashboard size={18}/> Dashboard</NavLink>
      <NavLink to="/" className="nav-link"><Users size={18}/> Students</NavLink>
      <div className="sidebar-bottom"><div className="avatar-small">AD</div><div><b>Administrator</b><small>Student portal</small></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div><span className="eyebrow">STUDENT PORTAL</span><h1>{isForm ? 'Student information' : location.pathname === '/' ? 'Student overview' : 'Student profile'}</h1></div><div className="top-user"><span className="online-dot"/> Admin workspace</div></header>
      <div className="page-content"><Routes>
        <Route path="/" element={<StudentsPage/>}/>
        <Route path="/students/new" element={<StudentForm/>}/>
        <Route path="/students/:id" element={<StudentDetail/>}/>
        <Route path="/students/:id/edit" element={<StudentForm/>}/>
        <Route path="*" element={<div className="empty-state">Page not found.</div>}/>
      </Routes></div>
    </main>
  </div>;
}
