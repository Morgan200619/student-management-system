import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Plus, Search, Users, GraduationCap, UserCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { getStudents } from '../api';

export default function StudentsPage() {
  const [result,setResult] = useState({data:[],pagination:{page:1,total:0,totalPages:1}});
  const [search,setSearch] = useState('');
  const [status,setStatus] = useState('');
  const [sortBy,setSortBy] = useState('created_at');
  const [order,setOrder] = useState('desc');
  const [page,setPage] = useState(1);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');
  useEffect(() => {
    let alive = true;
    setLoading(true); setError('');
    getStudents({page,limit:8,search,status,sortBy,order})
      .then(data => { if(alive) setResult(data); })
      .catch(err => { if(alive) setError(err.message); })
      .finally(() => { if(alive) setLoading(false); });
    return () => { alive = false; };
  },[page,search,status,sortBy,order]);
  const students = result.data || [];
  const total = result.pagination?.total || 0;
  const active = students.filter(s => s.status === 'Active').length;
  return <div className="stack">
    <section className="welcome-row"><div><h2>Welcome back, Admin</h2><p>Here’s what’s happening with your students today.</p></div><Link className="primary-btn" to="/students/new"><Plus size={18}/> Add student</Link></section>
    <section className="stats-grid">
      <div className="stat-card"><div className="stat-icon purple"><Users/></div><div><span>Total students</span><strong>{total}</strong><small>Registered records</small></div></div>
      <div className="stat-card"><div className="stat-icon green"><UserCheck/></div><div><span>Active on this page</span><strong>{active}</strong><small>Current page count</small></div></div>
      <div className="stat-card"><div className="stat-icon orange"><GraduationCap/></div><div><span>Showing</span><strong>{students.length}</strong><small>Students on this page</small></div></div>
    </section>
    <section className="panel">
      <div className="panel-heading"><div><h3>All students</h3><p>Manage student records and profiles</p></div><span className="count-pill">{total} records</span></div>
      <div className="toolbar">
        <div className="search-box"><Search size={17}/><input placeholder="Search by name or student ID..." value={search} onChange={e=>{setPage(1);setSearch(e.target.value)}}/></div>
        <select value={status} onChange={e=>{setPage(1);setStatus(e.target.value)}}><option value="">All statuses</option><option>Active</option><option>Inactive</option><option>Graduated</option></select>
        <select value={sortBy} onChange={e=>setSortBy(e.target.value)}><option value="created_at">Recently added</option><option value="first_name">First name</option><option value="last_name">Last name</option><option value="student_id">Student ID</option><option value="enrollment_date">Enrollment date</option></select>
        <button className="sort-btn" onClick={()=>setOrder(v=>v==='asc'?'desc':'asc')}>{order==='asc'?'Ascending ↑':'Descending ↓'}</button>
      </div>
      {error && <div className="alert error">{error} — Make sure your backend and PostgreSQL are running.</div>}
      <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>STUDENT ID</th><th>ENROLLMENT DATE</th><th>STATUS</th><th>ACTION</th></tr></thead>
        <tbody>{loading ? <tr><td colSpan="5" className="table-message">Loading students...</td></tr> : students.length === 0 ? <tr><td colSpan="5" className="table-message">No students found. Add your first student.</td></tr> : students.map(s=><tr key={s.id}>
          <td><div className="student-cell"><div className="student-avatar">{s.first_name?.[0]}{s.last_name?.[0]}</div><div><b>{s.first_name} {s.last_name}</b><small>{s.email}</small></div></div></td>
          <td className="id-text">{s.student_id}</td><td>{s.enrollment_date}</td>
          <td><span className={`status ${s.status.toLowerCase()}`}>{s.status}</span></td>
          <td><Link className="icon-btn" title="View student" to={`/students/${s.id}`}><Eye size={18}/></Link></td>
        </tr>)}</tbody></table></div>
      <div className="pagination"><span>Page {result.pagination?.page || 1} of {Math.max(result.pagination?.totalPages || 1,1)}</span><div><button disabled={page<=1} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={17}/> Previous</button><button disabled={page >= (result.pagination?.totalPages || 1)} onClick={()=>setPage(p=>p+1)}>Next <ChevronRight size={17}/></button></div></div>
    </section>
  </div>;
}
