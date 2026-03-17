import { Link } from "react-router";
import { User, ArrowRight, LogOut, GraduationCap } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const mockChildren = [
  {
    id: "1",
    name: "Emma Johnson",
    class: "Grade 5A",
    photo: "👧",
    attendance: 95,
  },
  {
    id: "2",
    name: "James Johnson",
    class: "Grade 3B",
    photo: "👦",
    attendance: 92,
  },
];

export function ParentDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-[#2A4F6E] text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-6" />
              <span className="text-lg">Parent Portal</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <User className="size-5" />
                <span>Sarah Johnson</span>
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
          <h1 className="text-4xl text-[#2A4F6E] mb-2">Welcome Back, Sarah!</h1>
          <p className="text-gray-600">Select a child to view their progress</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          {mockChildren.map((child) => (
            <Card key={child.id} className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-[#4CAF50]">
              <div className="flex items-start gap-4">
                <div className="text-6xl bg-gradient-to-br from-[#4CAF50]/20 to-[#2A4F6E]/20 p-4 rounded-full">
                  {child.photo}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl text-[#2A4F6E] mb-1">{child.name}</h3>
                  <p className="text-gray-600 mb-3">{child.class}</p>
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-600">Attendance</span>
                      <span className="text-sm font-medium text-[#4CAF50]">{child.attendance}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#4CAF50] rounded-full"
                        style={{ width: `${child.attendance}%` }}
                      />
                    </div>
                  </div>
                  <Link to={`/parent/child/${child.id}`}>
                    <Button className="w-full bg-[#FF9800] hover:bg-[#e68900]">
                      View Progress
                      <ArrowRight className="size-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
