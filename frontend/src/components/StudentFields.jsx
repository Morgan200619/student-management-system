export default function StudentFields({ values, onChange, errors = {} }) {
  const fields = [
    ['first_name','First name','text'],['last_name','Last name','text'],
    ['student_id','Student ID','text'],['email','Email address','email'],
    ['date_of_birth','Date of birth','date'],['contact_number','Contact number','tel'],
    ['enrollment_date','Enrollment date','date']
  ];
  return <div className="form-grid">
    {fields.map(([name,label,type]) => <label className="field" key={name}>
      <span>{label} <i>*</i></span>
      <input type={type} name={name} value={values[name] || ''} onChange={onChange} required/>
      {errors[name] && <small className="field-error">{errors[name]}</small>}
    </label>)}
    <label className="field"><span>Status</span><select name="status" value={values.status || 'Active'} onChange={onChange}><option>Active</option><option>Inactive</option><option>Graduated</option></select></label>
    <label className="field full-field"><span>Profile picture (optional)</span><input type="file" name="profile_picture" accept="image/png,image/jpeg,image/webp" onChange={onChange}/><small>JPG, PNG or WEBP. Maximum 3 MB.</small></label>
  </div>;
}
