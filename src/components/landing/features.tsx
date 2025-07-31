import React from 'react'
import { FeatureCardProps } from '../../pages/landing/types';
import { BarChart3, Globe, Shield, Smartphone, Target, Zap } from 'lucide-react';

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  iconBg,
}) => (
  <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
    <div
      className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center mb-6`}
    >
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const Features = () => {
  return (
    <>
  <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Businesses
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to turn your WiFi network into a sophisticated
              advertising platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Target className="h-6 w-6 text-[#3730A3]" />}
              title="Targeted Advertising"
              description="Deliver personalized ads based on user behavior, location, and demographics for maximum impact."
              iconBg="bg-blue-100"
            />
            <FeatureCard
              icon={<BarChart3 className="h-6 w-6 text-green-600" />}
              title="Real-Time Analytics"
              description="Track performance metrics, user engagement, and campaign effectiveness with detailed insights."
              iconBg="bg-green-100"
            />
            <FeatureCard
              icon={<Zap className="h-6 w-6 text-purple-600" />}
              title="Instant Deployment"
              description="Set up your advertising campaigns in minutes with our plug-and-play solution."
              iconBg="bg-purple-100"
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6 text-blue-600" />}
              title="Privacy Compliant"
              description="GDPR and CCPA compliant with enterprise-grade security and user privacy protection."
              iconBg="bg-blue-100"
            />
            <FeatureCard
              icon={<Globe className="h-6 w-6 text-orange-600" />}
              title="Multi-Location Support"
              description="Manage campaigns across multiple venues and locations from a single dashboard."
              iconBg="bg-orange-100"
            />
            <FeatureCard
              icon={<Smartphone className="h-6 w-6 text-red-600" />}
              title="Mobile Optimized"
              description="Seamless experience across all devices with responsive design and mobile-first approach."
              iconBg="bg-red-100"
            />
          </div>
        </div>
      </section>
    </>
  )
}

export default Features