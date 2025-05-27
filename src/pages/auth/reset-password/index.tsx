import React, { useState } from "react";
import { Card } from "../../../components/card";
import { CloseEye, OpenEye } from "../../../assets/icon";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Input from "../../../components/input";
import Button from "../../../components/button";
import PasswordCriteria from "../../../components/signup/password-criteria";
import useRequest from "../../../components/hook/use-req";
import { showToast } from "../../../components/toast";
import { ClockLoader } from "react-spinners";

const ResetPassword = () => {
const [searchParams] = useSearchParams();
const token = searchParams.get("token");
  const navigate = useNavigate();
  const { handleSubmit, control, watch, reset } = useForm();
  const { loading, makeRequest } = useRequest(
    `/auth/reset-password`,
    "POST"
  );
  const password = watch("newPassword");
  const confirmPassword = watch("confirmPassword");

  const [viewPassword, setViewPassword] = useState(false);
  const [confirmViewPassword, setConfirmViewPassword] = useState(false);

  const handleShowPassword = () => setViewPassword((prev) => !prev);
  const handleConfirmShowPassword = () =>
    setConfirmViewPassword((prev) => !prev);
  const handleMouseDownPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  const handleResetPassword = handleSubmit(async (formData) => {
    const user = {
      newPassword: formData.newPassword,
      otp: token,
      email: "sikitet935@frisbook.com"
    };
    const [response] = await makeRequest(user);
    if (response.errored) {
      showToast(response.message, true, {
        position: "top-right",
      });
      reset();
      navigate("/signin");
    } else {
      showToast(response?.error, false, {
        position: "top-right",
      });
    }
  });
  return (
    <Card
      title="Reset Password"
      subtitle="Update your password to regain access"
    >
      <form
        className="flex flex-col gap-4 md:gap-6 mb-5"
        onSubmit={handleResetPassword}
      >
        {/* Password */}
        <div className="w-full">
          <Controller
            name="newPassword"
            control={control}
            rules={{
              required: "Password is required",
            }}
            render={({ field, fieldState }) => (
              <div className="w-full relative">
                <Input
                  label="New Password"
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
              validate: (value) =>
                value === password || "Passwords do not match",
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

        <Button
          size="lg"
          variant="primary"
          className="w-full mt-5"
          type="submit"
        >
          {loading ? (
            <ClockLoader color="#ffffff" loading={loading} size={20} />
          ) : (
            "Reset"
          )}
        </Button>
      </form>
    </Card>
  );
};

export default ResetPassword;
