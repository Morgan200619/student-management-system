import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import StudentFields from '../components/StudentFields';
import { getStudent, saveStudent } from '../api';

const empty={first_name:'',last_name:'',student_id:'',email:'',date_of_birth:'',contact_number:'',enrollment_date:'',status:'Active'};
export default function StudentForm(){
  const {id}=useParams(); const editing=Boolean(id); const navigate=useNavigate();
  const [values,setValues]=useState(empty); const [picture,setPicture]=useState(null);
  const [errors,setErrors]=useState({}); const [message,setMessage]=useState(''); const [loading,setLoading]=useState(false); const [fetching,setFetching]=useState(editing);
  useEffect(()=>{if(editing)getStudent(id).then(r=>setValues({...r.data})).catch(e=>setMessage(e.message)).finally(()=>setFetching(false));},[id,editing]);
  function change(e){
    const {name,value,files}=e.target;
    if(name==='profile_picture'){setPicture(files?.[0] || null);return;}
    setValues(v=>({...v,[name]:value}));
    setErrors(v=>({...v,[name]:''}));
  }
  async function submit(e){
    e.preventDefault();setMessage('');setErrors({});
    const required=['first_name','last_name','student_id','email','date_of_birth','contact_number','enrollment_date'];
    const next={};required.forEach(k=>{if(!String(values[k]||'').trim())next[k]='This field is required.';});
    if(values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))next.email='Enter a valid email.';
    if(Object.keys(next).length){setErrors(next);setMessage('Please check the highlighted fields.');return;}
    const data=new FormData();
    required.forEach(k=>data.append(k,values[k]));
    data.append('status',values.status || 'Active');
    if(picture)data.append('profile_picture',picture);
    else if(values.profile_picture)data.append('existing_picture',values.profile_picture);
    setLoading(true);
    try{const result=await saveStudent(data,id);navigate(`/students/${result.data.id}`);}
    catch(err){setMessage(err.message);}
    finally{setLoading(false);}
  }
  if(fetching)return <p>Loading student information...</p>;
  return <div className="stack">
    <Link to={editing?`/students/${id}`:'/'} className="back-link"><ArrowLeft size={17}/> Back</Link>
    <section className="panel form-panel"><div className="panel-heading"><div><h3>{editing?'Edit student':'Add a new student'}</h3><p>Enter the student’s information below. Fields marked * are required.</p></div></div>
      {message&&<div className="alert error">{message}</div>}
      <form onSubmit={submit}><StudentFields values={values} onChange={change} errors={errors}/>
        <div className="form-footer"><Link className="cancel-btn" to={editing?`/students/${id}`:'/'}>Cancel</Link><button className="primary-btn" disabled={loading}><Save size={17}/>{loading?'Saving...':editing?'Save changes':'Create student'}</button></div>
      </form>
    </section>
  </div>;
}
