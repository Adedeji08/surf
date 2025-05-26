export interface Metric  {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon?: React.ReactNode;
  iconBg: string;
  iconColor: string; 
};
