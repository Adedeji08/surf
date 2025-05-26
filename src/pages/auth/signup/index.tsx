import React, { useState } from "react";
import { Card } from "../../../components/card";
import { Link, useNavigate } from "react-router-dom";
import { BackIcon } from "../../../assets/icon";
import Indicator from "../../../components/signup/indicator";
import { useForm } from "react-hook-form";
import Button from "../../../components/button";
import PersonalDetails from "../../../components/signup/personal-details";
import SecurityDetails from "../../../components/signup/security";
import BusinessInfo from "../../../components/signup/business-info";
import { AnimatePresence, motion } from "framer-motion";
import useRequest from "../../../components/hook/use-req";
import { showToast } from "../../../components/toast";
import { ClockLoader } from "react-spinners";

const SignUp = () => {
  const navigate = useNavigate();
  const { handleSubmit, control, watch, setValue } = useForm();
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [step, setStep] = useState(1);
  const { loading, makeRequest } = useRequest("/auth/register", "POST");

  const handleSignup = handleSubmit(async (formData) => {
    const registerUser = {
      email: formData.email,
      fullname: formData.fullname,
      password: formData.password,
      phone: formData.phone,
      companyName: formData.companyName,
    };
    const [response] = await makeRequest(registerUser);
    if (response.status) {
      localStorage.setItem("token", response.data?.token);
      localStorage.setItem("user", JSON.stringify(response));
      showToast(response.message, true, {
        position: "top-right",
      });
      navigate("/signin");
    } else {
      showToast(response?.message || "sign up failed", false, {
        position: "top-right",
      });
    }
  });

  // Animation variants
  const variants = {
    initial: (direction: string) => ({
      x: direction === "forward" ? 300 : -300,
      opacity: 0,
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3 },
    },
    exit: (direction: string) => ({
      x: direction === "forward" ? -300 : 300,
      opacity: 0,
      transition: { duration: 0.3 },
    }),
  };

  return (
    <Card>
      <Link to={"/signin"} className="flex gap-3 text-[#4B5563] text-[14px]">
        <span className="mt-1">
          <BackIcon />
        </span>
        Back to Sign In
      </Link>

      <h1 className="text-[24px] text-[#1E293B] text-center font-semibold mt-5">
        Create your account
      </h1>
      <p className="text-[#4B5563] text-[14px] text-center">
        Join SoftAds to start managing your Wi-Fi hotspots
      </p>

      {/* <button className="w-full text-[14px] py-2 px-4 border border-[#A5B4FC] text-[#4B5563] rounded-md flex gap-3 items-center justify-center mt-5">
        <GoogleIcon />
        Login with Google
      </button> */}

      {/* Divider */}
      {/* <div className="flex items-center justify-center mt-5">
        <div className="border-t border-gray-300 flex-1"></div>
        <div className="mx-4 text-sm text-gray-500">Or continue with email</div>
        <div className="border-t border-gray-300 flex-1"></div>
      </div> */}

      <Indicator
        step={step}
        setStep={(newStep) => {
          setDirection(newStep > step ? "forward" : "backward");
          setStep(newStep);
        }}
      />

      <form>
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={step}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            custom={direction}
          >
            {step === 1 && <PersonalDetails control={control} />}
            {step === 2 && (
              <SecurityDetails
                control={control}
                watch={watch}
                setValue={setValue}
              />
            )}
            {step === 3 && <BusinessInfo control={control} />}
          </motion.div>
        </AnimatePresence>

        <Button
          size="lg"
          variant="primary"
          className="w-full mt-5"
          type={step === 3 ? "submit" : "button"}
          onClick={
            step === 3
              ? handleSignup // Final step: submit
              : handleSubmit(() => {
                  setDirection("forward");
                  setStep((prev) => prev + 1);
                })
          }
        >
          {loading ? (
            <ClockLoader color="#ffffff" loading={loading} size={20} />
          ) : (
            `${step === 3 ? "Create account" : "Next"}`
          )}
        </Button>
      </form>
    </Card>
  );
};

export default SignUp;
