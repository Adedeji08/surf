import React, { useState } from "react";
import Select from "../../select";
import ImageAdModal from "../modal/image-ads";
import VideoAdModal from "../modal/video-ads";
import AppAdModal from "../modal/ad-modal";
import ImportAdModal from "../modal/import-ad";

interface AdManagementProps {
  onImageAdClick?: () => void;
  onVideoAdClick?: () => void;
  onAppAdClick?: () => void;
  onImportAdClick?: () => void;
}

const AdManagement: React.FC<AdManagementProps> = ({
  onImageAdClick,
  onVideoAdClick,
  onAppAdClick,
  onImportAdClick,
}) => {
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

        <p className="text-sm text-gray-500">
          Campaign will run{" "}
          {enabled
            ? "on a custom schedule"
            : "all day, every day within the date range"}
        </p>
      </div>

      {/* Modals */}
      <ImageAdModal
        visible={imageModalVisible}
        onClose={() => setImageModalVisible(false)}
        onSave={(data) => {
          console.log("Image ad saved:", data);
          setImageModalVisible(false);
        }}
      />

      <VideoAdModal
        visible={videoModalVisible}
        onClose={() => setVideoModalVisible(false)}
        onSave={(data) => {
          console.log("Video ad saved:", data);
          setVideoModalVisible(false);
        }}
      />

      <AppAdModal
        visible={appModalVisible}
        onClose={() => setAppModalVisible(false)}
        onSave={(data) => {
          console.log('App ad saved:', data);
          setAppModalVisible(false);
        }}
      />

      <ImportAdModal
        visible={importModalVisible}
        onClose={() => setImportModalVisible(false)}
        onSave={(data) => {
          console.log('Import ad saved:', data);
          setImportModalVisible(false);
        }}
      />
    </div>
  );
};

export default AdManagement;
