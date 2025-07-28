import React from "react";
import { useParams } from "react-router-dom";
import { CampaignHeader } from "../../../components/marketing/campaign/edit-campaign/header";
import { MetricCard } from "../../../components/marketing/campaign/edit-campaign/metric";
import {
  AlertCard,
  CampaignDetails1,
} from "../../../components/marketing/campaign/edit-campaign/alert";
import { AdsPerformance } from "../../../components/marketing/campaign/edit-campaign/ads-performance";
import {
  Users,
  Calendar,
  Target,
  Clock,
  MapPin,
  Zap,
  CheckCircle,
} from "lucide-react";
import Sales from "../../../components/marketing/campaign/edit-campaign/sales-chart";
import { CampaignData } from "../marketing";

const DUMMY_CAMPAIGNS: CampaignData[] = [
  {
    _id: "1",
    campaignName: "Hotel Lobby Exclusive Campaign",
    location: "Rooms",
    ads: 3,
    performance: "3320 clicks 65.3% CTR",
    dateRange: "3 Mar 2025 - 1 Mar 2025",
    status: "Active",
  },
  {
    _id: "2",
    campaignName: "Hotel Lobby Retail Campaign",
    location: "Retail Shops",
    ads: 1,
    performance: "No data",
    dateRange: "3 Feb 2025 - 14 Feb 2025",
    status: "Scheduled",
  },
  {
    _id: "3",
    campaignName: "Hotel Lobby Sport Promo",
    location: "Lobby",
    ads: 2,
    performance: "3320 clicks 56.3% CTR",
    dateRange: "4 Feb 2025 - 10 Feb 2025",
    status: "Active",
  },
  {
    _id: "4",
    campaignName: "Hotel Pool Promo Campaign",
    location: "Pool",
    ads: 3,
    performance: "412 clicks 7.59% CTR",
    dateRange: "21 Jan 2025 - 31 Jan 2025",
    status: "Completed",
  },
  {
    _id: "5",
    campaignName: "Hotel Pool Promo Campaign",
    location: "Pool",
    ads: 3,
    performance: "412 clicks 7.59% CTR",
    dateRange: "21 Jan 2025 - 31 Jan 2025",
    status: "Completed",
  },
];

const EditCampaign = () => {
  const { id } = useParams<{ id: string }>();
  const campaign = DUMMY_CAMPAIGNS.find((c) => c._id === id);

  if (!campaign) {
    return <div className="p-6 text-red-500">Campaign not found.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <CampaignHeader campaignName={campaign.campaignName} />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <MetricCard
            icon={<Calendar className="w-5 h-5 text-blue-600" />}
            label="Status"
            value={campaign.status!}
            subtitle="4 days remaining"
            color="bg-blue-100"
          />

          <MetricCard
            icon={<Target className="w-5 h-5 text-green-600" />}
            label="Impressions"
            value="225,000"
            subtitle="1.8M+ clicks"
            color="bg-green-100"
          />
          <MetricCard
            icon={<Zap className="w-5 h-5 text-purple-600" />}
            label="Performance"
            value="0.8%"
            subtitle="103 conversions (0.26%)"
            color="bg-purple-100"
          />
          <MetricCard
            icon={<Users className="w-5 h-5 text-yellow-600" />}
            label="Conversion rate"
            value="5.56%"
            subtitle="Avg. Engagement Time 4.5s"
            color="bg-yellow-100"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <AlertCard
            type="success"
            icon={<CheckCircle className="w-5 h-5" />}
            title="High performing ad"
            description="'Summer Sale Banner' is performing 15% above average CTR"
          />
          <AlertCard
            type="info"
            icon={<Clock className="w-5 h-5" />}
            title="Optimise schedule"
            description="Consider extending hours to 22:00 based on engagement patterns"
          />
          <AlertCard
            type="warning"
            icon={<MapPin className="w-5 h-5" />}
            title="Wi-fi location-specific personalisation"
            description="Tailor creatives dynamically for different locations to improve contextual relevance"
          />
        </div>

        <div className="grid  gap-8">
          <CampaignDetails1 />
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-7">
          <AdsPerformance />
          <Sales />
        </div>
      </div>
    </div>
  );
};

export default EditCampaign;
