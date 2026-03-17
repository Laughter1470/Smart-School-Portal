import { Link, useParams } from "react-router";
import { ArrowLeft, Calendar, MessageCircle, Download, BookOpen, TrendingUp } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";

const mockChildData = {
  "1": {
    name: "Emma Johnson",
    class: "Grade 5A",
    photo: "👧",
    attendance: 95,
    term: "Second Term 2025/2026",
    recentResults: [
      { subject: "Mathematics", score: 88, grade: "A" },
      { subject: "English", score: 92, grade: "A" },
      { subject: "Science", score: 85, grade: "B+" },
      { subject: "History", score: 90, grade: "A" },
    ],
    recentNotes: [
      {
        date: "March 15, 2026",
        teacher: "Mrs. Anderson",
        subject: "Mathematics",
        note: "Excelling in algebra! Shows great problem-solving skills.",
      },
      {
        date: "March 10, 2026",
        teacher: "Mr. Thompson",
        subject: "Science",
        note: "Great participation in lab experiments.",
      },
    ],
  },
};

export function ChildOverview() {
  const { childId } = useParams();
  const child = mockChildData[childId as keyof typeof mockChildData];

  if (!child) {
    return <div>Child not found</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-[#2A4F6E] text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/parent">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <ArrowLeft className="size-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{child.photo}</span>
              <div>
                <h1 className="text-xl">{child.name}</h1>
                <p className="text-sm text-white/80">{child.class}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-gray-600">Attendance Rate</h3>
              <TrendingUp className="size-5 text-[#4CAF50]" />
            </div>
            <div className="flex items-end gap-4">
              <div className="relative size-32">
                <svg className="size-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#E5E7EB"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#4CAF50"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - child.attendance / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-semibold text-[#4CAF50]">{child.attendance}%</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Excellent attendance!</p>
                <p className="text-xs text-gray-500">190 days present out of 200</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-gray-600">Current Term</h3>
              <Calendar className="size-5 text-[#2A4F6E]" />
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-2xl font-semibold text-[#2A4F6E]">{child.term}</p>
                <p className="text-sm text-gray-600 mt-1">In Progress</p>
              </div>
              <Progress value={60} className="h-2" />
              <p className="text-xs text-gray-500">Term ends on June 30, 2026</p>
            </div>
          </Card>
        </div>

        {/* Recent Results */}
        <Card className="p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl text-[#2A4F6E]">Recent Results</h2>
            <Link to={`/parent/child/${childId}/results`}>
              <Button variant="outline" className="text-[#2A4F6E]">
                View All
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {child.recentResults.map((result, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <BookOpen className="size-5 text-[#2A4F6E]" />
                  <span className="font-medium">{result.subject}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-semibold text-[#2A4F6E]">{result.score}%</span>
                  <span className="px-3 py-1 bg-[#4CAF50] text-white rounded-full text-sm">
                    {result.grade}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Latest Notes */}
        <Card className="p-6 mb-6">
          <h2 className="text-2xl text-[#2A4F6E] mb-4">Latest Teacher Notes</h2>
          <div className="space-y-4">
            {child.recentNotes.map((note, index) => (
              <div key={index} className="p-4 bg-blue-50 border-l-4 border-[#2A4F6E] rounded">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-[#2A4F6E]">{note.subject}</span>
                  <span className="text-sm text-gray-600">{note.date}</span>
                </div>
                <p className="text-gray-700 mb-1">{note.note}</p>
                <p className="text-sm text-gray-500">- {note.teacher}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4">
          <Link to={`/parent/child/${childId}/results`}>
            <Button className="w-full bg-[#2A4F6E] hover:bg-[#1a3a52] h-20 text-lg">
              <Calendar className="size-5 mr-2" />
              View Timetable
            </Button>
          </Link>
          <Link to="/parent/messages">
            <Button className="w-full bg-[#4CAF50] hover:bg-[#45a049] h-20 text-lg">
              <MessageCircle className="size-5 mr-2" />
              Message Teacher
            </Button>
          </Link>
          <Button className="w-full bg-[#FF9800] hover:bg-[#e68900] h-20 text-lg">
            <Download className="size-5 mr-2" />
            Download Reports
          </Button>
        </div>
      </div>
    </div>
  );
}
