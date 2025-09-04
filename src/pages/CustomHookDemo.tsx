import { useState } from 'react';
import useFetch from '../hooks/useFetch';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

const CustomHookDemo = () => {
  const [postId, setPostId] = useState(1);
  const { data: post, loading, error, refetch } = useFetch<Post>(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  const handlePrevious = () => {
    if (postId > 1) {
      setPostId(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (postId < 100) {
      setPostId(prev => prev + 1);
    }
  };

  const handleRandom = () => {
    const randomId = Math.floor(Math.random() * 100) + 1;
    setPostId(randomId);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">Custom Hook Demo</h1>
          
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-wrap gap-3 mb-6 justify-center items-center">
              <button 
                onClick={handlePrevious} 
                disabled={postId <= 1 || loading}
                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              <span className="bg-gray-100 px-4 py-2 rounded-md font-semibold text-gray-800">
                Post ID: {postId}
              </span>
              
              <button 
                onClick={handleNext} 
                disabled={postId >= 100 || loading}
                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
              
              <button 
                onClick={handleRandom}
                disabled={loading}
                className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Random Post
              </button>
              
              <button 
                onClick={refetch}
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Refetch
              </button>
            </div>

            {loading && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <p className="text-gray-600 mt-2">Loading post...</p>
              </div>
            )}
            
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
                <p className="text-red-800 mb-3">Error: {error}</p>
                <button 
                  onClick={refetch} 
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors text-sm"
                >
                  Try Again
                </button>
              </div>
            )}

            {post && !loading && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4 capitalize">{post.title}</h2>
                <div className="flex gap-4 mb-4 text-sm text-gray-600">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">Post ID: {post.id}</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded">User ID: {post.userId}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{post.body}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomHookDemo;
