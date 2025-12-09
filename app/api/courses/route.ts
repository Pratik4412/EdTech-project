import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Course from "@/models/Course";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export async function GET() {
  await connectDB();
  const courses = await Course.find().populate("createdBy", "name");
  return NextResponse.json(courses);
}

export async function POST(req: Request) {
  await connectDB();
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const role = (session.user as any).role;
  if (!["admin", "instructor"].includes(role)) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { title, description, tags, level, status } = body;

  if (!title || !description) {
    return NextResponse.json(
      { message: "Title and description are required" },
      { status: 400 }
    );
  }

  const course = await Course.create({
    title,
    description,
    tags: tags || [],
    level: level || "beginner",
    status: status || "draft",
    createdBy: (session.user as any).id,
  });

  return NextResponse.json(course, { status: 201 });
}
