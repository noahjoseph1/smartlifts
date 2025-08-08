import React from 'react';
import { CheckCircle, RotateCcw } from 'lucide-react';

const WorkoutCard = ({ day, workout, isCompleted, isRestDay, darkMode, onToggle }) => {
  return (
    <div
      className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
        isRestDay
          ? `${darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-200 bg-gray-50'}`
          : isCompleted
          ? 'border-green-500 bg-green-50'
          : `${darkMode ? 'border-blue-600 bg-blue-900 hover:border-blue-500' : 'border-blue-200 bg-blue-50 hover:border-blue-400'}`
      }`}
      onClick={() => !isRestDay && onToggle()}
    >
      <div className="text-center">
        <div className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>{day}</div>
        <div className={`text-sm font-medium mb-2 ${
          isRestDay 
            ? `${darkMode ? 'text-gray-400' : 'text-gray-500'}` 
            : isCompleted 
            ? 'text-green-700' 
            : `${darkMode ? 'text-blue-300' : 'text-blue-700'}`
        }`}>
          {workout}
        </div>
        {!isRestDay && (
          <div className="flex justify-center">
            {isCompleted ? (
              <CheckCircle className="w-6 h-6 text-green-500" />
            ) : (
              <div className={`w-6 h-6 border-2 ${darkMode ? 'border-gray-500' : 'border-gray-300'} rounded-full`} />
            )}
          </div>
        )}
        {isRestDay && (
          <div className="flex justify-center">
            <RotateCcw className={`w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkoutCard;