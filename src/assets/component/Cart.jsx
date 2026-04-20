import React from 'react';

function Cart({ cart, handleRemove, handleCheckout, setActiveTab }) {
  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
        <div className="text-6xl mb-4">🛒</div>
        <h3 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h3>
        <p className="text-gray-500 mb-6">Looks like you haven't added any premium tools yet.</p>
        <button onClick={() => setActiveTab('products')} className="btn btn-primary rounded-full">Explore Products</button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
      <h3 className="text-2xl font-bold mb-6">Your Cart</h3>
      <div className="flex flex-col gap-4 mb-8">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="text-3xl">{item.icon}</div>
              <div>
                <h4 className="font-bold">{item.name}</h4>
                <p className="text-gray-500 text-sm">${item.price}</p>
              </div>
            </div>
            <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-700 text-sm font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
              Remove
            </button>
          </div>
        ))}
      </div>
      
      <div className="flex justify-between items-center mb-6 pt-6 border-t border-gray-100">
        <span className="text-gray-500">Total:</span>
        <span className="text-3xl font-bold">${cartTotal}</span>
      </div>
      
      <button onClick={handleCheckout} className="btn btn-primary w-full rounded-full h-14 text-lg">
        Proceed To Checkout
      </button>
    </div>
  );
}

export default Cart;