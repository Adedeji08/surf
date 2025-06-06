import React, { useState, useEffect } from "react";
import Select from "../../select";
import ImageAdModal from "../modal/image-ads";
import VideoAdModal from "../modal/video-ads";
import AppAdModal from "../modal/ad-modal";
import ImportAdModal from "../modal/import-ad";
import AISchedulingComponent from "./schedule";

interface AdManagementProps {
  onImageAdClick?: () => void;
  onVideoAdClick?: () => void;
  onAppAdClick?: () => void;
  onImportAdClick?: () => void;
}

interface SavedAdData {
  name: string;
  description: string;
  selectedImage: number;
  selectedImageData: {
    id: number;
    src: string;
    alt: string;
    isUploaded: boolean;
    file?: any;
  };
  destinationUrl: string;
  skipDelay: string;
  type: string;
  enabled?: boolean;
}

interface StoredImage {
  id: number;
  src: string;
  alt: string;
  isUploaded: boolean;
}

const AdManagement: React.FC<AdManagementProps> = ({
  onImageAdClick,
  onVideoAdClick,
  onAppAdClick,
  onImportAdClick,
}) => {
  const [uploadedImages, setUploadedImages] = useState<StoredImage[]>([]);
  const [savedAds, setSavedAds] = useState<SavedAdData[]>([]);

  const AdsInterval = [
    { value: "", label: "Select limit type" },
    { value: "2mins", label: "2 minutes" },
    { value: "1hr", label: "1 hour" },
    { value: "4hr", label: "4 hours" },
  ];

  const [enabled, setEnabled] = useState(false);
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [videoModalVisible, setVideoModalVisible] = useState(false);
  const [appModalVisible, setAppModalVisible] = useState(false);
  const [importModalVisible, setImportModalVisible] = useState(false);

  // Load images and ads from in-memory storage
  useEffect(() => {
    // Note: Using in-memory storage instead of localStorage for Claude.ai compatibility
    // In a real application, you would use localStorage here
  }, []);

  const handleImageAdClick = () => {
    setImageModalVisible(true);
    onImageAdClick?.();
  };

  const handleVideoAdClick = () => {
    setVideoModalVisible(true);
    onVideoAdClick?.();
  };

  const handleAppAdClick = () => {
    setAppModalVisible(true);
    onAppAdClick?.();
  };

  const handleImportAdClick = () => {
    setImportModalVisible(true);
    onImportAdClick?.();
  };

  const handleImageAdSave = (data: SavedAdData) => {
    const updatedAds = [
      ...savedAds,
      { ...data, id: Date.now(), enabled: true },
    ];
    setSavedAds(updatedAds);
    setImageModalVisible(false);
  };

  const deleteImage = (imageId: number) => {
    const updatedImages = uploadedImages.filter((img) => img.id !== imageId);
    setUploadedImages(updatedImages);
  };

  const deleteAd = (adIndex: number) => {
    const updatedAds = savedAds.filter((_, index) => index !== adIndex);
    setSavedAds(updatedAds);
  };

  const toggleAdEnabled = (adIndex: number) => {
    const updatedAds = savedAds.map((ad, index) =>
      index === adIndex ? { ...ad, enabled: !ad.enabled } : ad
    );
    setSavedAds(updatedAds);
  };

  const handlePreview = (ad: SavedAdData) => {
    console.log("Preview ad:", ad);
    // Implement preview functionality
  };

  return (
    <div>
      <h3 className="text-sm text-[#4B5563] font-medium mt-4">
        Create and manage the ads for your campaign
      </h3>

      <div className="flex flex-wrap gap-3 mt-4">
        <button
          onClick={handleImageAdClick}
          className="flex items-center gap-2 px-4 h-[40px] border border-[#6366F1] text-[#4338CA] text-sm font-semibold rounded-md hover:bg-blue-50 transition-colors"
        >
          <span className="text-lg">+</span>
          Image Ad
        </button>

        <button
          onClick={handleVideoAdClick}
          className="flex items-center gap-2 px-4 h-[40px] border border-[#6366F1] text-[#4338CA] text-sm font-semibold rounded-md hover:bg-blue-50 transition-colors"
        >
          <span className="text-lg">+</span>
          Video Ad
        </button>

        <button
          onClick={handleAppAdClick}
          className="flex items-center gap-2 px-4 h-[40px] border border-[#6366F1] text-[#4338CA] text-sm font-semibold rounded-md hover:bg-blue-50 transition-colors"
        >
          <span className="text-lg">+</span>
          App
        </button>

        <button
          onClick={handleImportAdClick}
          className="flex items-center gap-2 px-4 h-[40px] border border-[#6366F1] text-[#4338CA] text-sm font-semibold rounded-md hover:bg-gray-50 transition-colors"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.99984 8.38268C5.91095 8.38268 5.82762 8.36879 5.74984 8.34102C5.67206 8.31324 5.59984 8.26602 5.53317 8.19935L3.13317 5.79935C2.99984 5.66602 2.93595 5.51046 2.9415 5.33268C2.94706 5.1549 3.01095 4.99935 3.13317 4.86602C3.2665 4.73268 3.42484 4.66324 3.60817 4.65768C3.7915 4.65213 3.94984 4.71602 4.08317 4.84935L5.33317 6.09935V1.33268C5.33317 1.14379 5.39706 0.98546 5.52484 0.857682C5.65262 0.729905 5.81095 0.666016 5.99984 0.666016C6.18873 0.666016 6.34706 0.729905 6.47484 0.857682C6.60262 0.98546 6.6665 1.14379 6.6665 1.33268V6.09935L7.9165 4.84935C8.04984 4.71602 8.20817 4.65213 8.3915 4.65768C8.57484 4.66324 8.73317 4.73268 8.8665 4.86602C8.98873 4.99935 9.05262 5.1549 9.05817 5.33268C9.06373 5.51046 8.99984 5.66602 8.8665 5.79935L6.4665 8.19935C6.39984 8.26602 6.32762 8.31324 6.24984 8.34102C6.17206 8.36879 6.08873 8.38268 5.99984 8.38268ZM1.99984 11.3327C1.63317 11.3327 1.31928 11.2021 1.05817 10.941C0.797059 10.6799 0.666504 10.366 0.666504 9.99935V8.66602C0.666504 8.47713 0.730393 8.31879 0.858171 8.19102C0.985948 8.06324 1.14428 7.99935 1.33317 7.99935C1.52206 7.99935 1.68039 8.06324 1.80817 8.19102C1.93595 8.31879 1.99984 8.47713 1.99984 8.66602V9.99935H9.99984V8.66602C9.99984 8.47713 10.0637 8.31879 10.1915 8.19102C10.3193 8.06324 10.4776 7.99935 10.6665 7.99935C10.8554 7.99935 11.0137 8.06324 11.1415 8.19102C11.2693 8.31879 11.3332 8.47713 11.3332 8.66602V9.99935C11.3332 10.366 11.2026 10.6799 10.9415 10.941C10.6804 11.2021 10.3665 11.3327 9.99984 11.3327H1.99984Z"
              fill="#4338CA"
            />
          </svg>
          Import ad
        </button>
      </div>

      {/* Display Saved Ads in Card Format */}
      {savedAds.length > 0 && (
        <div className="mt-6 gap-7 grid md:grid-cols-3 grid-cols-1">
          {savedAds.map((ad, index) => (
            <div
              key={index}
              className="border border-gray-200  rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className=" items-start gap-4">
                {/* Ad Image */}
                <div className="flex-shrink-0 relative">
                  <div className="w-full h-44 rounded-lg overflow-hidden bg-gray-100 border">
                    <img
                      src={ad.selectedImageData.src}
                      alt={ad.selectedImageData.alt}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src =
                          'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="64" viewBox="0 0 80 64"><rect width="80" height="64" fill="%23f3f4f6"/><text x="40" y="32" text-anchor="middle" dy=".3em" fill="%236b7280" font-size="10">Image</text></svg>';
                      }}
                    />
                    <div className="absolute  top-3 right-2">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          ad.type === "Video"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {ad.type === "Video" ? "📹 Video" : "🖼️ Image"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Ad Content */}
                <div className="flex-1 min-w-0 mt-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-base font-semibold text-gray-900 truncate">
                        {ad.name || "Salah Sales"}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1 truncate">
                        {ad.destinationUrl || "http://flag.ng.com"}
                      </p>
                    </div>

                    {/* Toggle Switch */}
                    <div className="flex-shrink-0 ml-4">
                      <button
                        onClick={() => toggleAdEnabled(index)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          ad.enabled ? "bg-blue-600" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            ad.enabled ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center gap-3 mt-3">
                    <button
                      onClick={() => handlePreview(ad)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
                          fill="currentColor"
                        />
                      </svg>
                      Preview
                    </button>

                    <button onClick={() => deleteAd(index)}>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"
                          fill="currentColor"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Display Uploaded Images */}
      {uploadedImages.length > 0 && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold text-gray-700 mb-3">
            Uploaded Images
          </h4>
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {uploadedImages.map((image) => (
              <div key={image.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200 hover:border-blue-400 transition-colors">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src =
                        'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23f3f4f6"/><text x="50" y="50" text-anchor="middle" dy=".3em" fill="%236b7280">Error</text></svg>';
                    }}
                  />
                </div>
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => deleteImage(image.id)}
                    className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                    title="Delete image"
                  >
                    ×
                  </button>
                </div>
                <p
                  className="text-xs text-gray-500 mt-1 truncate"
                  title={image.alt}
                >
                  {image.alt}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {/* {uploadedImages.length === 0 && savedAds.length === 0 && (
        <div className="mt-6 text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
          <div className="text-gray-400 text-4xl mb-2">📷</div>
          <p className="text-gray-500">No images or ads yet</p>
          <p className="text-gray-400 text-sm">
            Create your first image ad to get started
          </p>
        </div>
      )} */}

      <Select
        name="adtype"
        label="Ads Interval (min)"
        className="w-[20%] mt-3"
        options={AdsInterval}
        onChange={() => {}}
      />

      <div className="space-y-1 mt-2">
        <label className="block text-sm font-medium text-gray-700">
          Schedule
        </label>

        <button
          onClick={() => setEnabled(!enabled)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            enabled ? "bg-blue-600" : "bg-gray-300"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              enabled ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>

        <div className="text-sm text-gray-500">
          {enabled ? (
            <div>
              <p>Campaign will run all day within the date range</p>
              <AISchedulingComponent />
            </div>
          ) : (
            <div>
              <p>Campaign will run on specific days and times</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <ImageAdModal
        visible={imageModalVisible}
        onClose={() => setImageModalVisible(false)}
        onSave={handleImageAdSave}
      />

      <VideoAdModal
        visible={videoModalVisible}
        onClose={() => setVideoModalVisible(false)}
        onSave={(data) => {
          const updatedAds = [
            ...savedAds,
            { ...data, id: Date.now(), enabled: true },
          ];
          setSavedAds(updatedAds);
          setVideoModalVisible(false);
        }}
      />

      <AppAdModal
        visible={appModalVisible}
        onClose={() => setAppModalVisible(false)}
        onSave={(data) => {
          console.log("App ad saved:", data);
          setAppModalVisible(false);
        }}
      />

      <ImportAdModal
        visible={importModalVisible}
        onClose={() => setImportModalVisible(false)}
        onSave={(data) => {
          setImportModalVisible(false);
        }}
      />
    </div>
  );
};

export default AdManagement;
