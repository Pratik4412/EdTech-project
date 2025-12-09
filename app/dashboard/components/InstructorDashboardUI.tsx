"use client";

import Link from "next/link";

export default function InstructorDashboardUI() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold">Instructor Dashboard</h2>
      <p className="text-gray-600">
        Create, manage, and publish your courses with ease.
      </p>

      <Link
        href="/courses/create"
        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 inline-block"
      >
        + Create New Course
      </Link>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="p-4 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Active Courses</h3>
          <p className="text-2xl font-bold mt-2">6</p>
        </div>
        <div className="p-4 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Drafts</h3>
          <p className="text-2xl font-bold mt-2">2</p>
        </div>
      </div>
    </div>
  );
}
