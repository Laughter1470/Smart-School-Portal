import { Link } from "react-router";
import { Home, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";

export function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2A4F6E] to-[#1a3a52] flex items-center justify-center p-4">
      <div className="text-center text-white">
        <AlertCircle className="size-24 mx-auto mb-6 opacity-80" />
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <h2 className="text-3xl mb-4">Page Not Found</h2>
        <p className="text-xl opacity-90 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button size="lg" className="bg-white text-[#2A4F6E] hover:bg-gray-100">
            <Home className="size-5 mr-2" />
            Go to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
