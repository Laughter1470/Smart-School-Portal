import { Link } from "react-router";
import { GraduationCap, Users, BookOpen, Shield, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2A4F6E] to-[#1a3a52]">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <GraduationCap className="size-8" />
            <span className="text-xl font-semibold">SmartSchool Portal</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                <ArrowLeft className="size-4 mr-2" />
                Back to Website
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="bg-white text-[#2A4F6E] hover:bg-gray-100">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center text-white max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl mb-6">Smart School Management & Parent Engagement Portal</h1>
          <p className="text-xl opacity-90 mb-8">
            Empowering education through seamless communication, transparent results tracking, and efficient school management.
          </p>
          <Link to="/login">
            <Button size="lg" className="bg-[#4CAF50] hover:bg-[#45a049] text-white px-8 py-6 text-lg">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="p-8 bg-white/95 backdrop-blur hover:shadow-2xl transition-all cursor-pointer border-2 hover:border-[#4CAF50]">
            <Link to="/login?role=admin" className="block">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-4 bg-[#2A4F6E] rounded-full">
                  <Shield className="size-8 text-white" />
                </div>
                <h3 className="text-2xl text-[#2A4F6E]">Administrator</h3>
                <p className="text-gray-600">
                  Complete control over school management, user oversight, and activity monitoring
                </p>
                <Button className="mt-2 bg-[#2A4F6E] hover:bg-[#1a3a52]">
                  Admin Portal
                </Button>
              </div>
            </Link>
          </Card>

          <Card className="p-8 bg-white/95 backdrop-blur hover:shadow-2xl transition-all cursor-pointer border-2 hover:border-[#4CAF50]">
            <Link to="/login?role=teacher" className="block">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-4 bg-[#4CAF50] rounded-full">
                  <BookOpen className="size-8 text-white" />
                </div>
                <h3 className="text-2xl text-[#2A4F6E]">Teacher</h3>
                <p className="text-gray-600">
                  Upload results, track attendance, share materials, and communicate with parents
                </p>
                <Button className="mt-2 bg-[#4CAF50] hover:bg-[#45a049]">
                  Teacher Portal
                </Button>
              </div>
            </Link>
          </Card>

          <Card className="p-8 bg-white/95 backdrop-blur hover:shadow-2xl transition-all cursor-pointer border-2 hover:border-[#4CAF50]">
            <Link to="/login?role=parent" className="block">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-4 bg-[#FF9800] rounded-full">
                  <Users className="size-8 text-white" />
                </div>
                <h3 className="text-2xl text-[#2A4F6E]">Parent</h3>
                <p className="text-gray-600">
                  View your child's progress, download reports, and stay connected with teachers
                </p>
                <Button className="mt-2 bg-[#FF9800] hover:bg-[#e68900]">
                  Parent Portal
                </Button>
              </div>
            </Link>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-white/80 border-t border-white/20">
        <p>© 2026 SmartSchool Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}