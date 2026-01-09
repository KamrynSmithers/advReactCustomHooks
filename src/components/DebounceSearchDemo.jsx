import React, { useState, useEffect } from 'react';
import useDebounce from '../hooks/useDebounce';

function DebounceSearchDemo() {
  const [searchTerm, setSearchTerm] = useState('');
  const [delay, setDelay] = useState(500);
  const debouncedSearchTerm = useDebounce(searchTerm, delay);
  
  const allItems = Array.from({ length: 50 }, (_, i) => `Result ${i + 1}`);
  const [searchResults, setSearchResults] = useState([]);
  
  useEffect(() => {
    if (debouncedSearchTerm) {
      console.log(`Searching for: ${debouncedSearchTerm}`);
      const filtered = allItems.filter(item =>
        item.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [debouncedSearchTerm]);
  
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Debounce Search Demo</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <label>Debounce Delay (ms): </label>
        <input
          type="number"
          value={delay}
          onChange={(e) => setDelay(Number(e.target.value))}
          min="0"
          style={{ width: '80px', padding: '5px' }}
        />
      </div>
      
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Type to search..."
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '16px',
          border: '1px solid #ddd',
          borderRadius: '4px',
          marginBottom: '20px'
        }}
      />
      
      <div style={{ marginBottom: '15px' }}>
        <strong>Current Input:</strong> {searchTerm || '(empty)'}
      </div>
      
      <div style={{ marginBottom: '15px' }}>
        <strong>Debounced Value (after {delay}ms):</strong> {debouncedSearchTerm || '(empty)'}
      </div>
      
      <div style={{
        border: '1px solid #ddd',
        padding: '15px',
        backgroundColor: '#f9f9f9',
        minHeight: '100px'
      }}>
        <strong>Simulated Search Results:</strong>
        {searchResults.length > 0 ? (
          <ul style={{ marginTop: '10px' }}>
            {searchResults.map((result, index) => (
              <li key={index}>{result}</li>
            ))}
          </ul>
        ) : (
          <p style={{ marginTop: '10px', color: '#666' }}>
            {debouncedSearchTerm ? 'No results found.' : 'Type to see results.'}
          </p>
        )}
      </div>
    </div>
  );
}

export default DebounceSearchDemo;