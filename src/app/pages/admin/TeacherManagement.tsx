import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Plus, Search, Edit, Trash2 } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

const mockTeachers = [
  { 
    id: 1, 
    name: "Mrs. Anderson", 
    email: "anderson@school.com", 
    subjects: ["Mathematics", "Science"], 
    classes: ["Grade 5A", "Grade 5B"],
    status: "Active"
  },
  { 
    id: 2, 
    name: "Mr. Thompson", 
    email: "thompson@school.com", 
    subjects: ["Science", "Physics"], 
    classes: ["Grade 6A"],
    status: "Active"
  },
  { 
    id: 3, 
    name: "Ms. Davis", 
    email: "davis@school.com", 
    subjects: ["English", "Literature"], 
    classes: ["Grade 5A", "Grade 6A"],
    status: "Active"
  },
  { 
    id: 4, 
    name: "Mr. Wilson", 
    email: "wilson@school.com", 
    subjects: ["History", "Geography"], 
    classes: ["Grade 5B", "Grade 6B"],
    status: "Active"
  },
  { 
    id: 5, 
    name: "Mrs. Brown", 
    email: "brown@school.com", 
    subjects: ["Art", "Music"], 
    classes: ["All Grades"],
    status: "Active"
  },
  { 
    id: 6, 
    name: "Mr. Garcia", 
    email: "garcia@school.com", 
    subjects: ["Physical Education"], 
    classes: ["All Grades"],
    status: "On Leave"
  },
];

export function TeacherManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredTeachers = mockTeachers.filter((teacher) =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
    teacher.classes.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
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
          <h1 className="text-3xl text-[#2A4F6E]">Teacher Management</h1>
          <p className="text-gray-600">Manage teacher assignments and information</p>
        </header>

        <div className="p-8">
          <Card className="p-6">
            {/* Actions Bar */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-3 size-4 text-gray-400" />
                  <Input
                    placeholder="Search teachers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-[#4CAF50] hover:bg-[#45a049]">
                    <Plus className="size-4 mr-2" />
                    Add New Teacher
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Add New Teacher</DialogTitle>
                    <DialogDescription>
                      Enter the teacher's information and assignments.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="teacher-name">Teacher Name</Label>
                      <Input id="teacher-name" placeholder="Enter full name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="teacher-email">Email</Label>
                      <Input id="teacher-email" type="email" placeholder="teacher@school.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subjects">Subjects</Label>
                      <Input id="subjects" placeholder="e.g., Mathematics, Science" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="assigned-classes">Assigned Classes</Label>
                      <Select>
                        <SelectTrigger id="assigned-classes">
                          <SelectValue placeholder="Select classes" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5a">Grade 5A</SelectItem>
                          <SelectItem value="5b">Grade 5B</SelectItem>
                          <SelectItem value="6a">Grade 6A</SelectItem>
                          <SelectItem value="6b">Grade 6B</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button className="bg-[#4CAF50] hover:bg-[#45a049]">
                      Add Teacher
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="p-4 bg-gradient-to-br from-[#4CAF50]/10 to-[#4CAF50]/5">
                <p className="text-sm text-gray-600 mb-1">Total Teachers</p>
                <p className="text-3xl font-semibold text-[#4CAF50]">{mockTeachers.length}</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-[#2196F3]/10 to-[#2196F3]/5">
                <p className="text-sm text-gray-600 mb-1">Active Teachers</p>
                <p className="text-3xl font-semibold text-[#2196F3]">
                  {mockTeachers.filter(t => t.status === "Active").length}
                </p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-[#FF9800]/10 to-[#FF9800]/5">
                <p className="text-sm text-gray-600 mb-1">New This Year</p>
                <p className="text-3xl font-semibold text-[#FF9800]">8</p>
              </Card>
            </div>

            {/* Teachers Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#2A4F6E]">
                    <TableHead className="text-white">Name</TableHead>
                    <TableHead className="text-white">Email</TableHead>
                    <TableHead className="text-white">Subjects</TableHead>
                    <TableHead className="text-white">Assigned Classes</TableHead>
                    <TableHead className="text-white">Status</TableHead>
                    <TableHead className="text-white text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTeachers.map((teacher) => (
                    <TableRow key={teacher.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium">{teacher.name}</TableCell>
                      <TableCell className="text-gray-600">{teacher.email}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {teacher.subjects.map((subject, idx) => (
                            <Badge key={idx} variant="secondary" className="bg-[#4CAF50]/10 text-[#4CAF50]">
                              {subject}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {teacher.classes.map((cls, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {cls}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={
                            teacher.status === "Active" 
                              ? "bg-green-100 text-green-700" 
                              : "bg-yellow-100 text-yellow-700"
                          }
                        >
                          {teacher.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
                            <Edit className="size-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50">
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
