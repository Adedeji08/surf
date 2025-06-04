import React from 'react'


export const AdsPerformance: React.FC = () => (
  <div className="bg-white rounded-xl border border-gray-200 p-6">
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-lg font-semibold text-gray-900">Ads performance details</h3>
      <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
        <option>Last 7 days</option>
        <option>Last 30 days</option>
        <option>Last 3 months</option>
      </select>
    </div>
    
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-3 h-3 bg-purple-500 rounded"></div>
        <span className="text-sm font-medium">Video</span>
        <span className="text-sm text-gray-600">Summer Sale Promotion</span>
      </div>
    </div>

    <div className="text-right mb-4">
      <h4 className="text-lg font-semibold text-gray-900">Summer Sale Promotion</h4>
    </div>

    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
      <span>Impressions</span>
      <span>Clicks</span>
      <span>CTR</span>
      <span>Conversion Rate</span>
    </div>

    <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-400 rounded"></div>
          <span className="text-sm">Impressions</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-400 rounded"></div>
          <span className="text-sm">Clicks</span>
        </div>
      </div>
    </div>
  </div>
);

