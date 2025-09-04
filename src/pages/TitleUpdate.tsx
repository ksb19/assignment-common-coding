import { useState, useEffect } from 'react';

const TitleUpdate = () => {
  const [clickCount, setClickCount] = useState(0);
  const [customTitle, setCustomTitle] = useState('');
  const [originalTitle] = useState(document.title);

  useEffect(() => {
    document.title = `Clicks: ${clickCount}`;
    
    return () => {
      document.title = originalTitle;
    };
  }, [clickCount, originalTitle]);

  const handleClick = () => {
    setClickCount(prev => prev + 1);
  };

  const resetCount = () => {
    setClickCount(0);
  };

  const updateCustomTitle = () => {
    if (customTitle.trim()) {
      document.title = customTitle;
    }
  };

  const restoreOriginalTitle = () => {
    document.title = originalTitle;
    setCustomTitle('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">Document Title Update</h1>
          
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Click Counter Title Update</h3>
              <p className="text-blue-800 mb-4">Each click updates the document title with the current count.</p>
              
              <div className="flex flex-wrap gap-4 items-center justify-center mb-4">
                <button 
                  onClick={handleClick} 
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
                >
                  Click Me! (Count: {clickCount})
                </button>
                <button 
                  onClick={resetCount} 
                  className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors font-medium"
                >
                  Reset Count
                </button>
              </div>
              
              <div className="bg-white border border-blue-200 rounded-md p-4">
                <p className="text-blue-900">
                  <span className="font-medium">Current Title:</span> 
                  <span className="font-bold ml-2">{document.title}</span>
                </p>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-900 mb-4">Custom Title Update</h3>
              <p className="text-green-800 mb-4">Set a custom document title.</p>
              
              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Enter custom title..."
                  className="flex-1 min-w-64 px-3 py-2 border border-green-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                />
                <button 
                  onClick={updateCustomTitle}
                  disabled={!customTitle.trim()}
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Update Title
                </button>
                <button 
                  onClick={restoreOriginalTitle}
                  className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors font-medium"
                >
                  Restore Original
                </button>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Title Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex flex-wrap gap-2">
                  <span className="font-medium text-gray-700 min-w-32">Original Title:</span> 
                  <span className="text-gray-900 bg-white px-2 py-1 rounded border">{originalTitle}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-medium text-gray-700 min-w-32">Current Title:</span> 
                  <span className="text-gray-900 bg-white px-2 py-1 rounded border">{document.title}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-medium text-gray-700 min-w-32">Click Count:</span> 
                  <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-200 font-semibold">{clickCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitleUpdate;
