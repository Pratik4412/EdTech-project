"use client";

export default function AdminDashboardUI() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold">Admin Dashboard</h2>
      <p className="text-gray-600">
        Manage users, instructors, system settings, and platform performance.
      </p>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Total Users</h3>
          <p className="text-2xl font-bold mt-2">42</p>
        </div>
        <div className="p-4 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Courses Published</h3>
          <p className="text-2xl font-bold mt-2">18</p>
        </div>
        <div className="p-4 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Pending Approvals</h3>
          <p className="text-2xl font-bold mt-2">3</p>
        </div>
      </div>
    </div>
  );
}
