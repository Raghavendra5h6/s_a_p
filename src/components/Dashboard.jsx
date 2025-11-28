import React, { useContext, useState } from 'react';
import { StudentContext } from '../context/StudentContext';
import Chart from './Chart';

const Dashboard = () => {
  const { students, subjects } = useContext(StudentContext);

  const [filterClass, setFilterClass] = useState('');
  const [filterSection, setFilterSection] = useState('');

  // ✅ Only Class 9 and Class 10
  const classOptions = ['9', '10'];
  const sectionOptions = ['A', 'B', 'C'];

  const filteredStudents = students.filter(s =>
    (!filterClass || s.class_name === filterClass) &&
    (!filterSection || s.section === filterSection)
  );

  const totalStudents = filteredStudents.length;

  // Average per subject
  const averageScores = {};
  subjects.forEach(sub => {
    averageScores[sub] = totalStudents > 0
      ? (filteredStudents.reduce((sum, s) => sum + (s.scores[sub] || 0), 0) / totalStudents).toFixed(2)
      : 0;
  });

  const averageAttendance = totalStudents > 0
    ? (filteredStudents.reduce((sum, s) => sum + s.attendance, 0) / totalStudents).toFixed(2)
    : 0;

  return (
    <div>
      <h2>Dashboard</h2>

      {/* Filters */}
      <div style={{ marginBottom: '15px' }}>
        <select value={filterClass} onChange={e => setFilterClass(e.target.value)}>
          <option value="">All Classes</option>
          {classOptions.map(cls => <option key={cls} value={cls}>{cls} Class</option>)}
        </select>

        <select value={filterSection} onChange={e => setFilterSection(e.target.value)} style={{ marginLeft: '5px' }}>
          <option value="">All Sections</option>
          {sectionOptions.map(sec => <option key={sec} value={sec}>{sec}</option>)}
        </select>
      </div>

      {/* Stats */}
      <div style={{ marginBottom: '15px' }}>
        <p>Total Students: {totalStudents}</p>
        {subjects.map(sub => <p key={sub}>{sub} Avg: {averageScores[sub]}</p>)}
        <p>Average Attendance: {averageAttendance}%</p>
      </div>

      <Chart students={filteredStudents} />
    </div>
  );
};

export default Dashboard;