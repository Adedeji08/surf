import React from "react";
import { useNavigate } from "react-router-dom";

const Indicator = ({ step, setStep }: { step: number; setStep: (val: number) => void }) => {
  const navigate = useNavigate();
  return (
    <div className="flex justify-center mt-5 bg-[#D9F99D] h-[40px] rounded-md">
      <div className="flex items-center">
        {/* Step 1 */}
        <div
          className={`w-6 h-6 rounded-full cursor-pointer flex items-center justify-center text-xs
            ${
              step > 1
                ? "bg-[#15803D] text-white" // Green for completed step
                : step === 1
                ? "bg-[#1D4ED8] text-white" // Blue for current step
                : "bg-[#94A3B8] text-white" // Gray for future step
            }`}
            onClick={() => {
              if (step > 1) setStep(1);
            }}
        >
          {step > 1 ? (
            <svg
              width="8"
              height="6"
              viewBox="0 0 8 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.77486 4.575L7.01236 0.3375C7.11236 0.2375 7.22903 0.1875 7.36236 0.1875C7.49569 0.1875 7.61236 0.2375 7.71236 0.3375C7.81236 0.4375 7.86236 0.55625 7.86236 0.69375C7.86236 0.83125 7.81236 0.95 7.71236 1.05L3.12486 5.65C3.02486 5.75 2.90819 5.8 2.77486 5.8C2.64153 5.8 2.52486 5.75 2.42486 5.65L0.274859 3.5C0.174859 3.4 0.126943 3.28125 0.131109 3.14375C0.135276 3.00625 0.187359 2.8875 0.287359 2.7875C0.387359 2.6875 0.506109 2.6375 0.643609 2.6375C0.781109 2.6375 0.899859 2.6875 0.999859 2.7875L2.77486 4.575Z"
                fill="white"
              />
            </svg>
          ) : (
            "1"
          )}
        </div>
        <div
          className={`text-xs ml-2 mr-4
            ${
              step > 1
                ? "text-[#15803D] font-medium" // Green for completed step
                : step === 1
                ? "text-[#1D4ED8] font-medium" // Blue for current step
                : "text-[#64748B]" // Gray for future step
            }`}
        >
          Personal details
        </div>

        {/* Step 2 */}
        <div
          className={`w-6 h-6 rounded-full cursor-pointer flex items-center justify-center text-xs
            ${
              step > 2
                ? "bg-[#15803D] text-white" // Green for completed step
                : step === 2
                ? "bg-[#1D4ED8] text-white" // Blue for current step
                : "bg-[#94A3B8] text-white" // Gray for future step
            }`}
            onClick={() => {
              if (step > 2) setStep(2);
            }}
        >
          {step > 2 ? (
            <svg
              width="8"
              height="6"
              viewBox="0 0 8 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.77486 4.575L7.01236 0.3375C7.11236 0.2375 7.22903 0.1875 7.36236 0.1875C7.49569 0.1875 7.61236 0.2375 7.71236 0.3375C7.81236 0.4375 7.86236 0.55625 7.86236 0.69375C7.86236 0.83125 7.81236 0.95 7.71236 1.05L3.12486 5.65C3.02486 5.75 2.90819 5.8 2.77486 5.8C2.64153 5.8 2.52486 5.75 2.42486 5.65L0.274859 3.5C0.174859 3.4 0.126943 3.28125 0.131109 3.14375C0.135276 3.00625 0.187359 2.8875 0.287359 2.7875C0.387359 2.6875 0.506109 2.6375 0.643609 2.6375C0.781109 2.6375 0.899859 2.6875 0.999859 2.7875L2.77486 4.575Z"
                fill="white"
              />
            </svg>
          ) : (
            "2"
          )}
        </div>
        <div
          className={`text-xs ml-2 mr-4
            ${
              step > 2
                ? "text-[#15803D] font-medium" // Green for completed step
                : step === 2
                ? "text-[#1D4ED8] font-medium" // Blue for current step
                : "text-[#64748B]" // Gray for future step
            }`}
        >
          Security
        </div>

        {/* Step 3 */}
        <div
          className={`w-6 h-6 rounded-full cursor-pointer flex items-center justify-center text-xs
            ${
              step > 3
                ? "bg-[#15803D] text-white" // Green for completed step
                : step === 3
                ? "bg-[#1D4ED8] text-white" // Blue for current step
                : "bg-[#94A3B8] text-white" // Gray for future step
            }`}
            onClick={() => navigate(-1)}
        >
          {step > 3 ? (
            <svg
              width="8"
              height="6"
              viewBox="0 0 8 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.77486 4.575L7.01236 0.3375C7.11236 0.2375 7.22903 0.1875 7.36236 0.1875C7.49569 0.1875 7.61236 0.2375 7.71236 0.3375C7.81236 0.4375 7.86236 0.55625 7.86236 0.69375C7.86236 0.83125 7.81236 0.95 7.71236 1.05L3.12486 5.65C3.02486 5.75 2.90819 5.8 2.77486 5.8C2.64153 5.8 2.52486 5.75 2.42486 5.65L0.274859 3.5C0.174859 3.4 0.126943 3.28125 0.131109 3.14375C0.135276 3.00625 0.187359 2.8875 0.287359 2.7875C0.387359 2.6875 0.506109 2.6375 0.643609 2.6375C0.781109 2.6375 0.899859 2.6875 0.999859 2.7875L2.77486 4.575Z"
                fill="white"
              />
            </svg>
          ) : (
            "3"
          )}
        </div>
        <div
          className={`text-xs ml-2
            ${
              step > 3
                ? "text-[#15803D] font-medium" // Green for completed step
                : step === 3
                ? "text-[#1D4ED8] font-medium" // Blue for current step
                : "text-[#64748B]" // Gray for future step
            }`}
        >
          Business info
        </div>
      </div>
    </div>
  );
};

export default Indicator;
