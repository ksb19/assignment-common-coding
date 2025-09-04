import { useState, useMemo } from 'react';

interface Item {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
}

const SearchFilter = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const items: Item[] = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 999, description: 'High-performance laptop for work' },
    { id: 2, name: 'Coffee Mug', category: 'Kitchen', price: 15, description: 'Ceramic coffee mug' },
    { id: 3, name: 'Smartphone', category: 'Electronics', price: 699, description: 'Latest smartphone with great camera' },
    { id: 4, name: 'Book', category: 'Education', price: 25, description: 'Learn React development' },
    { id: 5, name: 'Headphones', category: 'Electronics', price: 199, description: 'Noise-cancelling headphones' },
    { id: 6, name: 'Cooking Pan', category: 'Kitchen', price: 45, description: 'Non-stick cooking pan' },
    { id: 7, name: 'Notebook', category: 'Education', price: 8, description: 'Spiral notebook for notes' },
    { id: 8, name: 'Mouse', category: 'Electronics', price: 29, description: 'Wireless computer mouse' },
    { id: 9, name: 'Tea Set', category: 'Kitchen', price: 35, description: 'Complete tea set with cups' },
    { id: 10, name: 'Calculator', category: 'Education', price: 12, description: 'Scientific calculator' }
  ];

  const categories = [...new Set(items.map(item => item.category))];

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === '' || item.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">Search Filter</h1>
          
          <div className="flex flex-wrap gap-4 mb-6 items-end">
            <div className="flex-1 min-w-80">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Items</label>
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            
            <div className="min-w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <button 
              onClick={clearFilters} 
              className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700 transition-colors font-medium"
            >
              Clear Filters
            </button>
          </div>

          <div className="mb-4">
            <p className="text-gray-700 font-medium">
              Showing <span className="text-blue-600">{filteredItems.length}</span> of <span className="text-gray-900">{items.length}</span> items
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
                <div className="space-y-2">
                  <p className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full inline-block">
                    {item.category}
                  </p>
                  <p className="text-lg font-bold text-green-600">${item.price}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-gray-600 italic">No items match your search criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
