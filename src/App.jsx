import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import StreamGrid from './components/StreamGrid';
import StreamView from './components/StreamView';
import { mockStreams } from './data/mockData';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStream, setSelectedStream] = useState(null);

  // Filter streams based on category and search term
  const filteredStreams = useMemo(() => {
    let filtered = mockStreams;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(stream => stream.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(stream =>
        stream.title.toLowerCase().includes(term) ||
        stream.description.toLowerCase().includes(term) ||
        stream.creator.username.toLowerCase().includes(term) ||
        stream.category.toLowerCase().includes(term)
      );
    }

    // Sort live streams first
    return filtered.sort((a, b) => {
      if (a.isLive && !b.isLive) return -1;
      if (!a.isLive && b.isLive) return 1;
      return b.viewerCount - a.viewerCount; // Then by viewer count
    });
  }, [selectedCategory, searchTerm]);

  const handleStreamClick = (stream) => {
    setSelectedStream(stream);
  };

  const handleBackToStreams = () => {
    setSelectedStream(null);
  };

  // If a stream is selected, show the stream view
  if (selectedStream) {
    return (
      <StreamView
        stream={selectedStream}
        onBack={handleBackToStreams}
      />
    );
  }

  // Main app view
  return (
    <div className="min-h-screen bg-bg">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {selectedCategory === 'All' ? 'Discover Streams' : `${selectedCategory} Streams`}
          </h2>
          <p className="text-gray-600">
            {searchTerm ? 
              `Showing results for "${searchTerm}"` : 
              'Watch creators share their passion and expertise live'
            }
          </p>
          <div className="mt-4 flex items-center space-x-6 text-sm text-gray-500">
            <span>{filteredStreams.length} streams</span>
            <span>{filteredStreams.filter(s => s.isLive).length} live now</span>
          </div>
        </div>

        {/* Featured Section for Live Streams */}
        {filteredStreams.filter(s => s.isLive).length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
              Live Now
            </h3>
            <StreamGrid
              streams={filteredStreams.filter(s => s.isLive)}
              onStreamClick={handleStreamClick}
            />
          </div>
        )}

        {/* Recent Streams */}
        {filteredStreams.filter(s => !s.isLive).length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Recent Streams
            </h3>
            <StreamGrid
              streams={filteredStreams.filter(s => !s.isLive)}
              onStreamClick={handleStreamClick}
            />
          </div>
        )}

        {/* No results state */}
        {filteredStreams.length === 0 && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No streams found
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm ? 
                  `No streams match "${searchTerm}". Try a different search term.` :
                  `No streams available in the ${selectedCategory} category.`
                }
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                View All Streams
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;