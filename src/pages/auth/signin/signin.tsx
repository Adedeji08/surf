import React, { useState } from "react";
import { Card } from "../../../components/card";
import { CloseEye, OpenEye } from "../../../assets/icon";
import { Link, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Input from "../../../components/input";
import Button from "../../../components/button";
import useRequest from "../../../components/hook/use-req";
import { showToast } from "../../../components/toast";
import { ClockLoader } from "react-spinners";

const Signin = () => {
  const { handleSubmit, control } = useForm();
  const navigate = useNavigate();
  const [viewPassword, setViewPassword] = useState(false);
  const { loading, makeRequest } = useRequest("/auth/login", "POST");
  const handleShowPassword = () => setViewPassword((prev) => !prev);
  const handleMouseDownPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  const handleLogin = handleSubmit(async (formData) => {
    const user = {
      email: formData.email,
      password: formData.password,
    };

    const [response] = await makeRequest(user);

    if (response.status) {
      if (!response.userResponse?.is_admin_verified) {
        showToast(
          response?.message ||
            "Your account has not been verified by an admin. Contact your admin for access",
          false,
          {
            position: "top-right",
          }
        );
        return;
      }

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.userResponse));
      showToast(response.message || "Sign in successfully", true, {
        position: "top-right",
      });
      navigate("/");
    } else {
      showToast(response?.message || "Login failed", false, {
        position: "top-right",
      });
    }
  });

  return (
    <Card
      title="Welcome to SurfAds"
      subtitle="Sign in to manage your WiFi hotspots"
    >
      <form onSubmit={handleLogin} className="w-full">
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

        <Controller
          name="password"
          control={control}
          rules={{
            required: "Password is required",
          }}
          render={({ field, fieldState }) => (
            <div className="w-full relative">
              <Input
                label="Password"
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

        <div className="flex justify-between mt-4">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember-me"
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="remember-me" className="ml-2 text-sm text-gray-900">
              Remember me
            </label>
          </div>
          <Link to={"/forgot-password"} className="text-sm text-[#4F46E5]">
            Forgot password?
          </Link>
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
            "Sign in"
          )}
        </Button>
      </form>

      {/* Divider */}
      {/* <div className="flex items-center justify-center mt-5">
        <div className="border-t border-gray-300 flex-1"></div>
        <div className="mx-4 text-sm text-gray-500">Or</div>
        <div className="border-t border-gray-300 flex-1"></div>
      </div> */}

      {/* <button className="w-full text-[14px] py-2 px-4 border border-[#A5B4FC] text-[#4B5563] rounded-md flex gap-3 items-center justify-center mt-5">
        <GoogleIcon />
        Login with Google
      </button> */}

      <p className="text-[#4B5563] text-[14px] text-center mt-4">
        Don't have an account? 
        <Link to={"/signup"} className="text-[#4F46E5]">
          {" "}
          Sign up
        </Link>
      </p>
    </Card>
  );
};

export default Signin;
