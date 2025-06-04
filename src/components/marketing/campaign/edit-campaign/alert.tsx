import React from "react";
import { AlertCardProps, DetailRowProps } from "../../../types";
import {
  Users,
  Calendar,
  Target,
  Wifi,
  Zap,
  LayoutGrid,
  Flag,
} from "lucide-react";
import { AdvetIcon, FlagIcon, GenderIcon, Hotspot, InterestIcon, RangeIcon, ScheduleIcon, TimelineIcon } from "../../../../assets/icon";

export const AlertCard: React.FC<AlertCardProps> = ({
  type,
  icon,
  title,
  description,
}) => {
  const colorClasses = {
    success: "bg-green-50 border-green-200",
    info: "bg-blue-50 border-blue-200",
    warning: "bg-yellow-50 border-yellow-200",
  };

  const iconColorClasses = {
    success: "text-green-600",
    info: "text-blue-600",
    warning: "text-yellow-600",
  };

  return (
    <div className={`p-4 rounded-lg border ${colorClasses[type]}`}>
      <div className="flex items-start gap-3">
        <div className={iconColorClasses[type]}>{icon}</div>
        <div>
          <h4 className="font-medium text-gray-900 mb-1">{title}</h4>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  );
};

const DetailRow: React.FC<DetailRowProps> = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="bg-indigo-100 text-indigo-600  rounded-full">{icon}</div>
    <div>
      <p className="font-semibold text-[14px] text-gray-600">{label}</p>
      <p className="text-sm font-normal text-gray-600">{value}</p>
    </div>
  </div>
);

export const CampaignDetails1: React.FC = () => (
  <div className="bg-white rounded-xl border border-gray-200 p-6">
    <h3 className="text-lg font-semibold text-gray-900 mb-6">
      Campaign details
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <DetailRow
        icon={<GenderIcon />}
        label="Gender"
        value="All"
      />
      <DetailRow
        icon={<RangeIcon />}
        label="Age range"
        value="19-65"
      />
      <DetailRow
        icon={<InterestIcon />}
        label="Interests"
        value="Technology, Travel, Fashion"
      />
      <DetailRow
        icon={<TimelineIcon/>}
        label="Campaign timeline"
        value="3/31/2025 12:00 AM - 4/30/2025 12:00 AM"
      />
      <DetailRow
        icon={<AdvetIcon />}
        label="Advertiser"
        value="ACME"
      />
      <DetailRow
        icon={<FlagIcon />}
        label="Limited by"
        value="No limit"
      />
      <DetailRow
        icon={<ScheduleIcon />}
        label="Campaign schedule"
        value="09:00 - 21:00 | Mon, Tue, Wed, Thu, Fri, Sat, Sun"
      />
      <DetailRow icon={<FlagIcon />} label="Ads" value="2" />
      <DetailRow
        icon={<Hotspot />}
        label="Wifi location"
        value="All"
      />
    </div>
  </div>
); 
