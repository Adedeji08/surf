import { CheckCircle } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { showToast } from "../toast";

const Cta = () => {
  const [email, setEmail] = useState<string>("");

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    // Handle email submission logic here
  };
    const navigate = useNavigate();
  function handleSignIn() {
    showToast("Signup for a free trial", true, {
      position: "top-right",
    });
    navigate("/signup");
  }

  return (
    <>
      <section className="py-20 bg-[#3730A3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your WiFi?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start your free trial today and see how WiFiAds can boost your
            revenue and customer engagement.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button onClick={handleSignIn} className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Start Free Trial →
            </button>
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="px-4 py-4 rounded-l-lg border-0 focus:ring-2 focus:ring-white focus:outline-none flex-1 min-w-0"
              />
              <button
                onClick={handleEmailSubmit}
                className="bg-blue-800 text-white px-6 py-4 rounded-r-lg hover:bg-blue-900 transition-colors"
              >
                →
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center text-sm text-blue-100">
            <div className="flex items-center justify-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              Setup in 5 minutes
            </div>
            <div className="flex items-center justify-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              24/7 Support
            </div>
            <div className="flex items-center justify-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              Money-back guarantee
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Cta;
