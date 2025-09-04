import { useState, useEffect } from 'react';

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    document.body.className = isDarkMode ? 'dark-theme' : 'light-theme';
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <div className={`min-h-screen py-8 transition-colors ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4">
        <div className={`rounded-lg shadow-md p-6 transition-colors ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h1 className={`text-3xl font-bold mb-6 border-b-2 pb-3 transition-colors ${
            isDarkMode ? 'text-white border-gray-600' : 'text-gray-900 border-gray-200'
          }`}>
            Theme Toggle
          </h1>
          
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center">
              <button 
                onClick={toggleTheme} 
                className={`px-8 py-3 rounded-lg font-medium text-lg transition-all transform hover:scale-105 ${
                  isDarkMode 
                    ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-400' 
                    : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
              >
                Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
              </button>
              <p className={`mt-4 text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Current theme: <span className="font-semibold">{isDarkMode ? 'Dark' : 'Light'}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeToggle;
