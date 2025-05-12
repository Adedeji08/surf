import React from "react";

const PasswordCriteriaItem = ({ isValid }: { isValid: boolean }) => {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-[140px] h-1 rounded-full ${
          isValid ? "bg-[#3730A3]" : "bg-[#9D9898]"
        }`}
      />
    </div>
  );
};

const PasswordCriteria = ({ password }: { password: string }) => {
  const passwordValue = password || "";

  const criteria = [
    { key: "uppercase", isValid: /[A-Z]/.test(passwordValue) },
    { key: "specialChar", isValid: /[!@#$%^&*]/.test(passwordValue) },
    { key: "number", isValid: /\d/.test(passwordValue) },
    { key: "length", isValid: passwordValue.length >= 8 },
  ];

  const isStrong = criteria.every((c) => c.isValid);

  return (
    <div className="w-full mt-2">
      <div className="pl-1 rounded-md grid grid-cols-4 gap-3">
        {criteria.map((item) => (
          <PasswordCriteriaItem key={item.key} isValid={item.isValid} />
        ))}
      </div>
      <p
        className={`text-sm font-semibold mt-2 ${
          isStrong ? "text-green-600" : "text-red-500"
        }`}
      >
        Password Strength: {isStrong ? "Strong" : "Weak"}
      </p>
    </div>
  );
};

export default PasswordCriteria;
