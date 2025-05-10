import { useState } from 'react';
import { useMapStore } from '@/store/mapStore';
import type { POICategory } from '@/types';

export const POIList = () => {
  const { pois, setSelectedPOI } = useMapStore();
  const [selectedCategory, setSelectedCategory] = useState<POICategory | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPOIs = pois.filter(poi => {
    const matchesCategory = selectedCategory === 'all' || poi.category === selectedCategory;
    const matchesSearch = poi.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      poi.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg max-h-[calc(100vh-2rem)] overflow-auto">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search POIs..."
          className="w-full p-2 border rounded"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as POICategory | 'all')}
          className="w-full p-2 border rounded"
        >
          <option value="all">All Categories</option>
          <option value="restaurant">Restaurants</option>
          <option value="hotel">Hotels</option>
          <option value="attraction">Attractions</option>
          <option value="shopping">Shopping</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="space-y-2">
        {filteredPOIs.map(poi => (
          <div
            key={poi.id}
            className="p-2 border rounded cursor-pointer hover:bg-gray-100"
            onClick={() => setSelectedPOI(poi)}
          >
            <h3 className="font-bold">{poi.name}</h3>
            <p className="text-sm text-gray-600">{poi.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
};