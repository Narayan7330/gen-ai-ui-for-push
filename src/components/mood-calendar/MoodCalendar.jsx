import React, { useState } from 'react';
import './MoodCalendar.css';

const moodOptions = [
  { mood: 'Happy',      emoji: '😊', color: '#2ecc71' },
  { mood: 'Calm',       emoji: '😌', color: '#3498db' },
  { mood: 'Sad',        emoji: '😔', color: '#95a5a6' },
  { mood: 'Anxious',    emoji: '😬', color: '#f39c12' },
  { mood: 'Angry',      emoji: '😡', color: '#e74c3c' },
  { mood: 'Productive', emoji: '😎', color: '#8e44ad' },
];

const MoodCalendar = ({ moods, onLogMood }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const today = new Date();

  const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  const startDay = startOfMonth.getDay();
  const daysInMonth = endOfMonth.getDate();

  const handleDayClick = (day) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dateKey = date.toISOString().split('T')[0];
    setSelectedDate(prevSelected => (prevSelected === dateKey ? null : dateKey));
  };

  const handleMoodSelect = (mood) => {
    if (selectedDate) {
      onLogMood(selectedDate, mood);
      setSelectedDate(null);
    }
  };

  const prevMonth = () => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)));
  const nextMonth = () => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)));

  return (
    <section id="mood-calendar" className="mood-container">
      <h2>Your Mood Calendar</h2>
      <div className="calendar">
        <div className="calendar-header">
          <button onClick={prevMonth}>&lt;</button>
          <h3>{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
          <button onClick={nextMonth}>&gt;</button>
        </div>
        <div className="calendar-weekdays">
          <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
        </div>
        <div className="calendar-grid">
          {Array.from({ length: startDay }).map((_, i) => <div key={`empty-${i}`} className="calendar-day empty"></div>)}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const dateKey = date.toISOString().split('T')[0];
            const moodInfo = moodOptions.find(m => m.mood === moods[dateKey]);
            const isToday = today.toDateString() === date.toDateString();
            
            return (
              <div
                key={day}
                className={`calendar-day ${isToday ? 'today' : ''}`}
                onClick={() => handleDayClick(day)}
                style={{ background: moodInfo ? moodInfo.color : '' }}
              >
                <span className="day-number" style={{ color: moodInfo ? 'white' : '' }}>{day}</span>
                {moodInfo && <span className="mood-emoji">{moodInfo.emoji}</span>}
              </div>
            );
          })}
        </div>
      </div>

      {selectedDate && (
        <div className="mood-selection-container">
          <h4>How were you on {new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}?</h4>
          <div className="mood-options-list">
            {moodOptions.map(option => (
              <span 
                key={option.mood} 
                className="mood-option-icon" 
                title={option.mood}
                onClick={() => handleMoodSelect(option.mood)}
              >
                {option.emoji}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default MoodCalendar;