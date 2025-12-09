import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import Link from "next/link";

async function getCourses() {
  const res = await fetch(`${process.env.NEXTAUTH_URL}/api/courses`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function CoursesPage() {
  const courses = await getCourses();
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Courses</h2>
        {["admin", "instructor"].includes(role) && (
          <Link
            href="/courses/create"
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            + Create Course
          </Link>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {courses.map((course: any) => (
          <Link
            href={`/courses/${course._id}`}
            key={course._id}
            className="p-4 bg-white rounded-md shadow hover:shadow-md transition"
          >
            <h3 className="font-semibold">{course.title}</h3>
            <p className="text-sm text-gray-600">
              {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
            </p>
            <p className="text-xs uppercase mt-1 text-gray-500">
              {course.status}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
