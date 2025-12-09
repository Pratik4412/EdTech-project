import CourseForm from "@/components/courses/CourseForm";
import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function CreateCoursePage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login?callbackUrl=/courses/create");
  
  const role = (session.user as any).role;
  if (!["admin", "instructor"].includes(role)) redirect("/courses");

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Create a Course</h2>
      <CourseForm mode="create" />
    </div>
  );
}
