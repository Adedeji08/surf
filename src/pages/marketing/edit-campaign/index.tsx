import React from "react";
import { useParams } from "react-router-dom";
import { EditCampaignData } from "../../../components/types";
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

const EditCampaign = () => {
  const campaignData: EditCampaignData = {
    name: "Hotel Lobby Exclusive Campaign",
    status: "Active",
    daysRemaining: 4,
    impressions: 225000,
    performance: 0.8,
    conversionRate: 5.56,
    avgEngagementTime: 4.5,
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <CampaignHeader campaignName={campaignData.name} />

        {/* Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <MetricCard
            icon={<Calendar className="w-5 h-5 text-blue-600" />}
            label="Status"
            value={campaignData.status}
            subtitle={`${campaignData.daysRemaining} days remaining`}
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

        {/* Alert Cards Row */}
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

        {/* Details and Performance Row */}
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
