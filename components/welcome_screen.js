import React from 'react';
import { Target } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { getSplitRecommendation } from '../utils/splitRecommendation';

const WelcomeScreen = ({ 
  darkMode, 
  setDarkMode, 
  userData, 
  handleUserInput, 
  setUserData, 
  setCurrentStep 
}) => {
  const generateSplit = () => {
    const split = getSplitRecommendation(userData.goals, userData.daysPerWeek);
    setUserData(prev => ({ ...prev, split }));
    setCurrentStep('calendar');
  };

  const goalOptions = [
    { value: 'strength', label: 'Strength Training', desc: 'Focus on getting stronger' },
    { value: 'muscle', label: 'Muscle Building', desc: 'Maximize muscle growth' },
    { value: 'recovery', label: 'Recovery/Maintenance', desc: 'Maintain fitness, aid recovery' }
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-blue-50 to-blue-100'} p-4`}>
      <div className={`max-w-md mx-auto ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8 mt-8`}>
        <div className="flex justify-end mb-4">
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>
        
        <div className="text-center mb-8">
          <Target className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>Smart Lifts</h1>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Science-based workout splits tailored for you</p>
        </div>
        
        <div className="space-y-6">
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Your Name</label>
            <input
              type="text"
              value={userData.name}
              onChange={(e) => handleUserInput('name', e.target.value)}
              className={`w-full px-4 py-3 border ${darkMode ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
              placeholder="Enter your name"
            />
          </div>
          
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-3`}>Primary Goal</label>
            <div className="space-y-2">
              {goalOptions.map(goal => (
                <button
                  key={goal.value}
                  onClick={() => handleUserInput('goals', goal.value)}
                  className={`w-full p-4 text-left border rounded-lg transition-colors ${
                    userData.goals === goal.value
                      ? `border-blue-500 ${darkMode ? 'bg-blue-900 text-blue-100' : 'bg-blue-50 text-blue-900'}`
                      : `${darkMode ? 'border-gray-600 hover:border-gray-500 bg-gray-700 text-white' : 'border-gray-300 hover:border-gray-400 bg-white text-gray-900'}`
                  }`}
                >
                  <div className="font-medium">{goal.label}</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{goal.desc}</div>
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-3`}>Days Per Week</label>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {[1, 2, 3, 4, 5, 6, 7].map(days => (
                <button
                  key={days}
                  onClick={() => handleUserInput('daysPerWeek', days)}
                  className={`p-3 text-center border rounded-lg font-medium transition-colors ${
                    userData.daysPerWeek === days
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : `${darkMode ? 'border-gray-600 hover:border-gray-500 bg-gray-700 text-white' : 'border-gray-300 hover:border-gray-400 bg-white text-gray-900'}`
                  }`}
                >
                  {days}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleUserInput('daysPerWeek', 'flexible')}
              className={`w-full p-3 text-center border rounded-lg font-medium transition-colors ${
                userData.daysPerWeek === 'flexible'
                  ? 'border-green-500 bg-green-500 text-white'
                  : `${darkMode ? 'border-gray-600 hover:border-gray-500 bg-gray-700 text-white' : 'border-gray-300 hover:border-gray-400 bg-white text-gray-900'}`
              }`}
            >
              🏆 Most Efficient Split (I can go whenever)
            </button>
            {userData.daysPerWeek === 'flexible' && (
              <p className="text-sm text-green-400 mt-2 italic">
                We'll recommend the scientifically optimal split for your goals regardless of schedule constraints.
              </p>
            )}
          </div>
          
          <button
            onClick={generateSplit}
            disabled={!userData.name || !userData.goals || !userData.daysPerWeek}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Generate My Optimal Split
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;