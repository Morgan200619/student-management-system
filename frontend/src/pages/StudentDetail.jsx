import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Mail, Phone, Hash, Pencil, Trash2, UserRound } from 'lucide-react';
import { deleteStudent, getStudent, imageUrl } from '../api';

export default function StudentDetail() {
  const {id}=useParams(); const navigate=useNavigate();
  const [student,setStudent]=useState(null); const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
  useEffect(()=>{getStudent(id).then(r=>setStudent(r.data)).catch(e=>setError(e.message));},[id]);
  async function remove(){
    if(!window.confirm('Are you sure you want to permanently delete this student?')) return;
    setBusy(true); try{await deleteStudent(id);navigate('/');}catch(e){setError(e.message);setBusy(false);}
  }
  if(error) return <div className="alert error">{error}<p><Link to="/">Return to students</Link></p></div>;
  if(!student) return <p>Loading student profile...</p>;
  return <div className="stack">
    <Link to="/" className="back-link"><ArrowLeft size={17}/> Back to students</Link>
    <section className="panel profile-panel">
      <div className="profile-cover"/>
      <div className="profile-main"><div className="profile-avatar">{student.profile_picture?<img src={imageUrl(student.profile_picture)} alt="Student"/>:<UserRound size={38}/>}</div>
        <div className="profile-heading"><h2>{student.first_name} {student.last_name}</h2><p>{student.student_id} · {student.email}</p><span className={`status ${student.status.toLowerCase()}`}>{student.status}</span></div>
        <div className="profile-actions"><Link className="secondary-btn" to={`/students/${id}/edit`}><Pencil size={16}/> Edit</Link><button className="danger-btn" disabled={busy} onClick={remove}><Trash2 size={16}/> Delete</button></div>
      </div>
      <div className="details-section"><h3>Personal information</h3><div className="details-grid">
        <Detail icon={<Hash/>} label="Student ID" value={student.student_id}/><Detail icon={<Mail/>} label="Email address" value={student.email}/>
        <Detail icon={<Phone/>} label="Contact number" value={student.contact_number}/><Detail icon={<CalendarDays/>} label="Date of birth" value={student.date_of_birth}/>
        <Detail icon={<CalendarDays/>} label="Enrollment date" value={student.enrollment_date}/><Detail icon={<UserRound/>} label="Full name" value={`${student.first_name} ${student.last_name}`}/>
      </div></div>
    </section>
  </div>;
}
function Detail({icon,label,value}){return <div className="detail-item"><span className="detail-icon">{icon}</span><div><small>{label}</small><b>{value}</b></div></div>}
