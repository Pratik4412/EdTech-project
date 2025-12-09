import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Course from "@/models/Course";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

// params is now a Promise — unwrap it
export async function GET(
  _req: Request,
  props: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await props.params;

  const course = await Course.findById(id);
  if (!course)
    return NextResponse.json({ message: "Not found" }, { status: 404 });

  return NextResponse.json(course);
}

export async function PUT(
  req: Request,
  props: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await props.params;

  const session = await getServerSession(authOptions);
  if (!session)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const role = (session.user as any).role;
  if (!["admin", "instructor"].includes(role)) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const updated = await Course.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(
  _req: Request,
  props: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await props.params;

  const session = await getServerSession(authOptions);
  if (!session)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const role = (session.user as any).role;
  if (!["admin", "instructor"].includes(role)) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  await Course.findByIdAndDelete(id);
  return NextResponse.json({ message: "Deleted" });
}
