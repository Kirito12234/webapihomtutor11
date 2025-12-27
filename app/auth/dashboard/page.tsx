import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome to Your Dashboard
          </h1>
          <p className="text-gray-600">
            This is a placeholder dashboard page after successful authentication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Profile Information
            </h3>
            <p className="text-gray-600 mb-4">
              Manage your account settings and personal information.
            </p>
            <Button variant="outline" size="sm">
              View Profile
            </Button>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Settings
            </h3>
            <p className="text-gray-600 mb-4">
              Customize your preferences and application settings.
            </p>
            <Button variant="outline" size="sm">
              Open Settings
            </Button>
          </Card>
        </div>

        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="flex flex-wrap gap-4">
            <Link href="/">
              <Button variant="primary" size="md">
                Go to Home
              </Button>
            </Link>
            <Button variant="secondary" size="md">
              Logout
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

