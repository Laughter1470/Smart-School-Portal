import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Search, Filter, Download } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";

const mockActivityLogs = [
  {
    id: 1,
    timestamp: "2026-03-17 14:35:22",
    user: "Mrs. Anderson",
    role: "Teacher",
    action: "Uploaded results for Grade 5A - Mathematics",
    ip: "192.168.1.45",
  },
  {
    id: 2,
    timestamp: "2026-03-17 14:20:15",
    user: "Sarah Johnson",
    role: "Parent",
    action: "Viewed child's report card (Emma Johnson)",
    ip: "192.168.1.102",
  },
  {
    id: 3,
    timestamp: "2026-03-17 13:45:30",
    user: "Admin User",
    role: "Admin",
    action: "Added new student: John Smith - Grade 6B",
    ip: "192.168.1.10",
  },
  {
    id: 4,
    timestamp: "2026-03-17 12:10:05",
    user: "Mr. Thompson",
    role: "Teacher",
    action: "Recorded attendance for Grade 5A",
    ip: "192.168.1.47",
  },
  {
    id: 5,
    timestamp: "2026-03-17 11:30:45",
    user: "Mrs. Davis",
    role: "Teacher",
    action: "Added performance note for James Wilson",
    ip: "192.168.1.48",
  },
  {
    id: 6,
    timestamp: "2026-03-17 10:55:12",
    user: "Michael Brown",
    role: "Parent",
    action: "Downloaded term report card",
    ip: "192.168.1.115",
  },
  {
    id: 7,
    timestamp: "2026-03-17 10:20:33",
    user: "Admin User",
    role: "Admin",
    action: "Modified teacher assignment for Grade 4A",
    ip: "192.168.1.10",
  },
  {
    id: 8,
    timestamp: "2026-03-17 09:45:18",
    user: "Mrs. Anderson",
    role: "Teacher",
    action: "Uploaded Science worksheet for Grade 5A",
    ip: "192.168.1.45",
  },
  {
    id: 9,
    timestamp: "2026-03-17 09:15:55",
    user: "Jennifer Smith",
    role: "Parent",
    action: "Sent message to teacher",
    ip: "192.168.1.120",
  },
  {
    id: 10,
    timestamp: "2026-03-17 08:30:00",
    user: "Admin User",
    role: "Admin",
    action: "System backup completed successfully",
    ip: "192.168.1.10",
  },
];

export function ActivityLog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredLogs = mockActivityLogs.filter((log) => {
    const matchesSearch =
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || log.role.toLowerCase() === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleBadgeColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "admin":
        return "bg-[#2A4F6E] text-white";
      case "teacher":
        return "bg-[#4CAF50] text-white";
      case "parent":
        return "bg-[#FF9800] text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Simplified for activity log */}
      <aside className="w-64 bg-[#2A4F6E] text-white p-4">
        <Link to="/admin">
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/20 mb-4">
            <ArrowLeft className="size-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <header className="bg-white border-b px-8 py-4">
          <h1 className="text-3xl text-[#2A4F6E]">Activity Logs</h1>
          <p className="text-gray-600">Complete accountability and monitoring of all system activities</p>
        </header>

        <div className="p-8">
          <Card className="p-6">
            {/* Filters */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex-1 min-w-[300px]">
                <div className="relative">
                  <Search className="absolute left-3 top-3 size-4 text-gray-400" />
                  <Input
                    placeholder="Search by user or action..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="size-4 mr-2" />
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="teacher">Teacher</SelectItem>
                  <SelectItem value="parent">Parent</SelectItem>
                </SelectContent>
              </Select>

              <Button className="bg-[#4CAF50] hover:bg-[#45a049]">
                <Download className="size-4 mr-2" />
                Export Logs
              </Button>
            </div>

            {/* Results Count */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Showing {filteredLogs.length} of {mockActivityLogs.length} activities
              </p>
            </div>

            {/* Activity Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#2A4F6E]">
                    <TableHead className="text-white">Timestamp</TableHead>
                    <TableHead className="text-white">User</TableHead>
                    <TableHead className="text-white">Role</TableHead>
                    <TableHead className="text-white">Action</TableHead>
                    <TableHead className="text-white">IP Address</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map((log) => (
                      <TableRow key={log.id} className="hover:bg-gray-50">
                        <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                        <TableCell className="font-medium">{log.user}</TableCell>
                        <TableCell>
                          <Badge className={getRoleBadgeColor(log.role)}>{log.role}</Badge>
                        </TableCell>
                        <TableCell className="text-gray-700">{log.action}</TableCell>
                        <TableCell className="font-mono text-sm text-gray-600">{log.ip}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                        No activities found matching your criteria
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Info Card */}
            <Card className="mt-6 p-4 bg-blue-50 border-l-4 border-[#2196F3]">
              <h4 className="font-semibold text-[#2196F3] mb-2">Activity Log Information</h4>
              <p className="text-sm text-gray-700">
                All user activities are logged with timestamps and IP addresses for complete
                transparency and accountability. Logs are retained for 12 months and can be exported
                for audit purposes.
              </p>
            </Card>
          </Card>
        </div>
      </div>
    </div>
  );
}
