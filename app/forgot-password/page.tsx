

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";

type ForgotPasswordForm = {
  email: string;
};

export default function Page() {
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>();

  const sendResetLink = (data: ForgotPasswordForm) => {
    console.log("Email:", data.email);
    setMessage("Password reset link has been sent to your email.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">
      
      <form
        onSubmit={handleSubmit(sendResetLink)}
        className="
          w-full
          max-w-sm
          sm:max-w-md
          md:max-w-lg
          lg:max-w-xl
          bg-white
          shadow-xl
          rounded-2xl
          p-6
          sm:p-8
          md:p-10
          flex
          flex-col
          gap-5
        "
      >
        {/* Title */}
        <h1 className="text-center text-2xl sm:text-3xl font-bold text-gray-800">
          Forgot Password
        </h1>

        <p className="text-center text-sm sm:text-base text-gray-500">
          Enter your email to receive reset instructions
        </p>

        {/* Email Input */}
        <div className="flex flex-col gap-1">
          <input
            type="email"
            placeholder="Enter email address"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid email address",
              },
            })}
            className="
              w-full
              border
              border-gray-300
              rounded-lg
              p-3
              text-sm
              sm:text-base
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
            "
          />

          {errors.email && (
            <p className="text-red-500 text-sm">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          className="
            w-full
            bg-blue-600
            hover:bg-blue-700
            text-white
            font-semibold
            py-3
            rounded-lg
            transition
            text-sm
            sm:text-base
          "
        >
          Send Reset Link
        </button>

        {/* Success Message */}
        {message && (
          <p className="text-green-600 text-sm text-center font-medium">
            {message}
          </p>
        )}

        {/* Back to login */}
        <div className="text-center">
          <Link
            href="/login"
            className="text-sm text-blue-600 hover:underline"
          >
            Back to Login
          </Link>
        </div>
      </form>
    </div>
  );
}