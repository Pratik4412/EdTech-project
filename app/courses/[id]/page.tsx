// import Link from "next/link";

// async function getCourse(id: string) {
//   const res = await fetch(`${process.env.NEXTAUTH_URL}/api/courses/${id}`, {
//     cache: "no-store",
//   });
//   if (!res.ok) return null;
//   return res.json();
// }

// export default async function CourseDetailPage(props: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await props.params;
//   const course = await getCourse(id);
//   if (!course) return <div>Course not found</div>;

//   return (
//     <div className="space-y-4">
//       <div className="flex justify-between">
//         <h2 className="text-2xl font-bold">{course.title}</h2>
//         <Link
//           href={`/courses/${course._id}/edit`}
//           className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
//         >
//           Edit
//         </Link>
//       </div>
//       <p className="text-gray-600">{course.description}</p>
//       <div className="flex gap-2 flex-wrap">
//         {course.tags?.map((tag: string) => (
//           <span
//             key={tag}
//             className="px-2 py-1 text-xs bg-indigo-100 text-indigo-700 rounded"
//           >
//             {tag}
//           </span>
//         ))}
//       </div>
//       <p className="text-sm text-gray-500">
//         Level: {course.level} | Status: {course.status}
//       </p>
//     </div>
//   );
// }
import Link from "next/link";

async function getCourse(id: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/courses/${id}`,
    {
      cache: "no-store",
    }
  );
  if (!res.ok) return null;
  return res.json();
}

export default async function CourseDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;

  const course = await getCourse(id);
  if (!course) return <div>Course not found</div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <h2 className="text-2xl font-bold">{course.title}</h2>
        <Link
          href={`/courses/${course._id}/edit`}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Edit
        </Link>
      </div>
      <p className="text-gray-600">{course.description}</p>
      <div className="flex gap-2 flex-wrap">
        {course.tags?.map((tag: string) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs bg-indigo-100 text-indigo-700 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
      <p className="text-sm text-gray-500">
        Level: {course.level} | Status: {course.status}
      </p>
    </div>
  );
}
