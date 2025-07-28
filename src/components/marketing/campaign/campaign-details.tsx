import React from "react";
import Select from "../../select";
import { CampaignData } from "../../types";
import Input from "../../input";
import AdManagement from "./ad-management";

interface CampaignDetailsProps {
  data: Pick<
    CampaignData,
    "campaignName" | "advertiser" | "startDate" | "endDate" | "limitType"
  >;
  onInputChange: (field: keyof CampaignData, value: string) => void;
}

const CampaignDetails: React.FC<CampaignDetailsProps> = ({
  data,
  onInputChange,
}) => {
  const advertiserOptions = [
    { value: "", label: "Select advertiser" },
    { value: "company-a", label: "Edo State Government" },
    { value: "company-b", label: "Basil Mega Mall" },
    { value: "company-c", label: "Blu Pearl Hotel" },
    { value: "company-d", label: "Edo Mall" },
    { value: "company-e", label: "Abuja" },
    { value: "company-f", label: "Brandlife Limited" },
    { value: "company-g", label: "Vovida Electronics" },
    { value: "company-h", label: "Splynx " },
  ];

  const limitTypeOptions = [
    { value: "", label: "Select limit type" },
    { value: "daily", label: "Daily Budget" },
    { value: "total", label: "Total Budget" },
    { value: "impressions", label: "Impression Limit" },
  ];

  return (
    <div className="bg-white rounded-lg border p-6 mb-6">
      <h3 className="text-lg font-semibold mb-2">Campaign details</h3>
      <p className="text-gray-600 text-sm mb-6">
        Basic information about your advertising campaign
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Campaign Name */}
        <div>
          <Input
            label="Campaign Name"
            value={data.campaignName}
            placeholder="Enter campaign name"
            className="w-full"
            onChange={(e: any) => onInputChange("campaignName", e.target.value)}
            autoComplete="off"
          />
        </div>

        {/* Advertiser */}
        <div>
          <label className="block text-sm font-medium text-gray-700 ">
            Advertiser
          </label>
          <Select
            name="advertiser"
            options={advertiserOptions}
            value={data.advertiser}
            onChange={(value) => onInputChange("advertiser", value)}
          />
        </div>
      </div>

      {/* Start Date */}
      <div className="lg:flex gap-5 w-full mt-4">
        <div className="lg:flex gap-3 w-full">
          <Input
            label="Campaign date range"
            value={data.startDate}
            placeholder="Start"
            type="date"
            className="w-full"
            onChange={(e: any) => onInputChange("startDate", e.target.value)}
            autoComplete="off"
          />

          <Input
            label=""
            value={data.endDate}
            placeholder="End"
            type="date"
            className="w-full mt-7"
            onChange={(e: any) => onInputChange("endDate", e.target.value)}
            autoComplete="off"
          />
        </div>

        {/* Limit Type - Full Width */}
        <div className="w-full">
          <label className="block text-sm font-medium text-gray-700 ">
            Limit type
          </label>
          <Select
            name="limitType"
            options={limitTypeOptions}
            value={data.limitType}
            onChange={(value) => onInputChange("limitType", value)}
          />
        </div>
      </div>

      <AdManagement
        onImageAdClick={() => {}}
        onVideoAdClick={() => {}}
        onAppAdClick={() => {}}
        onImportAdClick={() => {}}
      />
    </div>
  );
};

export default CampaignDetails;
