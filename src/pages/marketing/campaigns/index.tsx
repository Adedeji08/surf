import { useState } from "react";
import { CampaignData } from "../../../components/types";
import AudienceTargeting from "../../../components/marketing/campaign/audience-target";
import CampaignDetails from "../../../components/marketing/campaign/campaign-details";
import AdManagement from "../../../components/marketing/campaign/ad-management";

const CreateCampaign: React.FC = () => {
  const [campaignData, setCampaignData] = useState<CampaignData>({
    gender: "all",
    ageFrom: 18,
    ageTo: 65,
    interests: [],
    campaignName: "",
    advertiser: "",
    startDate: "",
    endDate: "",
    limitType: "",
  });

  const [potentialAudience] = useState(952);

  const handleGenderChange = (gender: "all" | "male" | "female") => {
    setCampaignData((prev) => ({ ...prev, gender }));
  };

  const handleAgeChange = (type: "from" | "to", value: number) => {
    setCampaignData((prev) => ({
      ...prev,
      [type === "from" ? "ageFrom" : "ageTo"]: value,
    }));
  };

  const handleInterestToggle = (interest: string) => {
    setCampaignData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleInputChange = (field: keyof CampaignData, value: string) => {
    setCampaignData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLaunch = () => {
    console.log("Launching campaign:", campaignData);
    // Handle campaign launch logic
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className=" px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <svg
                width="42"
                height="42"
                viewBox="0 0 42 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="1" y="1" width="40" height="40" rx="6" fill="white" />
                <rect
                  x="1"
                  y="1"
                  width="40"
                  height="40"
                  rx="6"
                  stroke="#A5B4FC"
                />
                <path
                  d="M16.8248 22.0008L21.7248 26.9008C21.9248 27.1008 22.0206 27.3341 22.0123 27.6008C22.004 27.8674 21.8998 28.1008 21.6998 28.3008C21.4998 28.4841 21.2665 28.5799 20.9998 28.5883C20.7331 28.5966 20.4998 28.5008 20.2998 28.3008L13.6998 21.7008C13.5998 21.6008 13.529 21.4924 13.4873 21.3758C13.4456 21.2591 13.4248 21.1341 13.4248 21.0008C13.4248 20.8674 13.4456 20.7424 13.4873 20.6258C13.529 20.5091 13.5998 20.4008 13.6998 20.3008L20.2998 13.7008C20.4831 13.5174 20.7123 13.4258 20.9873 13.4258C21.2623 13.4258 21.4998 13.5174 21.6998 13.7008C21.8998 13.9008 21.9998 14.1383 21.9998 14.4133C21.9998 14.6883 21.8998 14.9258 21.6998 15.1258L16.8248 20.0008H27.9998C28.2831 20.0008 28.5206 20.0966 28.7123 20.2883C28.904 20.4799 28.9998 20.7174 28.9998 21.0008C28.9998 21.2841 28.904 21.5216 28.7123 21.7133C28.5206 21.9049 28.2831 22.0008 27.9998 22.0008H16.8248Z"
                  fill="#4338CA"
                />
              </svg>
            </button>
            <h1 className="text-xl font-semibold">Edit campaign</h1>
          </div>
          <button
            onClick={handleLaunch}
            className="bg-[#3730A3] text-[#FFFFFF] text-sm px-6 py-2 rounded-[6px] hover:bg-blue-700 transition-colors"
          >
            Launch
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className=" p-6">
        <AudienceTargeting
          data={campaignData}
          potentialAudience={potentialAudience}
          onGenderChange={handleGenderChange}
          onAgeChange={handleAgeChange}
          onInterestToggle={handleInterestToggle}
        />

        <CampaignDetails
          data={campaignData}
          onInputChange={handleInputChange}
        />

        <AdManagement
          onImageAdClick={() => console.log("Image ad clicked")}
          onVideoAdClick={() => console.log("Video ad clicked")}
          onAppAdClick={() => console.log("App ad clicked")}
          onImportAdClick={() => console.log("Import ad clicked")}
        />
      </div>
    </div>
  );
};

export default CreateCampaign;
