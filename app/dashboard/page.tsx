



"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [totalTasks, setTotalTasks] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);
  const [pendingTasks, setPendingTasks] = useState(0);
  const [totalTeamMembers, setTotalTeamMembers] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/tasks").then((res) => res.json()),
      fetch("/api/team-members").then((res) => res.json()),
    ])
      .then(([tasks, members]) => {
        setTotalTasks(tasks.length);

        setCompletedTasks(
          tasks.filter((task: any) => task.status === "completed").length
        );

        setPendingTasks(
          tasks.filter((task: any) => task.status === "pending").length
        );

        setTotalTeamMembers(members.length);

        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load dashboard data");
        setLoading(false);
      });
  }, []);

  // Loading UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700 text-center">
          Loading Dashboard...
        </h1>
      </div>
    );
  }

  // Error UI
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <h1 className="text-red-500 text-lg sm:text-xl md:text-2xl font-semibold text-center">
          {error}
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-12 py-6 sm:py-10">
      
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-10 text-gray-800 text-center sm:text-left">
        Dashboard Statistics
      </h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Total Tasks */}
        <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm sm:text-base">
            Total Tasks
          </h2>
          <p className="text-3xl sm:text-4xl font-bold mt-2 sm:mt-3 text-gray-800">
            {totalTasks}
          </p>
        </div>

        {/* Completed */}
        <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm sm:text-base">
            Completed Tasks
          </h2>
          <p className="text-3xl sm:text-4xl font-bold mt-2 sm:mt-3 text-green-600">
            {completedTasks}
          </p>
        </div>

        {/* Pending */}
        <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm sm:text-base">
            Pending Tasks
          </h2>
          <p className="text-3xl sm:text-4xl font-bold mt-2 sm:mt-3 text-yellow-600">
            {pendingTasks}
          </p>
        </div>

        {/* Team Members */}
        <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm sm:text-base">
            Total Team Members
          </h2>
          <p className="text-3xl sm:text-4xl font-bold mt-2 sm:mt-3 text-blue-600">
            {totalTeamMembers}
          </p>
        </div>

      </div>
    </div>
  );
}