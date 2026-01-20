import Link from "next/link";
import Card from "@/components/ui/Card";

export default function SignupSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <Card title="Account Created">
          <p className="text-sm text-gray-700">
            Your account was created successfully. Please sign in to continue.
          </p>
          <div className="mt-6">
            <Link
              href="/login"
              className="w-full inline-flex justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 px-4 py-2 text-base"
            >
              Go to Login
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
