// "use client";

// import { FormEvent, useState } from "react";
// import { signIn } from "next-auth/react";
// import { useRouter, useSearchParams } from "next/navigation";

// export default function LoginPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");

//   async function handleSubmit(e: FormEvent) {
//     e.preventDefault();
//     setError("");
//     const res = await signIn("credentials", {
//       redirect: false,
//       email: form.email,
//       password: form.password,
//       callbackUrl,
//     });

//     if (res?.error) {
//       setError(res.error);
//     } else {
//       router.push(callbackUrl);
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded shadow w-full max-w-md space-y-4"
//       >
//         <h1 className="text-2xl font-bold text-center">Login</h1>

//         {error && <p className="text-red-500 text-sm">{error}</p>}

//         <div>
//           <label className="block text-sm font-medium">Email</label>
//           <input
//             className="border rounded w-full p-2 mt-1"
//             type="email"
//             value={form.email}
//             onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium">Password</label>
//           <input
//             className="border rounded w-full p-2 mt-1"
//             type="password"
//             value={form.password}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, password: e.target.value }))
//             }
//           />
//         </div>

//         <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      redirect: false,
      email: form.email,
      password: form.password,
    });

    if (res?.error) {
      toast.error("Invalid credentials");
      setError(res.error);
    } else {
      toast.success("Login successful!");

      const sessionRes = await fetch("/api/auth/session");
      const session = await sessionRes.json();
      const role = session?.user?.role;

      // if (role === "admin") router.push("/courses/create");
      // else router.push("/courses");
      if (role === "admin") router.push("/courses/create");
      else router.push("/courses");
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            className="border rounded w-full p-2 mt-1"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            className="border rounded w-full p-2 mt-1"
            type="password"
            value={form.password}
            onChange={(e) =>
              setForm((f) => ({ ...f, password: e.target.value }))
            }
          />
        </div>

        <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">
          Login
        </button>
      </form>
    </div>
  );
}
