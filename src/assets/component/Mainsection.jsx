import React from 'react';
import ProductCard from './ProductCard';

function MainSection({ activeTab, setActiveTab, productsData, handleAddToCart }) {
  return (
    <div className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
      
      {/* Header & Toggle Buttons */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 text-slate-800">Premium Digital Tools</h2>
        <p className="text-gray-500 mb-10 text-lg">Choose from our curated collection of premium digital products designed<br className="hidden md:block" /> to boost your productivity and creativity.</p>
        
        {/* Toggle Button Group */}
        <div className="inline-flex bg-white border border-gray-200 p-1 rounded-full shadow-sm">
          <button 
            onClick={() => setActiveTab('products')} 
            className={`px-8 py-3 rounded-full font-medium transition-all text-sm ${activeTab === 'products' ? 'bg-violet-600 text-white shadow-md' : 'text-gray-600 hover:text-violet-600'}`}
          >
            Products
          </button>
          <button 
            onClick={() => setActiveTab('cart')} 
            className={`px-8 py-3 rounded-full font-medium transition-all text-sm ${activeTab === 'cart' ? 'bg-violet-600 text-white shadow-md' : 'text-gray-600 hover:text-violet-600'}`}
          >
            Cart (0)
          </button>
        </div>
      </div>

      {/* Conditional Rendering (আপাতত শুধু Products দেখাচ্ছি) */}
      {activeTab === 'products' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productsData.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              handleAddToCart={handleAddToCart} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
          <h3 className="text-2xl font-bold text-gray-700 mb-2">Cart Section is coming next!</h3>
        </div>
      )}

    </div>
  );
}

export default MainSection;