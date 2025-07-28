import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface CreateWifiLocationProps {
  onSave?: (data: WifiLocationData) => void;
  onCancel?: () => void;
}

interface WifiLocationData {
  name: string;
  page: string;
  locationAdmin: string;
  city: string;
  address: string;
  contactEmail: string;
  phone: string;
  defaultLanguage: string;
  timeZone: string;
}

// Mock components - replace these with your actual Input and Select components
const Input: React.FC<{
  label: string;
  value: string;
  placeholder: string;
  className?: string;
  error?: string;
  onChange: (value: string) => void;
  autoComplete?: string;
}> = ({
  label,
  value,
  placeholder,
  className,
  error,
  onChange,
  autoComplete,
}) => (
  <div className={className}>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      autoComplete={autoComplete}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);

const Select: React.FC<{
  name: string;
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}> = ({ options, value, onChange, placeholder }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  >
    {placeholder && <option value="">{placeholder}</option>}
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);

const CreateWifiLocation: React.FC<CreateWifiLocationProps> = ({
  onSave,
  onCancel,
}) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<WifiLocationData>({
    name: "",
    page: "",
    locationAdmin: "",
    city: "",
    address: "",
    contactEmail: "",
    phone: "",
    defaultLanguage: "",
    timeZone: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof WifiLocationData, string>>
  >({});

  const handleInputChange =
    (field: keyof WifiLocationData) => (value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      // Clear error when user starts typing
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof WifiLocationData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Location name is required";
    }

    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = "Contact email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.contactEmail)) {
      newErrors.contactEmail = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    // if (validateForm()) {
    //   onSave?.(formData);
    // }
    navigate("/location");
  };

  // Mock data for dropdowns
  const pageOptions = [
    { value: "landing-page-1", label: "Landing Page 1" },
    { value: "landing-page-2", label: "Landing Page 2" },
    { value: "custom-page", label: "Custom Page" },
  ];

  const adminOptions = [
    { value: "admin-1", label: "Akohamen Agenmonmen" },
    { value: "admin-2", label: "John Smith" },
    { value: "admin-3", label: "Sarah Johnson" },
  ];

  const languageOptions = [
    { value: "en", label: "English" },
    { value: "es", label: "Spanish" },
    { value: "fr", label: "French" },
    { value: "de", label: "German" },
  ];

const timeZoneOptions = [
  { value: "UTC-8", label: "Pacific Time (UTC-8)" },
  { value: "UTC-5", label: "Eastern Time (UTC-5)" },
  { value: "UTC+0", label: "Greenwich Mean Time (GMT / UTC+0)" },
  { value: "UTC+1", label: "West Africa Time (WAT / UTC+1)" },
  { value: "UTC+1", label: "Central European Time (CET / UTC+1)" },
];


  return (
    <div className="mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-6  border-gray-200">
        <div className="flex items-center gap-3">
          <Link to={"/location"} className="p-1 rounded">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
          <h1 className="text-xl font-semibold text-gray-900">
            Edit Wi-Fi location
          </h1>
        </div>
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-[#3730A3] text-white rounded-md hover:bg-blue-700"
        >
          Save
        </button>
      </div>

      <div className="p-6 space-y-8">
        {/* Wi-Fi location section */}

        <div className="bg-white border p-6 rounded-[6px] border-[#E2E8F0]">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Wi-Fi location
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Name"
              value={formData.name}
              placeholder="Enter location name"
              className="w-full"
              error={errors.name}
              onChange={handleInputChange("name")}
            />
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Location admin
              </label>
              <Select
                name="locationAdmin"
                options={adminOptions}
                value={formData.locationAdmin}
                onChange={handleInputChange("locationAdmin")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <label>Page</label>
              <Select
                name="page"
                options={pageOptions}
                value={formData.page}
                onChange={handleInputChange("page")}
              />
            </div>
          </div>
        </div>

        {/* Contact section */}
        <div className="bg-white border p-6 rounded-[6px] border-[#E2E8F0]">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="City"
              value={formData.city}
              placeholder="Enter city"
              className="w-full"
              error={errors.city}
              onChange={handleInputChange("city")}
              autoComplete="off"
            />

            <Input
              label="Address"
              value={formData.address}
              placeholder="Enter address"
              className="w-full"
              error={errors.address}
              onChange={handleInputChange("address")}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <Input
              label="Contact email"
              value={formData.contactEmail}
              placeholder="Enter email"
              className="w-full"
              error={errors.contactEmail}
              onChange={handleInputChange("contactEmail")}
              autoComplete="email"
            />
            <Input
              label="Phone"
              value={formData.phone}
              placeholder="Enter phone number"
              className="w-full"
              error={errors.phone}
              onChange={handleInputChange("phone")}
              autoComplete="tel"
            />
          </div>
        </div>

        {/* Settings section */}
        <div className="bg-white border p-6 rounded-[6px] border-[#E2E8F0]">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Default language
              </label>
              <Select
                name="defaultLanguage"
                options={languageOptions}
                value={formData.defaultLanguage}
                onChange={handleInputChange("defaultLanguage")}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Time zone
              </label>
              <Select
                name="timeZone"
                options={timeZoneOptions}
                value={formData.timeZone}
                onChange={handleInputChange("timeZone")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateWifiLocation;
