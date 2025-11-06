import { auth } from "@/auth";
import { redirect } from "next/navigation";
import SignOut from "@/components/sign-out";
import Link from "next/link";
import Image from "next/image";

export default async function UserPage() {
  const session = await auth();

  // If not logged in, redirect to login page
  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-pink-100 dark:from-gray-900 dark:to-gray-800">
      <nav className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between">
            <div className="flex items-center">
              <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
                AuthJS Demo
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              >
                Home
              </Link>
              <SignOut />
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-8 shadow-xl dark:bg-gray-800">
          <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
            User Profile
          </h1>

          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            {user.image && (
              <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-indigo-500">
                <Image
                  src={user.image}
                  alt={user.name || "User"}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <div className="flex-1 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
                  Name
                </label>
                <p className="mt-1 text-lg text-gray-900 dark:text-white">
                  {user.name || "N/A"}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
                  Email
                </label>
                <p className="mt-1 text-lg text-gray-900 dark:text-white">
                  {user.email || "N/A"}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
                  User ID
                </label>
                <p className="mt-1 font-mono text-sm text-gray-700 dark:text-gray-300">
                  {user.id || "N/A"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
            <h2 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Session Data (Debug)
            </h2>
            <pre className="overflow-x-auto text-xs text-gray-600 dark:text-gray-400">
              {JSON.stringify(session, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
