//@ts-nocheck
import React from 'react';
import { ThriftItem } from '../types';

interface InventoryListProps {
  items: ThriftItem[];
}

export const InventoryList: React.FC<InventoryListProps> = ({ items }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl border">
        <div className="relative rounded-xl flex-1 max-w-md focus-within:ring-2 focus-within:ring-pop-pink focus-within:border-pop-pink transition-all">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input 
            type="text" 
            placeholder="Search inventory..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 bordernone outline-none rounded-xl "
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-sm font-medium text-gray-600 border rounded-lg hover:bg-pop-pink hover:text-white">Filter</button>
          <button className="px-4 py-2 text-sm font-medium text-gray-600 border rounded-lg hover:bg-pop-pink hover:text-white">Sort</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm group hover:shadow-md transition-all duration-300">
            <div className="relative h-56">
              <img src={item.img_url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {/* <div className="absolute top-4 left-4">
                <span className={`text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-white/90 backdrop-blur shadow-sm ${
                  item.status === 'active' ? 'text-pop-pink' : 'text-gray-600'
                }`}>
                  {item.status}
                </span>
              </div> */}
              <div className="absolute bottom-4 right-4">
                <p className="bg-pop-pink text-white px-3 py-1 rounded-lg font-bold shadow-lg">
                  ${item.price}
                </p>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-2">
                <h4 className="font-bold text-gray-900 truncate">{item.title}</h4>
              </div>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4 h-10">
                {item.description || 'No description provided.'}
              </p>
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-xs text-gray-400">Listed {item.createdAt}</span>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-emerald-50 text-emerald-600 rounded-lg transition-colors" title="Edit Item">
                    ✏️
                  </button>
                  <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors" title="Delete Item">
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <p className="text-4xl mb-4">🏜️</p>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No items found</h3>
          <p className="text-gray-500">Time to clear out some closet space and list your first item!</p>
        </div>
      )}
    </div>
  );
};
