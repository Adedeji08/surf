import React from "react";
import { Card } from "../../../components/card";
import { BackIcon } from "../../../assets/icon";
import { Link } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Input from "../../../components/input";
import Button from "../../../components/button";
import { showToast } from "../../../components/toast";
import useRequest from "../../../components/hook/use-req";
import { ClockLoader } from "react-spinners";

const ForgotPassword = () => {
  const { handleSubmit, control, reset } = useForm();
  const { loading, makeRequest } = useRequest("/auth/forgot-password", "POST");

  const handleForgotPassword = handleSubmit(async (formData) => {
    const user = {
      email: formData.email,
    };
    const [response] = await makeRequest(user);
    console.log("Forgot password response:", response);
    if (response.status) {
      showToast(response.message, true, {
        position: "top-right",
      });
      reset();
    } else {
      showToast(response?.message, false, {
        position: "top-right",
      });
    }
  });

  return (
    <Card>
      <Link to={"/signin"} className="flex gap-3 text-[#4B5563] text-[14px]">
        {" "}
        <span className="mt-1">
          <BackIcon />
        </span>{" "}
        Back to Sign In
      </Link>
      <h1 className="text-[24px] text-[#1E293B] text-center font-semibold mt-5">
        Forgot password
      </h1>
      <p className="text-[#4B5563] text-[14px] text-center">
        Please provide your email address, and we will send you a link to
        recover your account.
      </p>
      <form onSubmit={handleForgotPassword}>
        <Controller
          name="email"
          control={control}
          defaultValue=""
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Enter a valid email.",
            },
          }}
          render={({ field, fieldState }) => (
            <Input
              label="Email address"
              value={field.value}
              placeholder="Enter your email"
              className="w-full mt-2"
              error={fieldState?.error?.message}
              onChange={field.onChange}
              autoComplete="off"
            />
          )}
        />

        <Button
          size="lg"
          variant="primary"
          className="w-full mt-5"
          type="submit"
        >
          {loading ? (
            <ClockLoader color="#ffffff" loading={loading} size={20} />
          ) : (
            "Continue"
          )}
        </Button>
      </form>
      
    </Card>
  );
};

export default ForgotPassword;
