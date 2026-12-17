import { useEffect, useMemo, useState } from 'react';
import { Search, Plus, Users, GraduationCap, Pencil, Trash2, X, UserRound, Mail, Phone, BookOpen, CalendarDays, CheckCircle2 } from 'lucide-react';

const initialStudents = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav.sharma@example.com', phone: '9876543210', course: 'Computer Science', year: '2nd Year', joined: '2026-06-12' },
  { id: 2, name: 'Priya Kumar', email: 'priya.kumar@example.com', phone: '9123456780', course: 'Information Technology', year: '3rd Year', joined: '2026-07-04' },
  { id: 3, name: 'Ibrahim Khan', email: 'ibrahim.khan@example.com', phone: '9988776655', course: 'Artificial Intelligence', year: '1st Year', joined: '2026-08-19' },
];

const emptyForm = { name: '', email: '', phone: '', course: '', year: '' };

function StudentForm({ student, onSave, onCancel }) {
  const [form, setForm] = useState(student || emptyForm);
  const [errors, setErrors] = useState({});
  useEffect(() => { setForm(student || emptyForm); setErrors({}); }, [student]);

  function validate() {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter a name with at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!form.course) next.course = 'Choose a course.';
    if (!form.year) next.year = 'Choose an academic year.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (validate()) onSave({ ...form, name: form.name.trim(), email: form.email.trim().toLowerCase() });
  }

  const field = (key, label, placeholder, icon, type = 'text') => (
    <label className="field" key={key}>
      <span>{label}</span>
      <div className={`input-wrap ${errors[key] ? 'has-error' : ''}`}>
        {icon}
        <input type={type} value={form[key]} placeholder={placeholder}
          onChange={e => setForm({ ...form, [key]: e.target.value })} />
      </div>
      {errors[key] && <small className="error">{errors[key]}</small>}
    </label>
  );

  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onCancel()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="modal-head">
        <div><p className="eyebrow">STUDENT RECORD</p><h2 id="form-title">{student ? 'Edit student' : 'Register a student'}</h2>
          <p className="muted">Fill in the details below to {student ? 'update this' : 'create a new'} record.</p></div>
        <button className="icon-btn" onClick={onCancel} aria-label="Close"><X size={19}/></button>
      </div>
      <form onSubmit={submit} noValidate>
        <div className="form-grid">
          {field('name', 'Full name', 'e.g. Alex Morgan', <UserRound size={17}/>)}
          {field('email', 'Email address', 'name@example.com', <Mail size={17}/>, 'email')}
          {field('phone', 'Mobile number', '10-digit mobile number', <Phone size={17}/>, 'tel')}
          <label className="field"><span>Course</span><div className={`select-wrap ${errors.course ? 'has-error' : ''}`}><BookOpen size={17}/><select value={form.course} onChange={e => setForm({...form, course:e.target.value})}><option value="">Select course</option>{['Computer Science','Information Technology','Artificial Intelligence','Electronics & Communication','Mechanical Engineering','Business Administration'].map(c=><option key={c}>{c}</option>)}</select></div>{errors.course && <small className="error">{errors.course}</small>}</label>
          <label className="field"><span>Academic year</span><div className={`select-wrap ${errors.year ? 'has-error' : ''}`}><CalendarDays size={17}/><select value={form.year} onChange={e => setForm({...form, year:e.target.value})}><option value="">Select year</option>{['1st Year','2nd Year','3rd Year','4th Year'].map(y=><option key={y}>{y}</option>)}</select></div>{errors.year && <small className="error">{errors.year}</small>}</label>
        </div>
        <div className="form-actions"><button type="button" className="btn btn-light" onClick={onCancel}>Cancel</button><button className="btn btn-primary" type="submit">{student ? 'Save changes' : 'Add student'}</button></div>
      </form>
    </section>
  </div>;
}

