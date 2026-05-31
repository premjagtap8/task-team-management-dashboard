


"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/app/components/Input";
import Button from "@/app/components/Button";

type FormData = {
  name: string;
  role: string;
  email: string;
};

export default function Page() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const onSubmit = (data: FormData) => {
    setLoading(true);
    setApiError("");

    fetch("/api/team-members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then(async (res) => {
        const result = await res.json();
        if (!res.ok) throw new Error(result.message || "Failed to add member");
        return result;
      })
      .then(() => {
        reset();
        router.push("/dashboard/team-members");
      })
      .catch((err) => {
        setApiError(err.message || "Something went wrong");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">

      {/* Card */}
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg bg-white shadow-xl rounded-2xl p-6 sm:p-8">

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
          Add New Member
        </h2>

        {/* API ERROR */}
        {apiError && (
          <p className="text-red-500 text-sm sm:text-base text-center mb-4">
            {apiError}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

          {/* Name */}
          <div>
            <Input
              placeholder="Name"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 3,
                  message: "Minimum 3 characters required",
                },
              })}
              error={errors.name?.message}
            />
          </div>

          {/* Role */}
          <div>
            <Input
              placeholder="Role"
              {...register("role", {
                required: "Role is required",
              })}
              error={errors.role?.message}
            />
          </div>

          {/* Email */}
          <div>
            <Input
              placeholder="Email"
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Invalid email format",
                },
              })}
              error={errors.email?.message}
            />
          </div>

          {/* Button */}
          <Button loading={loading} type="submit">
            Add Member
          </Button>

        </form>
      </div>
    </div>
  );
}