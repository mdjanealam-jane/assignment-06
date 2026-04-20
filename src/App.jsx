import React, { useState } from 'react';
import Navbar from './assets/component/Navbar';

function App() {
  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="min-h-screen bg-white font-sans text-base-content pb-20">
      
      <Navbar cartCount={0} setActiveTab={setActiveTab} />
      
    </div>
  );
}

export default App;