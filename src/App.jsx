import React, { useState } from 'react';
import './App.css';
import Navbar from './components/navbar/navbar';
import HeroSection from './components/hero/hero';
import About from './components/about/about';
import Contact from './components/contact/contact';
import MoodCalendar from './components/mood-calendar/MoodCalendar';
import MoodDashboard from './components/mood-dashboard/MoodDashboard';
import './components/mood-calendar/MoodCalendar.css';

function App() {
  const [moods, setMoods] = useState({
    '2025-09-08': 'Productive',
    '2025-09-09': 'Productive',
    '2025-09-10': 'Happy',
    '2025-09-11': 'Sad',
    '2025-09-12': 'Calm',
    '2025-09-13': 'Happy',
    '2025-09-14': 'Happy',
  });

  const handleLogMood = (date, mood) => {
    setMoods((prevMoods) => ({
      ...prevMoods,
      [date]: mood,
    }));
  };

  return (
    <>
      <Navbar />
      <HeroSection />
      {/* The id="mood-tracker" makes the navbar link work */}
      <main id="mood-tracker" className="mood-tracker-wrapper">
        <MoodCalendar moods={moods} onLogMood={handleLogMood} />
        <MoodDashboard moods={moods} />
      </main>
      <About />
      <Contact />
    </>
  );
}

export default App;