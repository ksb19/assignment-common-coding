import { useState, useMemo } from 'react';

interface Item {
  id: number;
  name: string;
  category: string;
  description: string;
}

const Pagination = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const allItems: Item[] = Array.from({ length: 47 }, (_, index) => ({
    id: index + 1,
    name: `Item ${index + 1}`,
    category: ['Electronics', 'Books', 'Clothing', 'Home', 'Sports'][index % 5],
    description: `This is the description for item number ${index + 1}. It contains some detailed information about the item.`
  }));

  const totalPages = Math.ceil(allItems.length / itemsPerPage);

  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return allItems.slice(startIndex, endIndex);
  }, [currentPage, allItems]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    
    return pageNumbers;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">Pagination Component</h1>
          
          <div className="max-w-5xl mx-auto">
            <div className="mb-4">
              <p className="text-gray-700 font-medium">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, allItems.length)} of {allItems.length} items
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {currentItems.map(item => (
                <div key={item.id} className="bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{item.description}</p>
                  <div className="text-xs text-gray-500">ID: {item.id}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center space-y-4">
              <div className="flex flex-wrap justify-center items-center gap-2">
                <button 
                  onClick={goToPrevious}
                  disabled={currentPage === 1}
                  className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                <div className="flex items-center gap-1">
                  {currentPage > 3 && (
                    <>
                      <button 
                        onClick={() => goToPage(1)} 
                        className="bg-white border border-gray-300 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        1
                      </button>
                      {currentPage > 4 && <span className="text-gray-500 px-2">...</span>}
                    </>
                  )}

                  {getPageNumbers().map(pageNumber => (
                    <button
                      key={pageNumber}
                      onClick={() => goToPage(pageNumber)}
                      className={`px-3 py-2 rounded-md transition-colors font-medium ${
                        currentPage === pageNumber
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  ))}

                  {currentPage < totalPages - 2 && (
                    <>
                      {currentPage < totalPages - 3 && <span className="text-gray-500 px-2">...</span>}
                      <button 
                        onClick={() => goToPage(totalPages)} 
                        className="bg-white border border-gray-300 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                </div>

                <button 
                  onClick={goToNext}
                  disabled={currentPage === totalPages}
                  className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>

              <div className="text-center text-gray-600">
                <p>Page {currentPage} of {totalPages}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