function StudentRow({ student, onEdit, onDelete }) {
  const initials = student.name.split(' ').map(x => x[0]).slice(0,2).join('').toUpperCase();
  return <tr>
    <td><div className="student-cell"><div className="avatar">{initials}</div><div><strong>{student.name}</strong><small>{student.email}</small></div></div></td>
    <td><span className="course-name">{student.course}</span></td>
    <td><span className="year-pill">{student.year}</span></td>
    <td><span className="joined">{new Date(student.joined + 'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</span></td>
    <td><div className="row-actions"><button className="icon-btn edit" title="Edit student" onClick={() => onEdit(student)}><Pencil size={16}/></button><button className="icon-btn delete" title="Delete student" onClick={() => onDelete(student)}><Trash2 size={16}/></button></div></td>
  </tr>;
}

export default function App() {
  const [students, setStudents] = useState(() => {
    try { return JSON.parse(localStorage.getItem('campusdesk-students')) || initialStudents; } catch { return initialStudents; }
  });
  const [query, setQuery] = useState('');
  const [activeStudent, setActiveStudent] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [notice, setNotice] = useState('');
  useEffect(() => { localStorage.setItem('campusdesk-students', JSON.stringify(students)); }, [students]);

  const filtered = useMemo(() => students.filter(s => [s.name,s.email,s.course,s.year,s.phone].join(' ').toLowerCase().includes(query.toLowerCase())), [students, query]);
  const courses = new Set(students.map(s => s.course)).size;

  function saveStudent(data) {
    if (activeStudent) setStudents(prev => prev.map(s => s.id === activeStudent.id ? {...s, ...data} : s));
    else setStudents(prev => [{...data, id: Date.now(), joined: new Date().toISOString().slice(0,10)}, ...prev]);
    setModalOpen(false); setActiveStudent(null);
    setNotice(activeStudent ? 'Student details updated successfully.' : 'Student registered successfully.');
    setTimeout(() => setNotice(''), 2600);
  }
  function edit(student) { setActiveStudent(student); setModalOpen(true); }
  function remove(student) {
    if (window.confirm(`Delete ${student.name}'s record? This action cannot be undone.`)) {
      setStudents(prev => prev.filter(s => s.id !== student.id));
      setNotice('Student record deleted.'); setTimeout(() => setNotice(''), 2600);
    }
  }
  function openNew() { setActiveStudent(null); setModalOpen(true); }

  return <main className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><GraduationCap size={22}/></div><span>Campus<span className="brand-accent">Desk</span></span></div>
      <div className="side-label">WORKSPACE</div>
      <div className="nav-item active"><Users size={18}/> Student directory</div>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">✦</div><strong>Keep records in sync</strong><p>Your student list is saved locally on this device.</p></div><div className="profile"><div className="profile-avatar">AD</div><div><strong>Administrator</strong><small>Campus manager</small></div></div></div>
    </aside>
    <section className="main-area">
      <header className="topbar"><span className="breadcrumb">Workspace <span>/</span> Students</span><div className="top-right"><span className="status-dot"></span> System operational</div></header>
      <div className="content">
        <div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h1>Student directory</h1><p className="muted">Manage registrations and keep student information organized.</p></div><button className="btn btn-primary" onClick={openNew}><Plus size={18}/> Register student</button></div>
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-top"><span>Total students</span><div className="stat-icon blue"><Users size={18}/></div></div><strong>{students.length.toString().padStart(2,'0')}</strong><small>Registered records</small></div>
          <div className="stat-card"><div className="stat-top"><span>Courses represented</span><div className="stat-icon violet"><BookOpen size={18}/></div></div><strong>{courses.toString().padStart(2,'0')}</strong><small>Distinct courses</small></div>
          <div className="stat-card"><div className="stat-top"><span>Showing now</span><div className="stat-icon green"><CheckCircle2 size={18}/></div></div><strong>{filtered.length.toString().padStart(2,'0')}</strong><small>Matching students</small></div>
        </div>
        <section className="directory-card">
          <div className="directory-head"><div><h2>All students</h2><p className="muted">A complete list of registered students.</p></div><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, email, course..."/>{query && <button onClick={()=>setQuery('')} aria-label="Clear search"><X size={15}/></button>}</div></div>
          <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>COURSE</th><th>YEAR</th><th>REGISTERED</th><th>ACTIONS</th></tr></thead><tbody>
            {filtered.length ? filtered.map(s=><StudentRow key={s.id} student={s} onEdit={edit} onDelete={remove}/>) : <tr><td colSpan="5"><div className="empty-state"><div className="empty-icon"><Search size={22}/></div><strong>No students found</strong><p>Try another search or register a new student.</p></div></td></tr>}
          </tbody></table></div>
          <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{students.length}</strong> students</span><span className="saved-label"><span className="status-dot"></span> Changes saved automatically</span></div>
        </section>
        <footer>© 2026 CampusDesk <span>Student management made simple.</span></footer>
      </div>
    </section>
    {notice && <div className="toast"><CheckCircle2 size={18}/>{notice}</div>}
    {modalOpen && <StudentForm student={activeStudent} onSave={saveStudent} onCancel={()=>{setModalOpen(false);setActiveStudent(null)}}/>}
  </main>;
}