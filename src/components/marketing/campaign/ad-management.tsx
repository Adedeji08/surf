import React from 'react';

interface AdManagementProps {
  onImageAdClick: () => void;
  onVideoAdClick: () => void;
  onAppAdClick: () => void;
  onImportAdClick: () => void;
}

const AdManagement: React.FC<AdManagementProps> = ({
  onImageAdClick,
  onVideoAdClick,
  onAppAdClick,
  onImportAdClick
}) => {
  return (
    <div className="bg-white rounded-lg border p-6">
      <h3 className="text-lg font-semibold mb-2">Create and manage the ads for your campaign</h3>
      
      <div className="flex flex-wrap gap-3 mt-4">
        <button
          onClick={onImageAdClick}
          className="flex items-center gap-2 px-4 h-[40px] border border-[#6366F1] text-[#4338CA] text-sm font-semibold rounded-md hover:bg-blue-50 transition-colors"
        >
          <span className="text-lg">+</span>
          Image Ad
        </button>
        
        <button
          onClick={onVideoAdClick}
          className="flex items-center gap-2 px-4 h-[40px] border border-[#6366F1] text-[#4338CA] text-sm font-semibold rounded-md hover:bg-blue-50 transition-colors"
        >
          <span className="text-lg">+</span>
          Video Ad
        </button>
        
        <button
          onClick={onAppAdClick}
          className="flex items-center gap-2 px-4 h-[40px] border border-[#6366F1] text-[#4338CA] text-sm font-semibold rounded-md hover:bg-blue-50 transition-colors"
        >
          <span className="text-lg">+</span>
          App
        </button>
        
        <button
          onClick={onImportAdClick}
          className="flex items-center gap-2 px-4 h-[40px] border border-[#6366F1] text-[#4338CA] text-sm font-semibold rounded-md hover:bg-gray-50 transition-colors"
        >
          <span className="text-lg">+</span>
          Import ad
        </button>
      </div>
    </div>
  );
};

export default AdManagement