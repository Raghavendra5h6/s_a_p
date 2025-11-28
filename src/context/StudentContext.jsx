import React, { createContext, useState } from 'react';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const subjects = ['Telugu', 'English', 'Maths', 'Hindi', 'Science', 'Social'];

  const [students, setStudents] = useState([
    {
      id: 1,
      first_name: 'Alice',
      last_name: 'Smith',
      class_name: '10',
      section: 'A',
      scores: { Telugu: 85, English: 90, Maths: 88, Hindi: 80, Science: 92, Social: 87 },
      attendance: 90
    },
    {
      id: 2,
      first_name: 'Bob',
      last_name: 'Johnson',
      class_name: '10',
      section: 'B',
      scores: { Telugu: 70, English: 75, Maths: 72, Hindi: 68, Science: 80, Social: 78 },
      attendance: 80
    },
    {
      id: 3,
      first_name: 'Charlie',
      last_name: 'Brown',
      class_name: '10',
      section: 'C',
      scores: { Telugu: 95, English: 98, Maths: 92, Hindi: 90, Science: 96, Social: 94 },
      attendance: 85
    },
    {
      id: 4,
      first_name: 'Charlie',
      last_name: 'John',
      class_name: '10',
      section: 'A',
      scores: { Telugu: 92, English: 90, Maths: 80, Hindi: 93, Science: 89, Social: 85 },
      attendance: 80
    },
    {
      id: 5,
      first_name: 'John',
      last_name: 'jain',
      class_name: '10',
      section: 'B',
      scores: { Telugu: 89, English: 73, Maths: 80, Hindi: 75, Science: 81, Social: 84 },
      attendance: 75
    },
    {
      id: 6,
      first_name: 'Charlie',
      last_name: 'Johnson',
      class_name: '10',
      section: 'C',
      scores: { Telugu: 87, English: 91, Maths: 70, Hindi: 92, Science: 76, Social: 75 },
      attendance: 70
    },
    {
      id: 7,
      first_name: 'Alice',
      last_name: 'Smith',
      class_name: '9',
      section: 'A',
      scores: { Telugu: 80, English: 85, Maths: 79, Hindi: 89, Science: 82, Social: 78 },
      attendance: 90
    },
    {
      id: 8,
      first_name: 'Bob',
      last_name: 'Johnson',
      class_name: '9',
      section: 'B',
      scores: { Telugu: 85, English: 89, Maths: 87, Hindi: 90, Science: 82, Social: 81 },
      attendance: 85
    },
    {
      id: 9,
      first_name: 'Charlie',
      last_name: 'Brown',
      class_name: '9',
      section: 'C',
      scores: { Telugu: 89, English: 90, Maths: 85, Hindi: 88, Science: 80, Social: 81 },
      attendance: 80
    },
    {
      id: 10,
      first_name: 'Charlie',
      last_name: 'John',
      class_name: '9',
      section: 'A',
      scores: { Telugu: 87, English: 89, Maths: 86, Hindi: 86, Science: 84, Social: 81 },
      attendance: 75
    },
    {
      id: 11,
      first_name: 'John',
      last_name: 'jain',
      class_name: '9',
      section: 'B',
      scores: { Telugu: 84, English: 85, Maths: 81, Hindi: 90, Science: 89, Social: 79 },
      attendance: 70
    },
    {
      id: 12,
      first_name: 'Charlie',
      last_name: 'Johnson',
      class_name: '9',
      section: 'C',
      scores: { Telugu: 85, English: 84, Maths: 80, Hindi: 86, Science: 81, Social: 82 },
      attendance: 60
    },
  ]);

  const addStudent = (student) => {
    // If user adds scores manually, make sure all subjects exist
    const completeScores = {};
    subjects.forEach(sub => {
      completeScores[sub] = student.scores?.[sub] || 0;
    });

    setStudents(prev => [...prev, { ...student, id: Date.now(), scores: completeScores }]);
  };

  const deleteStudent = (id) => {
    setStudents(prev => prev.filter(student => student.id !== id));
  };

  return (
    <StudentContext.Provider value={{ students, addStudent, deleteStudent, setStudents, subjects }}>
      {children}
    </StudentContext.Provider>
  );
};
