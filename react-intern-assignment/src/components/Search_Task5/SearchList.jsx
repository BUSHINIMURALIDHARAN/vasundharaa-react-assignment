import React, { useState } from 'react';

const SearchList = () => {
  // Sample Data 
  const items = [
    "React Hooks Guide",
    "Tailwind CSS Layouts",
    "JavaScript ES6 Features",
    "Next.js Framework",
    "Node.js Backend Basics",
    "State Management in React",
    "Cascading Style Sheets",
    "Document Object Model",
    "Vite Build Tool",
    "Web Performance Optimization"
  ];

  const [query, setQuery] = useState("");

  const getHighlightedText = (text, highlight) => {
    if (!highlight.trim()) return text;

    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    
    return (
      <span>
        {parts.map((part, i) => (
          part.toLowerCase() === highlight.toLowerCase() 
            ? <b key={i} className="bg-yellow-200 text-blue-800 rounded-sm px-0.5">{part}</b> 
            : part
        ))}
      </span>
    );
  };

 
  const filteredItems = items.filter(item => 
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md border border-gray-100 mt-10 mb-20">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">Live Search Highlighting</h2>

      {/* Search Input */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search topics (e.g. 'react')..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full p-3 pl-4 border-2 border-gray-100 rounded-xl outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition"
        />
        <div className="absolute right-4 top-3 text-gray-400">
         
        </div>
      </div>

      {/* Result Count */}
      <p className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest">
        Showing {filteredItems.length} results
      </p>

      {/* Result List */}
      <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg text-gray-700 hover:bg-blue-50 transition border border-transparent hover:border-blue-100">
              {getHighlightedText(item, query)}
            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-400 italic">No matches found for "{query}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchList;