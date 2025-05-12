import React from 'react'
import { Controller } from 'react-hook-form'
import Input from '../input'

const PersonalDetails = ({control}: any) => {
  return (
    <>
      <Controller
        name="fullname"
        control={control}
        defaultValue=""
        rules={{
          required: "Full name is required",
          minLength: { value: 3, message: "Name must be at least 3 characters" },
        }}
        render={({ field, fieldState }) => (
          <Input
            label="Full Name"
            value={field.value}
            placeholder="Enter your full name"
            className="w-full mt-5"
            error={fieldState?.error?.message}
            onChange={field.onChange}
            autoComplete="off"
          />
        )}
      />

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
            label="Email"
            value={field.value}
            placeholder="Enter your email"
            className="w-full mt-2"
            error={fieldState?.error?.message}
            onChange={field.onChange}
            autoComplete="off"
          />
        )}
      />
    </>
  )
}

export default PersonalDetails