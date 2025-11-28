import React, { useContext, useState } from 'react';
import { StudentContext } from '../context/StudentContext';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const Analytics = () => {
  const { students, subjects } = useContext(StudentContext);

  const [filterClass, setFilterClass] = useState('');
  const [filterSection, setFilterSection] = useState('');

  // Class options
  const classOptions = ['9', '10'];
  const sectionOptions = ['A', 'B', 'C'];

  // Convert class names if needed (number → string)
  const filteredStudents = students.filter(s =>
    (!filterClass || String(s.class_name) === String(filterClass)) &&
    (!filterSection || s.section === filterSection)
  );

  // Prepare chart data
  const chartData = filteredStudents.map(s => ({
    name: `${s.first_name} ${s.last_name}`,
    ...s.scores,
    attendance: s.attendance
  }));

  // Calculate top and bottom marks per subject
  const topMarks = {};
  const bottomMarks = {};

  subjects.forEach(sub => {
    const scores = filteredStudents.map(s => s.scores[sub]);
    topMarks[sub] = scores.length ? Math.max(...scores) : 0;
    bottomMarks[sub] = scores.length ? Math.min(...scores) : 0;
  });

  // Colors
  const subjectColors = ['#82ca9d', '#ffc658', '#ff8042', '#8884d8', '#a4de6c'];

  return (
    <div>
      <h2>Analytics</h2>

      {/* Filters */}
      <div style={{ marginBottom: '15px' }}>
        <select
          value={filterClass}
          onChange={e => setFilterClass(e.target.value)}
          style={{ marginRight: '5px' }}
        >
          <option value="">All Classes</option>
          {classOptions.map(cls => (
            <option key={cls} value={cls}>{cls} Class</option>
          ))}
        </select>

        <select
          value={filterSection}
          onChange={e => setFilterSection(e.target.value)}
        >
          <option value="">All Sections</option>
          {sectionOptions.map(sec => (
            <option key={sec} value={sec}>{sec}</option>
          ))}
        </select>
      </div>

      {/* Chart */}
      {filteredStudents.length > 0 ? (
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart
            key={filterClass + filterSection}  // Forces rerender when switching 9 ↔ 10
            data={chartData}
            margin={{ top: 20, right: 50, left: 20, bottom: 5 }}
          >
            <XAxis dataKey="name" />
            <YAxis yAxisId="left" label={{ value: 'Scores', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'Attendance', angle: 90, position: 'insideRight' }} />

            <Tooltip />
            <Legend />
            <CartesianGrid stroke="#eee" strokeDasharray="5 5" />

            {/* Bars for each subject */}
            {subjects.map((sub, idx) => (
              <Bar
                key={sub}
                dataKey={sub}
                yAxisId="left"
                fill={subjectColors[idx % subjectColors.length]}
                isAnimationActive={false}
                shape={props => {
                  const { x, y, width, height, value } = props;
                  const fillColor =
                    value === topMarks[sub]
                      ? '#4caf50'
                      : value === bottomMarks[sub]
                      ? '#f44336'
                      : subjectColors[idx % subjectColors.length];

                  return <rect x={x} y={y} width={width} height={height} fill={fillColor} />;
                }}
              />
            ))}

            {/* Attendance Line */}
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="attendance"
              stroke="#0000ff"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      ) : (
        <p>No students found for the selected filters.</p>
      )}
    </div>
  );
};

export default Analytics;
