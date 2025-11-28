import React, { useContext, useState } from 'react';
import { StudentContext } from '../context/StudentContext';

const StudentList = () => {
  const { students, addStudent, deleteStudent, subjects, setStudents } = useContext(StudentContext);

  const [search, setSearch] = useState('');
  const [newStudent, setNewStudent] = useState({
    first_name: '',
    last_name: '',
    class_name: '',
    section: '',
    scores: subjects.reduce((acc, sub) => ({ ...acc, [sub]: '' }), {}),
    attendance: ''
  });

  const [sortSubject, setSortSubject] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  // ✅ Class 9 to Class 10
  const classOptions = ['9', '10'];

  const sectionOptions = ['A', 'B', 'C'];

  // Filter students by search
  let filteredStudents = students.filter(student =>
    `${student.first_name} ${student.last_name}`.toLowerCase().includes(search.toLowerCase())
  );

  // Sort students by selected subject
  if (sortSubject) {
    filteredStudents.sort((a, b) => {
      const diff = a.scores[sortSubject] - b.scores[sortSubject];
      return sortOrder === 'asc' ? diff : -diff;
    });
  }

  const handleAddStudent = (e) => {
    e.preventDefault();
    const { first_name, last_name, class_name, section, scores, attendance } = newStudent;

    if (!first_name || !last_name || !class_name || !section || !attendance ||
        subjects.some(sub => scores[sub] === '')) {
      alert("Please fill all fields and subject marks");
      return;
    }

    const numericScores = {};
    subjects.forEach(sub => numericScores[sub] = Number(scores[sub]));

    addStudent({
      first_name,
      last_name,
      class_name,
      section,
      scores: numericScores,
      attendance: Number(attendance)
    });

    setNewStudent({
      first_name: '',
      last_name: '',
      class_name: '',
      section: '',
      scores: subjects.reduce((acc, sub) => ({ ...acc, [sub]: '' }), {}),
      attendance: ''
    });
  };

  const handleScoreChange = (id, sub, value) => {
    setStudents(prev =>
      prev.map(s => s.id === id ? { ...s, scores: { ...s.scores, [sub]: Number(value) } } : s)
    );
  };

  const topMarks = {};
  const bottomMarks = {};
  subjects.forEach(sub => {
    const scores = students.map(s => s.scores[sub]);
    topMarks[sub] = Math.max(...scores);
    bottomMarks[sub] = Math.min(...scores);
  });

  return (
    <div>
      <h2>Student List</h2>

      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginBottom: '10px' }}
      />

      <select value={sortSubject} onChange={e => setSortSubject(e.target.value)} style={{ marginBottom: '10px', marginLeft: '10px' }}>
        <option value="">Sort by Subject</option>
        {subjects.map(sub => <option key={sub} value={sub}>{sub}</option>)}
      </select>
      <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
        {sortOrder === 'asc' ? 'Asc' : 'Desc'}
      </button>

      <form onSubmit={handleAddStudent} style={{ marginBottom: '15px', marginTop: '10px' }}>
        <input type="text" placeholder="First Name" value={newStudent.first_name}
          onChange={e => setNewStudent({ ...newStudent, first_name: e.target.value })} />
        <input type="text" placeholder="Last Name" value={newStudent.last_name}
          onChange={e => setNewStudent({ ...newStudent, last_name: e.target.value })} />

        <select value={newStudent.class_name} onChange={e => setNewStudent({ ...newStudent, class_name: e.target.value })}>
          <option value="">Select Class</option>
          {classOptions.map(cls => <option key={cls} value={cls}>{cls} Class</option>)}
        </select>

        <select value={newStudent.section} onChange={e => setNewStudent({ ...newStudent, section: e.target.value })}>
          <option value="">Select Section</option>
          {sectionOptions.map(sec => <option key={sec} value={sec}>{sec}</option>)}
        </select>

        {subjects.map(sub => (
          <select
            key={sub}
            value={newStudent.scores[sub]}
            onChange={e =>
              setNewStudent({
                ...newStudent,
                scores: { ...newStudent.scores, [sub]: e.target.value }
              })
            }
          >
            <option value="">Select {sub} Marks</option>
            {Array.from({ length: 101 }, (_, i) => i).map(mark => (
              <option key={mark} value={mark}>{mark}</option>
            ))}
          </select>
        ))}

        <input type="number" placeholder="Attendance"
          value={newStudent.attendance}
          onChange={e => setNewStudent({ ...newStudent, attendance: e.target.value })} />

        <button type="submit">Add Student</button>
      </form>

      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Class</th>
            <th>Section</th>
            {subjects.map(sub => <th key={sub}>{sub}</th>)}
            <th>Attendance</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? filteredStudents.map(student => (
            <tr key={student.id}>
              <td>{student.first_name} {student.last_name}</td>
              <td>{student.class_name}</td>
              <td>{student.section}</td>
              {subjects.map(sub => (
                <td key={sub} style={{
                  backgroundColor:
                    student.scores[sub] === topMarks[sub] ? '#c8e6c9' :
                    student.scores[sub] === bottomMarks[sub] ? '#ffcdd2' : ''
                }}>
                  <select
                    value={student.scores[sub]}
                    onChange={e => handleScoreChange(student.id, sub, e.target.value)}
                    style={{ width: '60px' }}
                  >
                    {Array.from({ length: 101 }, (_, i) => i).map(mark => (
                      <option key={mark} value={mark}>{mark}</option>
                    ))}
                  </select>
                </td>
              ))}
              <td>{student.attendance}%</td>
              <td>
                <button onClick={() => deleteStudent(student.id)} style={{ backgroundColor: 'red', color: 'white' }}>Delete</button>
              </td>
            </tr>
          )) : (
            <tr><td colSpan={5 + subjects.length} style={{ textAlign: 'center' }}>No students found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
