import { BarChart3, CheckCircle, Target, Wifi } from "lucide-react";
import React from "react";
import { StatCardProps } from "../../pages/landing/types";

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, color }) => (
  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
    <div className="flex items-center justify-between mb-4">
      <span className="text-gray-600 text-sm font-medium">{title}</span>
      <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
    </div>
    <div className="text-3xl font-bold text-gray-900">{value}</div>
  </div>
);

const HeroSection = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                Next-Gen WiFi Advertising
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Transform Your WiFi Into a{" "}
                <span className="text-[#3730A3]">Revenue Engine</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Reach customers at the perfect moment with targeted advertising
                through their WiFi connection. Increase engagement, drive sales,
                and build lasting relationships.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-[#3730A3] text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                  Start Free Trial
                  <span className="ml-2">→</span>
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  14-day free trial
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  No credit card required
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Cancel anytime
                </div>
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="bg-white rounded-3xl p-8 shadow-2xl">
                <div className="grid gap-6">
                  <StatCard
                    icon={<Wifi className="h-6 w-6 text-blue-600" />}
                    title="Connected Users"
                    value="81,921"
                    color="bg-blue-100"
                  />
                  <StatCard
                    icon={<Target className="h-6 w-6 text-blue-600" />}
                    title="Engagement Rate"
                    value="94.2%"
                    color="bg-blue-100"
                  />
                  <StatCard
                    icon={<BarChart3 className="h-6 w-6 text-purple-600" />}
                    title="Revenue Generated"
                    value="₦12,145,948"
                    color="bg-purple-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
