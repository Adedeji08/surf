import React, { useState } from "react";
import { Calendar, Sparkles } from "lucide-react";

export default function AISchedulingComponent() {
  const [selectedDays, setSelectedDays] = useState([
    "Monday",
    "Wednesday",
    "Friday",
  ]);
  const [startDate, setStartDate] = useState("Apr 2, 2025 - 8:30 AM");
  const [endDate, setEndDate] = useState("Apr 28, 2025 - 8:30 AM");

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const toggleDay = (day: any) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  return (
    <div className="mx-auto p-6 bg-[#C7D2FE] mt-4 rounded-lg">
      {/* AI Recommendations Card */}
      <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100">
        <div className="flex items-start gap-4">
          <div className="bg-indigo-100 rounded-full p-2">
            <Sparkles className="w-6 h-6 text-indigo-600" />
          </div>

          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              AI Scheduling Recommendations
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Based on your target audience activity patterns
            </p>

            <div className="flex flex-wrap gap-4 mb-4">
              <div className="flex p-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold items-center gap-2">
                Best days:
                <div className="flex gap-2">
                  {["Mon", "Wed", "Fri"].map((day) => (
                    <span key={day} className=" py-1 text-xs rounded-md">
                      {day}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center p-2 font-semibold rounded-full bg-indigo-100 text-indigo-700 gap-2">
                Peak hours: 10:00 - 14:00
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-3">
              <p className="text-sm text-gray-800">
                <span className="font-medium text-blue-600">Insight:</span> Your
                audience is 32% more active during weekdays, with highest
                engagement around lunch hours.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Days of Week Selection */}
      <div className=" p-6 mb-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Days of week
        </h3>

        <div className="flex flex-wrap gap-3">
          {daysOfWeek.map((day) => {
            const isSelected = selectedDays.includes(day);
            const isRecommended = ["Monday", "Wednesday", "Friday"].includes(
              day
            );

            return (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                className={`px-4 py-2 border border-[#C7D2FE] rounded-full text-sm font-medium transition-all duration-200 ${
                  isSelected
                    ? isRecommended
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-gray-800 text-white shadow-md"
                    : isRecommended
                    ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mt-6">
          Select date and time
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 mt-3 gap-6">
          <div className="relative">
            <input
              type="text"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="Start date and time"
            />
            <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>

          <div className="relative">
            <input
              type="text"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="End date and time"
            />
            <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Date and Time Selection */}
    </div>
  );
}
