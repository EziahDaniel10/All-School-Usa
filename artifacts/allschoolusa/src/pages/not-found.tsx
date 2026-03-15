import { Link } from "wouter";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Seo } from "@/components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="404 Page Not Found | AllSchoolUSA" />
      <div className="min-h-[80vh] w-full flex items-center justify-center bg-gray-50 p-4">
        <div className="text-center max-w-md">
          <div className="flex justify-center mb-6">
            <div className="bg-red-100 p-6 rounded-full text-red-600">
              <AlertCircle size={64} />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Page Not Found</h2>
          <p className="text-muted-foreground mb-8">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link href="/">
            <span className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg cursor-pointer">
              <ArrowLeft size={20} /> Return Home
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}
