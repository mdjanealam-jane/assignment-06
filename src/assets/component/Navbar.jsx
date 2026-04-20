import React from 'react';
import cartLogo from '../products/shopping-cart.png'

function Navbar({ cartCount, setActiveTab }) {
  return (
    <div className="bg-white border-b border-gray-100">
      <div className="navbar max-w-7xl mx-auto px-4 py-3">
        
        <div className="navbar-start w-auto lg:w-1/4">
          <a className="text-2xl font-bold text-violet-600 cursor-pointer">DigiTools</a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-medium text-gray-600 gap-2">
            <li><a className="hover:text-violet-600 cursor-pointer">Products</a></li>
            <li><a className="hover:text-violet-600 cursor-pointer">Features</a></li>
            <li><a className="hover:text-violet-600 cursor-pointer">Pricing</a></li>
            <li><a className="hover:text-violet-600 cursor-pointer">Testimonials</a></li>
            <li><a className="hover:text-violet-600 cursor-pointer">FAQ</a></li>
          </ul>
        </div>

        <div className="navbar-end w-full flex-1 gap-5 lg:gap-6 justify-end items-center">
          
          <div className="indicator cursor-pointer mt-1" onClick={() => setActiveTab('cart')}>
            <span className="indicator-item badge badge-sm bg-violet-600 text-white border-none">{cartCount}</span>
            <img src={cartLogo} alt="" className="h-5 w-5 text-gray-700 hover:text-violet-600 transition-colors" />
          </div>
          
          <a className="font-medium text-gray-700 cursor-pointer hover:text-violet-600 hidden sm:block">Login</a>
          
          <button className="btn btn-primary bg-violet-600 hover:bg-violet-700 border-none rounded-full px-6 text-white min-h-[40px] h-[40px]">
            Get Started
          </button>

        </div>
      </div>
    </div>
  );
}

export default Navbar;