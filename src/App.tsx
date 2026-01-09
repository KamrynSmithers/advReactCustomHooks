import React from 'react';
import PaginationDemo from './components/PaginationDemo';
import DebounceSearchDemo from './components/DebounceSearchDemo';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <PaginationDemo />
      <hr style={{ margin: '40px 0' }} />
      <DebounceSearchDemo />
    </div>
  );
}

export default App;