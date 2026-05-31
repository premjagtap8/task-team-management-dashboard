

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import Input from "@/app/components/Input";
import Button from "@/app/components/Button";

export default function Page() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const addTask = async (data: any) => {
    setLoading(true);
    setApiError("");

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to add task");
      }

      router.push("/dashboard/task-management");
    } catch (error: any) {
      setApiError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">

      {/* Card */}
      <div className="w-full max-w-md sm:max-w-lg md:max-w-2xl bg-white shadow-xl rounded-2xl p-6 sm:p-8 md:p-10">

        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
          Add Task
        </h1>

        {apiError && (
          <p className="text-red-500 text-sm sm:text-base text-center mb-4">
            {apiError}
          </p>
        )}

        <form onSubmit={handleSubmit(addTask)} className="flex flex-col gap-4">

          {/* TITLE (Reusable Input) */}
          <div>
            <Input
              type="text"
              placeholder="Task Title"
              {...register("title", {
                required: "Task title is required",
                minLength: {
                  value: 3,
                  message: "Minimum 3 characters required",
                },
              })}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message as string}
              </p>
            )}
          </div>

          {/* DESCRIPTION */}
          <div>
            <textarea
              placeholder="Description"
              rows={4}
              className="
                w-full border border-gray-300 p-3 rounded-lg
                text-sm sm:text-base
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              {...register("description", {
                required: "Description is required",
              })}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message as string}
              </p>
            )}
          </div>

          {/* PRIORITY */}
          <div>
            <select
              className="
                w-full border border-gray-300 p-3 rounded-lg
                text-sm sm:text-base
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              {...register("priority", {
                required: "Please select priority",
              })}
            >
              <option value="">Select Priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            {errors.priority && (
              <p className="text-red-500 text-sm mt-1">
                {errors.priority.message as string}
              </p>
            )}
          </div>

          {/* STATUS */}
          <div>
            <select
              className="
                w-full border border-gray-300 p-3 rounded-lg
                text-sm sm:text-base
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              {...register("status", {
                required: "Please select status",
              })}
            >
              <option value="">Select Status</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>

            {errors.status && (
              <p className="text-red-500 text-sm mt-1">
                {errors.status.message as string}
              </p>
            )}
          </div>

          {/* ASSIGNED USER (Reusable Input) */}
          <div>
            <Input
              type="text"
              placeholder="Assigned User"
              {...register("assignedUser", {
                required: "Assigned user is required",
              })}
            />
            {errors.assignedUser && (
              <p className="text-red-500 text-sm mt-1">
                {errors.assignedUser.message as string}
              </p>
            )}
          </div>

          {/* DUE DATE (Reusable Input) */}
          <div>
            <Input
              type="date"
              {...register("dueDate", {
                required: "Due date is required",
              })}
            />
            {errors.dueDate && (
              <p className="text-red-500 text-sm mt-1">
                {errors.dueDate.message as string}
              </p>
            )}
          </div>

          {/* BUTTON (Reusable Button) */}
          <Button type="submit" loading={loading} >
            Add Task
          </Button>

        </form>
      </div>
    </div>
  );
}