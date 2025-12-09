"use client";

import Link from "next/link";

export default function StudentDashboardUI() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold">Student Dashboard</h2>
      <p className="text-gray-600">
        Continue learning and track your progress.
      </p>

      <Link
        href="/courses"
        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 inline-block"
      >
        Browse Courses
      </Link>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="p-4 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Enrolled Courses</h3>
          <p className="text-2xl font-bold mt-2">4</p>
        </div>
        <div className="p-4 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Completed</h3>
          <p className="text-2xl font-bold mt-2">1</p>
        </div>
      </div>
    </div>
  );
}
