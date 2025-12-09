import CourseForm from "@/components/courses/CourseForm";
import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

async function getCourse(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/courses/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function EditCoursePage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;

  const session = await getServerSession(authOptions);
  if (!session) redirect(`/login?callbackUrl=/courses/${id}/edit`);
  const role = (session.user as any).role;
  if (!["admin", "instructor"].includes(role)) redirect("/courses");

  const course = await getCourse(id);
  if (!course) return <div>Course not found</div>;
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Edit Course</h2>
      <CourseForm mode="edit" initial={course} />
    </div>
  );
}
