

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Input from "@/app/components/Input";
import Button from "@/app/components/Button";

export default function TaskManagement() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tasks, setTasks] = useState<any[]>([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch("/api/tasks")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch tasks");
        return res.json();
      })
      .then((data) => {
        setTasks(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setError("Something went wrong while loading tasks");
      })
      .finally(() => setLoading(false));
  }, []);

  const deleteTask = (id: string) => {
    fetch(`/api/tasks/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
      })
      .catch(() => alert("Failed to delete task"));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700 text-center">
          Loading Tasks...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <h2 className="text-red-500 text-lg sm:text-xl md:text-2xl text-center">
          {error}
        </h2>
      </div>
    );
  }

  const filteredTasks = tasks.filter((task: any) => {
    const matchesSearch =
      search.trim() === "" ||
      task.title?.toLowerCase().includes(search.toLowerCase()) ||
      task.description?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" ||
      task.status?.toLowerCase() === statusFilter.toLowerCase();

    const matchesPriority =
      priorityFilter === "ALL" ||
      task.priority?.toLowerCase() === priorityFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-12 py-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Task Management
        </h2>

        <Link
          href="/dashboard/task-management/addTask"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-center transition"
        >
          Add Task
        </Link>
      </div>

      {/* Filters (NOW USING INPUT COMPONENT) */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">

        {/* SEARCH INPUT */}
        <div className="w-full md:w-1/3">
          <Input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* STATUS FILTER */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-3 rounded-lg w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="ALL">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="COMPLETED">Completed</option>
          <option value="IN_PROGRESS">In Progress</option>
        </select>

        {/* PRIORITY FILTER */}
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="border p-3 rounded-lg w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="ALL">All Priority</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="min-w-full text-sm sm:text-base">

          <thead className="bg-gray-100">
            <tr className="text-left text-gray-700">
              <th className="p-3">Title</th>
              <th className="p-3">Description</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Status</th>
              <th className="p-3">User</th>
              <th className="p-3">Due Date</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredTasks.map((task: any) => (
              <tr key={task.id} className="border-t hover:bg-gray-50">

                <td className="p-3 font-medium">{task.title}</td>
                <td className="p-3 text-gray-600">{task.description}</td>

                <td className="p-3">
                  <span className="px-2 py-1 text-xs rounded bg-gray-200">
                    {task.priority}
                  </span>
                </td>

                <td className="p-3">
                  <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">
                    {task.status}
                  </span>
                </td>

                <td className="p-3">{task.assignedUser}</td>
                <td className="p-3">{task.dueDate}</td>

                <td className="p-3 flex flex-col sm:flex-row gap-2">

                  <Link
                    href={`/dashboard/task-management/editTask/${task.id}`}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-center"
                  >
                    Update
                  </Link>

                  {/* USING BUTTON COMPONENT */}
                  <Button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </Button>

                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}