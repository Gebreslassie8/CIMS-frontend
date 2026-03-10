import React, { useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';

const Search = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');

  const handleSearch = () => {
    // Add search logic here (API call, filtering, etc.)
    console.log("Searching for:", { fullName, email });
  };

  const handleClear = () => {
    setFullName('');
    setEmail('');
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-gray-700">Search Client or Case Info</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter full name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter email address"
          />
        </div>

        <div className="flex gap-4 justify-end">
          <button
            onClick={handleClear}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            <FaTimes /> Clear
          </button>
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            <FaSearch /> Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Search;
