import { Link } from "react-router";
import { Users, GraduationCap, Activity, FileText, Settings, LogOut, TrendingUp } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const summaryStats = [
  { title: "Total Students", value: "1,247", change: "+23 this month", color: "bg-[#4CAF50]", icon: GraduationCap },
  { title: "Total Teachers", value: "87", change: "+2 this month", color: "bg-[#2196F3]", icon: Users },
  { title: "Active Users Today", value: "342", change: "+15% from yesterday", color: "bg-[#FF9800]", icon: Activity },
  { title: "Pending Reports", value: "12", change: "3 due today", color: "bg-[#f44336]", icon: FileText },
];

const loginActivityData = [
  { date: "Mar 10", logins: 245, id: "day1" },
  { date: "Mar 11", logins: 298, id: "day2" },
  { date: "Mar 12", logins: 310, id: "day3" },
  { date: "Mar 13", logins: 275, id: "day4" },
  { date: "Mar 14", logins: 320, id: "day5" },
  { date: "Mar 15", logins: 295, id: "day6" },
  { date: "Mar 16", logins: 315, id: "day7" },
  { date: "Mar 17", logins: 342, id: "day8" },
];

const sidebarItems = [
  { name: "Dashboard", icon: Activity, link: "/admin", active: true },
  { name: "Students", icon: GraduationCap, link: "/admin/students" },
  { name: "Teachers", icon: Users, link: "/admin/teachers" },
  { name: "Activity Logs", icon: FileText, link: "/admin/activity-log" },
  { name: "Reports", icon: TrendingUp, link: "/admin/reports" },
  { name: "Settings", icon: Settings, link: "/admin/settings" },
];

export function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#2A4F6E] text-white flex flex-col">
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center gap-2">
            <Activity className="size-6" />
            <span className="text-lg font-semibold">Admin Portal</span>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {sidebarItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link key={index} to={item.link}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-white hover:bg-white/20 ${
                      item.active ? "bg-white/20" : ""
                    }`}
                  >
                    <Icon className="size-5 mr-3" />
                    {item.name}
                  </Button>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-white/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 bg-white/20 rounded-full flex items-center justify-center">
              <Users className="size-5" />
            </div>
            <div>
              <p className="font-medium">Admin User</p>
              <p className="text-xs text-white/70">admin@school.com</p>
            </div>
          </div>
          <Link to="/login">
            <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/20">
              <LogOut className="size-4 mr-3" />
              Logout
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <header className="bg-white border-b px-8 py-4">
          <h1 className="text-3xl text-[#2A4F6E]">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
        </header>

        <div className="p-8">
          {/* Summary Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {summaryStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-3xl font-semibold text-[#2A4F6E]">{stat.value}</p>
                    </div>
                    <div className={`p-3 ${stat.color} rounded-full`}>
                      <Icon className="size-6 text-white" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">{stat.change}</p>
                </Card>
              );
            })}
          </div>

          {/* Login Activity Chart */}
          <Card className="p-6 mb-8">
            <h2 className="text-2xl text-[#2A4F6E] mb-6">Login Activity (Last 7 Days)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={loginActivityData}>
                <defs>
                  <linearGradient id="colorLogins" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2A4F6E" stopOpacity={0.8} key="start" />
                    <stop offset="95%" stopColor="#2A4F6E" stopOpacity={0} key="end" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="logins"
                  stroke="#2A4F6E"
                  fillOpacity={1}
                  fill="url(#colorLogins)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6">
            <Link to="/admin/students">
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-[#4CAF50]">
                <GraduationCap className="size-10 text-[#4CAF50] mb-3" />
                <h3 className="text-xl text-[#2A4F6E] mb-2">Manage Students</h3>
                <p className="text-sm text-gray-600">Add, edit, or remove student records</p>
              </Card>
            </Link>

            <Link to="/admin/teachers">
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-[#4CAF50]">
                <Users className="size-10 text-[#2196F3] mb-3" />
                <h3 className="text-xl text-[#2A4F6E] mb-2">Manage Teachers</h3>
                <p className="text-sm text-gray-600">Oversee teacher assignments and classes</p>
              </Card>
            </Link>

            <Link to="/admin/activity-log">
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-[#4CAF50]">
                <FileText className="size-10 text-[#FF9800] mb-3" />
                <h3 className="text-xl text-[#2A4F6E] mb-2">Activity Logs</h3>
                <p className="text-sm text-gray-600">Monitor all system activities</p>
              </Card>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}