"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const role = session?.user?.role;

  const menu = [
    {
      label: "Dashboard",
      href: "/dashboard",
      access: ["admin", "instructor", "student"],
    },
    {
      label: "Courses",
      href: "/courses",
      access: ["admin", "instructor", "student"],
    },
    {
      label: "Create Course",
      href: "/courses/create",
      access: ["admin", "instructor"],
    },
  ];

  return (
    <aside className="w-60 bg-white border-r min-h-screen p-4">
      <h2 className="font-bold text-xl mb-4">📚 EdClass</h2>

      <nav className="flex flex-col gap-2">
        {menu
          .filter((item) => item.access.includes(role || ""))
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 rounded-md font-medium ${
                pathname === item.href
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-indigo-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
      </nav>
    </aside>
  );
}
