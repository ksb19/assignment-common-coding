import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

const ApiDemo = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const clearData = () => {
    setUsers([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">API Data Fetching</h1>
          
          <div className="flex gap-4 mb-6">
            <button 
              onClick={fetchUsers} 
              disabled={loading}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                loading 
                  ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {loading ? 'Loading...' : 'Fetch Users'}
            </button>
            <button 
              onClick={clearData}
              className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={users.length === 0}
            >
              Clear Data
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 mb-3">Error: {error}</p>
              <button 
                onClick={fetchUsers} 
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors text-sm"
              >
                Retry
              </button>
            </div>
          )}

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-2">Fetching data...</p>
            </div>
          )}

          {users.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {users.map(user => (
                <div key={user.id} className="bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{user.name}</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium text-gray-700">Email:</span> <span className="text-blue-600">{user.email}</span></p>
                    <p><span className="font-medium text-gray-700">Phone:</span> <span className="text-gray-600">{user.phone}</span></p>
                    <p><span className="font-medium text-gray-700">Website:</span> <span className="text-blue-600">{user.website}</span></p>
                    <p><span className="font-medium text-gray-700">Company:</span> <span className="text-gray-600">{user.company.name}</span></p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && !error && users.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-6l-2 2h-4l-2-2H4" />
                </svg>
              </div>
              <p className="text-gray-600 italic">No data loaded. Click "Fetch Users" to load data from JSONPlaceholder API.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApiDemo;
