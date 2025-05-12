import React from 'react';
import { Controller } from 'react-hook-form';
import Input from '../input';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const BusinessInfo = ({ control }: any) => {
  return (
    <>
      <Controller
        name="companyName"
        control={control}
        defaultValue=""
        rules={{
          required: "Company name is required",
          minLength: { value: 3, message: "Name must be at least 3 characters" },
        }}
        render={({ field, fieldState }) => (
          <Input
            label="Company name"
            value={field.value}
            placeholder="Enter company name"
            className="w-full mt-5"
            error={fieldState?.error?.message}
            onChange={field.onChange}
            autoComplete="off"
          />
        )}
      />

      <Controller
        name="phone"
        control={control}
        defaultValue=""
        rules={{
          required: "Enter your phone number",
        }}
        render={({ field, fieldState }) => (
          <div className="w-full mt-2">
            <label className="block text-sm font-medium mb-1">Phone number</label>
            <PhoneInput
              country={'ng'}
              value={field.value}
              onChange={field.onChange}
              inputProps={{
                name: 'phone',
                required: true,
                autoFocus: false,
              }}
              inputStyle={{
                width: '100%',
                height: '40px',
                borderColor: fieldState?.error ? 'red' : '#ccc',
              }}
            />
            {fieldState?.error && (
              <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
            )}
          </div>
        )}
      />
    </>
  );
};

export default BusinessInfo;
