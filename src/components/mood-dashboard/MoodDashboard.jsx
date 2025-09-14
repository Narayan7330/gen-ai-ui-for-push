// src/components/mood-dashboard/MoodDashboard.js

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import './../mood-calendar/MoodCalendar.css';

const MoodDashboard = ({ moods }) => {
  const moodConfig = {
    'Happy':      { emoji: '😊', color: '#2ecc71', score: 2 },
    'Productive': { emoji: '😎', color: '#8e44ad', score: 2 },
    'Calm':       { emoji: '😌', color: '#3498db', score: 1 },
    'Anxious':    { emoji: '😬', color: '#f39c12', score: 0 },
    'Sad':        { emoji: '😔', color: '#95a5a6', score: -1 },
    'Angry':      { emoji: '😡', color: '#e74c3c', score: -2 },
  };

  // --- NEW: Prepare data for the line chart ---
  const last30DaysData = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    
    const dateKey = date.toISOString().split('T')[0];
    const moodName = moods[dateKey];
    const moodInfo = moodName ? moodConfig[moodName] : null;

    last30DaysData.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      moodScore: moodInfo ? moodInfo.score : null,
      moodName: moodName || 'No Entry',
      color: moodInfo ? moodInfo.color : '#ccc'
    });
  }

  // Custom Tooltip for the chart
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="label">{`${label}`}</p>
          <p className="intro" style={{ color: data.color }}>{data.moodName}</p>
        </div>
      );
    }
    return null;
  };
  
  if (Object.keys(moods).length === 0) {
    return (
      <section id="mood-dashboard" className="mood-container">
        <h2>Mood Dashboard</h2>
        <div className="dashboard-card">
          <p>Log a mood to see your dashboard! 📝</p>
        </div>
      </section>
    );
  }

  return (
    <section id="mood-dashboard" className="mood-container">
      <h2>Mood Dashboard</h2>
      <div className="dashboard-card">
        <h3>Your 30-Day Mood Trend</h3>
        <div className="line-chart-container">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={last30DaysData}
              margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" fontSize={12} tick={{ fill: '#636e72' }} />
              <YAxis domain={[-2.5, 2.5]} hide />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" // This makes the line "curvey"
                dataKey="moodScore" 
                stroke="var(--primary-color)" 
                strokeWidth={3} 
                dot={{ r: 5 }}
                connectNulls // This connects dots even if there are days with no entries
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default MoodDashboard;