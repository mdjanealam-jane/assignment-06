import React from 'react';

function ProductCard({ product, handleAddToCart, cart }) {
  const isAdded = cart.some(item => item.id === product.id);

  return (
    <div className="card bg-base-100 border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="text-4xl bg-gray-50 p-3 rounded-xl">{product.icon}</div>
        <span className={`badge ${product.tagType === 'new' ? 'badge-success badge-outline bg-green-50' : 'badge-warning badge-outline bg-yellow-50'} py-3 px-3 rounded-full text-xs font-semibold`}>
          {product.tag}
        </span>
      </div>
      
      <h3 className="text-xl font-bold mb-2">{product.name}</h3>
      <p className="text-gray-500 text-sm mb-4 h-16">{product.description}</p>
      
      <div className="text-3xl font-bold mb-6">
        ${product.price} <span className="text-sm font-normal text-gray-400">/{product.period}</span>
      </div>
      
      <ul className="space-y-2 mb-8 grow">
        {product.features.map((feature, index) => (
          <li key={index} className="flex items-center text-sm text-gray-600">
            {/* <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> */}
            {feature}
          </li>
        ))}
      </ul>
      
      <button 
        onClick={() => handleAddToCart(product)} 
        disabled={isAdded}
        className={`btn w-full rounded-full ${isAdded ? 'btn-success text-white' : 'btn-primary'}`}
      >
        {isAdded ? 'Added to Cart' : 'Buy Now'}
      </button>
    </div>
  );
}

export default ProductCard;