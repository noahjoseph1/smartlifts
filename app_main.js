import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import CalendarView from './components/CalendarView';
import ChatInterface from './components/ChatInterface';

const App = () => {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [darkMode, setDarkMode] = useState(false);
  const [userData, setUserData] = useState({
    name: '',
    goals: '',
    daysPerWeek: 0,
    split: null,
    completedWorkouts: []
  });

  const handleUserInput = (field, value) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  const commonProps = {
    darkMode,
    setDarkMode,
    userData,
    setUserData,
    handleUserInput,
    currentStep,
    setCurrentStep
  };

  if (currentStep === 'welcome') {
    return <WelcomeScreen {...commonProps} />;
  }

  if (currentStep === 'calendar') {
    return <CalendarView {...commonProps} />;
  }

  if (currentStep === 'chat') {
    return <ChatInterface {...commonProps} />;
  }

  return null;
};

export default App;