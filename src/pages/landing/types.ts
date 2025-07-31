export interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: string;
}

export interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBg: string;
}

export interface MetricProps {
  value: string;
  label: string;
  color: string;
}