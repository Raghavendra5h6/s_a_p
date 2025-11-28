import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

const Chart = ({ students }) => {
  if (students.length === 0) return <p>No data to display</p>;

  const subjects = Object.keys(students[0].scores);

  const chartData = students.map(s => ({
    first_name: s.first_name,
    last_name: s.last_name,
    ...s.scores,
    attendance: s.attendance
  }));

  const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#8dd1e1', '#a4de6c', '#ff69b4'];
  const attendanceColor = '#ff0000';

  return (
    <BarChart
      width={1800}
      height={500}         // give a bit more height
      data={chartData}
      margin={{ top: 10, right: 20, left: 10, bottom: 10 }} // increased bottom margin
    >
      <XAxis
        dataKey="first_name"
        tick={({ x, y, payload, index }) => {
          const student = chartData[index];
          return (
            <text x={x} y={y + 0} textAnchor="middle"> {/* moved labels further down */}
              <tspan x={x} dy="0">{student.first_name}</tspan>
              <tspan x={x} dy="11">{student.last_name}</tspan>
            </text>
          );
        }}
        tickMargin={10} // extra margin between axis line and ticks (optional)
      />
      <YAxis yAxisId="left" label={{ value: 'Scores', angle: -90, position: 'insideLeft' }} />
      <YAxis
        yAxisId="right"
        orientation="right"
        label={{ value: 'Attendance', angle: -90, position: 'insideRight' }}
      />
      <Tooltip />
      <Legend />
      <CartesianGrid stroke="#eee" strokeDasharray="5 5" />

      {subjects.map((sub, index) => (
        <Bar
          key={sub}
          yAxisId="left"
          dataKey={sub}
          fill={colors[index % colors.length]}
        />
      ))}

      <Bar
        key="attendance"
        yAxisId="right"
        dataKey="attendance"
        fill={attendanceColor}
      />
    </BarChart>
  );
};

export default Chart;
