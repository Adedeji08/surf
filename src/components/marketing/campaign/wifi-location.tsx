import React, { useState } from 'react';

const locations = [
  'Airport',
  'Mall',
  'Library',
  'Cafe',
  'Hotel',
  'Downtown',
];

const WifiLocation = () => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleSelection = (location: string) => {
    setSelected(prev =>
      prev.includes(location)
        ? prev.filter(item => item !== location)
        : [...prev, location]
    );
  };

  return (
    <div className="p-4 border rounded-lg bg-white">
      <h3 className="text-lg font-semibold text-gray-800 mb-1">WiFi Locations</h3>
      <p className="text-sm text-gray-500 mb-4">
        Select the WiFi hotspots where your ads will appear
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {locations.map(location => (
          <button
            key={location}
            onClick={() => toggleSelection(location)}
            className={`w-full border rounded-lg p-4 text-left transition ${
              selected.includes(location)
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-300 hover:border-blue-400'
            }`}
          >
            <h4 className="text-md font-medium text-gray-800">{location}</h4>
            <p className="text-sm text-gray-500">WiFi Hotspot</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WifiLocation;
