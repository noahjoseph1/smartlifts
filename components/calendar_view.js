import React, { useState } from 'react';
import { Calendar, MessageSquare } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import WorkoutCard from './WorkoutCard';

const CalendarView = ({ 
  darkMode, 
  setDarkMode, 
  userData, 
  setUserData, 
  setCurrentStep 
}) => {
  const [currentWeek, setCurrentWeek] = useState(0);

  const getDaysOfWeek = () => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const toggleWorkout = (dayIndex) => {
    const workoutKey = `${currentWeek}-${dayIndex}`;
    setUserData(prev => ({
      ...prev,
      completedWorkouts: prev.completedWorkouts.includes(workoutKey)
        ? prev.completedWorkouts.filter(w => w !== workoutKey)
        : [...prev.completedWorkouts, workoutKey]
    }));
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-blue-50 to-blue-100'} p-4`}>
      <div className="max-w-6xl mx-auto">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6 mb-6`}>
          <div className="flex items-center justify-between mb-4">
            <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Welcome back, {userData.name}!
            </h1>
            <div className="flex gap-2">
              <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
              <button
                onClick={() => setCurrentStep('chat')}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                AI Coach
              </button>
            </div>
          </div>
          
          <div className={`${darkMode ? 'bg-blue-900' : 'bg-blue-50'} rounded-lg p-4`}>
            <h2 className={`font-semibold ${darkMode ? 'text-blue-100' : 'text-blue-900'} mb-2`}>{userData.split.name}</h2>
            <p className={`${darkMode ? 'text-blue-200' : 'text-blue-700'} text-sm mb-2`}>{userData.split.description}</p>
            <p className={`text-xs ${darkMode ? 'text-blue-300' : 'text-blue-600'} italic`}>💡 {userData.split.evidence}</p>
          </div>
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} flex items-center gap-2`}>
              <Calendar className="w-5 h-5" />
              Week {currentWeek + 1}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentWeek(Math.max(0, currentWeek - 1))}
                className={`p-2 border ${darkMode ? 'border-gray-600 hover:bg-gray-700 text-white' : 'border-gray-300 hover:bg-gray-50 text-gray-900'} rounded-lg transition-colors`}
                disabled={currentWeek === 0}
              >
                ←
              </button>
              <button
                onClick={() => setCurrentWeek(currentWeek + 1)}
                className={`p-2 border ${darkMode ? 'border-gray-600 hover:bg-gray-700 text-white' : 'border-gray-300 hover:bg-gray-50 text-gray-900'} rounded-lg transition-colors`}
              >
                →
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-4">
            {getDaysOfWeek().map((day, index) => {
              const workout = userData.split.schedule[index];
              const isCompleted = userData.completedWorkouts.includes(`${currentWeek}-${index}`);
              const isRestDay = workout === 'Rest';
              
              return (
                <WorkoutCard
                  key={index}
                  day={day}
                  workout={workout}
                  isCompleted={isCompleted}
                  isRestDay={isRestDay}
                  darkMode={darkMode}
                  onToggle={() => toggleWorkout(index)}
                />
              );
            })}
          </div>
          
          <div className={`mt-6 text-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Click on workout days to mark them complete. Your schedule automatically adjusts each week.
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;