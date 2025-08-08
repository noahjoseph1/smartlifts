import React, { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const ChatInterface = ({ 
  darkMode, 
  setDarkMode, 
  userData, 
  setCurrentStep 
}) => {
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');

  const handleChat = () => {
    if (!chatInput.trim()) return;
    
    const userMessage = chatInput.toLowerCase();
    setChatMessages(prev => [...prev, { type: 'user', message: chatInput }]);
    
    let aiResponse = "";
    
    if (userMessage.includes('split') || userMessage.includes('routine')) {
      aiResponse = `Based on your ${userData.split?.name}, you're following a proven approach! This split works because ${userData.split?.evidence.toLowerCase()}. Need help modifying it for your specific needs?`;
    } else if (userMessage.includes('rest') || userMessage.includes('recovery') || userMessage.includes('sleep')) {
      aiResponse = "Rest is when the magic happens! Your muscles actually grow during recovery, not during lifting"
    }
  }
}