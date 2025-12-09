// import { redirect } from "next/navigation";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/lib/authOptions";

// export default async function AdminDashboard() {
//   const session = await getServerSession(authOptions);

//   if (!session) redirect("/login?callbackUrl=/dashboard/admin");

//   const role = (session.user as any).role;

//   if (role === "admin") {
//     redirect("/courses/create");
//   }

//   return null;
// }
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

import AdminDashboardUI from "./components/AdminDashboardUI";
import InstructorDashboardUI from "./components/InstructorDashboardUI";
import StudentDashboardUI from "./components/StudentDashboardUI";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login?callbackUrl=/dashboard");

  const role = (session.user as any).role;

  if (role === "admin") return <AdminDashboardUI />;
  if (role === "instructor") return <InstructorDashboardUI />;
  return <StudentDashboardUI />;
}
