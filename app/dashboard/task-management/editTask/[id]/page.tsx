

"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";

import Input from "@/app/components/Input";
import Button from "@/app/components/Button";

export default function Page() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setApiError("");

    fetch(`/api/tasks/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch task");
        return res.json();
      })
      .then((task) => reset(task))
      .catch(() => setApiError("Task not found or failed to load"))
      .finally(() => setLoading(false));
  }, [id, reset]);

  const updateTask = (data: any) => {
    setSubmitting(true);
    setApiError("");

    fetch("/api/tasks", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, ...data }),
    })
      .then(async (res) => {
        const result = await res.json();
        if (!res.ok) throw new Error(result.message || "Update failed");
        return result;
      })
      .then(() => {
        router.push("/dashboard/task-management");
      })
      .catch((err) => setApiError(err.message))
      .finally(() => setSubmitting(false));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700">
          Loading task...
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-12 py-8 flex items-center justify-center">

      {/* Card */}
      <div className="w-full max-w-md sm:max-w-lg md:max-w-2xl bg-white shadow-xl rounded-2xl p-6 sm:p-8 md:p-10">

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
          Update Task
        </h1>

        {apiError && (
          <p className="text-red-500 text-sm mb-4 text-center">
            {apiError}
          </p>
        )}

        <form onSubmit={handleSubmit(updateTask)} className="flex flex-col gap-4">

          {/* TITLE */}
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

          {/* DESCRIPTION (textarea kept since Input is for input only) */}
          <div>
            <textarea
              rows={4}
              placeholder="Description"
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

          {/* ASSIGNED USER */}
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

          {/* DUE DATE */}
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

          {/* BUTTON (REUSABLE) */}
          <Button type="submit" loading={submitting} >
            Update Task
          </Button>

        </form>
      </div>
    </div>
  );
}