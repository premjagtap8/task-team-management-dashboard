


"use client";

import { useEffect, useState } from "react";

type Member = {
  id: string;
  name: string;
  role: string;
  email: string;
};

export default function Page() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMembers = () => {
    setLoading(true);
    setError("");

    fetch("/api/team-members")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch members");
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Invalid data format");
        setMembers(data);
      })
      .catch((err) => {
        setError(err.message || "Something went wrong");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-12 py-6">

      {/* Header */}
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center sm:text-left">
        Team Members
      </h2>

      {/* ERROR */}
      {error && (
        <p className="text-red-500 text-sm sm:text-base mb-4 text-center sm:text-left">
          {error}
        </p>
      )}

      {/* LOADING */}
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <p className="text-gray-600 text-lg">Loading members...</p>
        </div>
      ) : members.length === 0 ? (
        <p className="text-gray-600 text-center">No members found</p>
      ) : (
        <>
          {/* TABLE WRAPPER */}
          <div className="overflow-x-auto bg-white shadow-md rounded-xl">

            <table className="min-w-full text-sm sm:text-base">

              {/* HEADER */}
              <thead className="bg-gray-100">
                <tr className="text-left text-gray-700">
                  <th className="p-3">ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Email</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody>
                {members.map((m) => (
                  <tr
                    key={m.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-3 font-medium">{m.id}</td>
                    <td className="p-3">{m.name}</td>
                    <td className="p-3">
                      <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">
                        {m.role}
                      </span>
                    </td>
                    <td className="p-3 text-gray-600">{m.email}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </>
      )}
    </div>
  );
}