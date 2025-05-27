import React from "react";
import { Metric } from "../types";

type MetricsProps = {
  metrics: Metric[];
};

const Metrics: React.FC<MetricsProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        return (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-[#374151]">
                {metric.title}
              </p>
              {metric?.icon}
            </div>

            <div className="space-y-1">
              <p className="text-2xl font-semibold text-[#1F2937]">{metric.value}</p>
              <p
                className={`text-sm font-medium ${
                  metric.changeType === "positive"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {metric.change}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Metrics;
