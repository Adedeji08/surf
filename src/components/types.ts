export interface Metric  {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon?: React.ReactNode;
  iconBg: string;
  iconColor: string; 
};

export interface Profile {
  id: string;
  firstname: string;
  lastname: string;
  fullname: string;
  email: string;
  phone: string;
  company_id: string;
  company_name: string;
  role_id: string;
  role_name: string;
  created_at: string; // ISO date string
  is_admin_verified: boolean;
}

export interface CampaignData {
  gender: 'all' | 'male' | 'female';
  ageFrom: number;
  ageTo: number;
  interests: string[];
  
  // Campaign Details
  campaignName: string;
  advertiser: string;
  startDate: string;
  endDate: string;
  limitType: string;
}

export interface InterestOption {
  id: string;
  label: string;
  selected: boolean;
}

export interface CampaignData {
  _id?: string;
  campaignName: string;
  location?: string;
  ads?: number;
  performance?: string;
  dateRange?: string;
  status?: 'Active' | 'Scheduled' | 'Completed' | 'Paused';
}

