import React from 'react'
import { MetricProps } from '../../pages/landing/types';

const Metric: React.FC<MetricProps> = ({ value, label, color }) => (
  <div className="text-center">
    <div className={`text-6xl font-bold mb-2 ${color}`}>{value}</div>
    <div className="text-gray-600 font-medium">{label}</div>
  </div>
);

const Statistics = () => {
  return (
    <>
          <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of businesses already growing with SurfAds
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <Metric value="17K+" label="Active Venues" color="text-[#3730A3]" />
            <Metric
              value="520K+"
              label="Daily Connections"
              color="text-[#3730A3]"
            />
            <Metric
              value="94%"
              label="Customer Satisfaction"
              color="text-[#3730A3]"
            />
            <Metric
              value="25"
              label="Countries Served"
              color="text-[#3730A3]"
            />
          </div>
        </div>
      </section>
    </>
  )
}

export default Statistics