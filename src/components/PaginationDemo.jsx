import React, { useState } from 'react';
import usePagination from '../hooks/usePagination';

function PaginationDemo() {
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  const items = Array.from({ length: 123 }, (_, i) => `Item ${i + 1}`);
  
  const {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    setPage,
    nextPage,
    prevPage,
    canNextPage,
    canPrevPage
  } = usePagination(items.length, itemsPerPage);
  
  const currentItems = items.slice(startIndex, endIndex);
  
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Pagination Demo</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <label>Items per page: </label>
        <input
          type="number"
          value={itemsPerPage}
          onChange={(e) => setItemsPerPage(Number(e.target.value))}
          min="1"
          style={{ width: '60px', padding: '5px' }}
        />
      </div>
      
      <p>Total Items: {items.length}</p>
      
      <div style={{ 
        border: '1px solid #ddd', 
        padding: '15px', 
        marginBottom: '20px',
        backgroundColor: '#f9f9f9'
      }}>
        {currentItems.map((item, index) => (
          <div key={index} style={{ padding: '5px 0', borderBottom: '1px solid #eee' }}>
            {item}
          </div>
        ))}
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
        <button
          onClick={prevPage}
          disabled={!canPrevPage}
          style={{
            padding: '8px 16px',
            cursor: canPrevPage ? 'pointer' : 'not-allowed',
            backgroundColor: canPrevPage ? '#007bff' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Previous
        </button>
        
        <span>
          Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </span>
        
        <button
          onClick={nextPage}
          disabled={!canNextPage}
          style={{
            padding: '8px 16px',
            cursor: canNextPage ? 'pointer' : 'not-allowed',
            backgroundColor: canNextPage ? '#007bff' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Next
        </button>
      </div>
      
      <p>
        Showing items {startIndex + 1} - {endIndex} (Total on this page: {itemsOnCurrentPage})
      </p>
      
      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginTop: '15px' }}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
          <button
            key={pageNum}
            onClick={() => setPage(pageNum)}
            style={{
              padding: '5px 10px',
              cursor: 'pointer',
              backgroundColor: currentPage === pageNum ? '#007bff' : '#f0f0f0',
              color: currentPage === pageNum ? 'white' : 'black',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          >
            {pageNum}
          </button>
        ))}
      </div>
    </div>
  );
}

export default PaginationDemo;