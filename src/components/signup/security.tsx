import React, { useState } from "react";
import { Controller } from "react-hook-form";
import Input from "../input";
import PasswordCriteria from "./password-criteria";
import { CloseEye, OpenEye } from "../../assets/icon";

const SecurityDetails = ({
  control,
  watch,
  setValue,
}: {
  control: any;
  watch: any;
  setValue: any;
}) => {
  const password = watch("password");
  const confirmPassword = watch("confirmPassword");

  const [viewPassword, setViewPassword] = useState(false);
  const [confirmViewPassword, setConfirmViewPassword] = useState(false);

  const handleShowPassword = () => setViewPassword((prev) => !prev);
  const handleConfirmShowPassword = () => setConfirmViewPassword((prev) => !prev);
  const handleMouseDownPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  return (
    <div className="flex flex-col gap-4 md:gap-6 mb-5">
      {/* Password */}
      <div className="w-full">
        <Controller
          name="password"
          control={control}
          rules={{
            required: "Password is required",
          }}
          render={({ field, fieldState }) => (
            <div className="w-full relative">
              <Input
                label="Create Password"
                type={viewPassword ? "text" : "password"}
                value={field.value}
                className="w-full mt-4"
                onChange={field.onChange}
                autoComplete="off"
              />
              <button
                onClick={handleShowPassword}
                onMouseDown={handleMouseDownPassword}
                className="w-5 h-5 absolute top-1/2 right-2 transform -translate-y-1/2 mt-4"
                type="button"
              >
                {!viewPassword ? <CloseEye /> : <OpenEye />}
              </button>
              {fieldState?.error && (
                <p className="absolute bottom-[-18px] left-0 text-red-500 text-xs">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      </div>

      <PasswordCriteria password={password} />

      {/* Confirm Password */}
      <div className="w-full">
        <Controller
          name="confirmPassword"
          control={control}
          rules={{
            required: "Confirm password is required",
            validate: (value) => value === password || "Passwords do not match",
          }}
          render={({ field, fieldState }) => (
            <div className="w-full relative">
              <Input
                label="Confirm Password"
                type={confirmViewPassword ? "text" : "password"}
                value={field.value}
                className="w-full"
                onChange={field.onChange}
                autoComplete="off"
              />
              <button
                onClick={handleConfirmShowPassword}
                onMouseDown={handleMouseDownPassword}
                className="w-5 h-5 absolute top-1/2 right-2 transform -translate-y-1/2 mt-4"
                type="button"
              >
                {!confirmViewPassword ? <CloseEye /> : <OpenEye />}
              </button>
              {fieldState?.error && (
                <p className="absolute bottom-[-18px] left-0 text-red-500 text-xs">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      </div>
    </div>
  );
};

export default SecurityDetails;
