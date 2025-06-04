import React from 'react'
import { AlertCardProps, DetailRowProps } from '../../../types';
import {  Users, Calendar, Target, Wifi, Clock, Zap } from 'lucide-react';


export const AlertCard: React.FC<AlertCardProps> = ({ type, icon, title, description }) => {
  const colorClasses = {
    success: 'bg-green-50 border-green-200',
    info: 'bg-blue-50 border-blue-200',
    warning: 'bg-yellow-50 border-yellow-200'
  };

  const iconColorClasses = {
    success: 'text-green-600',
    info: 'text-blue-600',
    warning: 'text-yellow-600'
  };

  return (
    <div className={`p-4 rounded-lg border ${colorClasses[type]}`}>
      <div className="flex items-start gap-3">
        <div className={iconColorClasses[type]}>
          {icon}
        </div>
        <div>
          <h4 className="font-medium text-gray-900 mb-1">{title}</h4>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  );
};

export const DetailRow: React.FC<DetailRowProps> = ({ icon, label, value }) => (
  <div className="flex items-center justify-between py-3">
    <div className="flex items-center gap-3">
      <div className="text-blue-600">
        {icon}
      </div>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
    <span className="text-sm text-gray-600">{value}</span>
  </div>
);

export const CampaignDetails1: React.FC = () => (
  <div className="bg-white rounded-xl border border-gray-200 p-6">
    <h3 className="text-lg font-semibold text-gray-900 mb-6">Campaign details</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-1">
        <DetailRow icon={<Users className="w-4 h-4" />} label="Gender" value="All" />
        <DetailRow icon={<Calendar className="w-4 h-4" />} label="Campaign timeline" value="3/31/2025 12:00 AM - 4/30/2025 12:00 AM" />
        <DetailRow icon={<Clock className="w-4 h-4" />} label="Campaign schedule" value="09:00 - 21:00 Mon, Tue, Wed, Thu, Fri, Sat ..." />
      </div>
      <div className="space-y-1">
        <DetailRow icon={<Target className="w-4 h-4" />} label="Age range" value="18-65" />
        <DetailRow icon={<Users className="w-4 h-4" />} label="Advertiser" value="ACME" />
        <DetailRow icon={<Zap className="w-4 h-4" />} label="Ads" value="—" />
      </div>
      <div className="space-y-1">
        <DetailRow icon={<Users className="w-4 h-4" />} label="Interests" value="Technology, Travel, Fashion" />
        <DetailRow icon={<Users className="w-4 h-4" />} label="Limited by" value="No limit" />
        <DetailRow icon={<Wifi className="w-4 h-4" />} label="Wifi location" value="All" />
      </div>
    </div>
  </div>
);

