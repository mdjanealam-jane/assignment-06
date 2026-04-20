import React from 'react';

function Stats() {
  return (
    <div className="bg-violet-600 text-white py-12 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center text-center gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-violet-400">
        <div className="flex-1 py-4">
          <div className="text-5xl font-bold mb-2">50K+</div>
          <div className="text-violet-200">Active Users</div>
        </div>
        <div className="flex-1 py-4">
          <div className="text-5xl font-bold mb-2">200+</div>
          <div className="text-violet-200">Premium Tools</div>
        </div>
        <div className="flex-1 py-4">
          <div className="text-5xl font-bold mb-2">4.9</div>
          <div className="text-violet-200">Rating</div>
        </div>
      </div>
    </div>
  );
}

export default Stats;