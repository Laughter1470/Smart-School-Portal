import { Link } from "react-router";
import { Upload, Users, FileText, Cloud, MessageCircle, LogOut, GraduationCap, CheckSquare } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

const actionCards = [
  {
    title: "Upload Results",
    description: "Upload student results for the current term",
    icon: Upload,
    link: "/teacher/upload-results",
    color: "bg-[#4CAF50]",
  },
  {
    title: "Take Attendance",
    description: "Record student attendance for today",
    icon: CheckSquare,
    link: "/teacher/attendance",
    color: "bg-[#2196F3]",
  },
  {
    title: "Add Student Notes",
    description: "Add performance notes for students",
    icon: FileText,
    link: "/teacher/notes",
    color: "bg-[#FF9800]",
  },
  {
    title: "Upload Materials",
    description: "Share subject materials with students",
    icon: Cloud,
    link: "/teacher/materials",
    color: "bg-[#9C27B0]",
  },
];

const recentActivities = [
  { action: "Uploaded results for Grade 5A - Mathematics", date: "2 hours ago" },
  { action: "Recorded attendance for March 17", date: "Today, 9:00 AM" },
  { action: "Added note for Emma Johnson", date: "Yesterday" },
  { action: "Uploaded Science worksheet", date: "March 15" },
];

export function TeacherDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-[#4CAF50] text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-6" />
              <span className="text-lg">Teacher Portal</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Users className="size-5" />
                <span>Mrs. Anderson</span>
              </div>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                  <LogOut className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl text-[#2A4F6E] mb-2">Welcome, Mrs. Anderson!</h1>
          <p className="text-gray-600">Class Teacher - Grade 5A • Mathematics</p>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {actionCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Link key={index} to={card.link}>
                <Card className="p-6 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-[#4CAF50] h-full">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className={`p-4 ${card.color} rounded-full`}>
                      <Icon className="size-8 text-white" />
                    </div>
                    <h3 className="text-xl text-[#2A4F6E]">{card.title}</h3>
                    <p className="text-sm text-gray-600">{card.description}</p>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Messages */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl text-[#2A4F6E]">Messages</h2>
              <Badge className="bg-[#FF9800]">3 New</Badge>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">Sarah Johnson (Parent)</span>
                  <span className="text-xs text-gray-500">10:30 AM</span>
                </div>
                <p className="text-sm text-gray-600">Thank you for the update on Emma's progress...</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">Michael Brown (Parent)</span>
                  <span className="text-xs text-gray-500">Yesterday</span>
                </div>
                <p className="text-sm text-gray-600">When is the next parent-teacher meeting?</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">Admin Office</span>
                  <span className="text-xs text-gray-500">March 15</span>
                </div>
                <p className="text-sm text-gray-600">Reminder: Submit term 2 reports by Friday</p>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4 text-[#4CAF50] border-[#4CAF50]">
              <MessageCircle className="size-4 mr-2" />
              View All Messages
            </Button>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6">
            <h2 className="text-2xl text-[#2A4F6E] mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="size-2 bg-[#4CAF50] rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
