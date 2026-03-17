import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Plus, Search, Edit, Trash2 } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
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

const mockStudents = [
  { id: 1, name: "Emma Johnson", rollNo: "5A-001", class: "Grade 5A", parent: "Sarah Johnson", email: "sarah.j@email.com" },
  { id: 2, name: "James Wilson", rollNo: "5A-002", class: "Grade 5A", parent: "Michael Wilson", email: "m.wilson@email.com" },
  { id: 3, name: "Olivia Brown", rollNo: "5A-003", class: "Grade 5A", parent: "Emily Brown", email: "emily.b@email.com" },
  { id: 4, name: "Noah Davis", rollNo: "5A-004", class: "Grade 5A", parent: "David Davis", email: "d.davis@email.com" },
  { id: 5, name: "Sophia Miller", rollNo: "5A-005", class: "Grade 5A", parent: "Lisa Miller", email: "lisa.m@email.com" },
  { id: 6, name: "Liam Garcia", rollNo: "6A-001", class: "Grade 6A", parent: "Carlos Garcia", email: "carlos.g@email.com" },
  { id: 7, name: "Ava Martinez", rollNo: "6A-002", class: "Grade 6A", parent: "Maria Martinez", email: "maria.m@email.com" },
  { id: 8, name: "William Anderson", rollNo: "6B-001", class: "Grade 6B", parent: "John Anderson", email: "j.anderson@email.com" },
];

export function StudentManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredStudents = mockStudents.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.class.toLowerCase().includes(searchQuery.toLowerCase())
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
          <h1 className="text-3xl text-[#2A4F6E]">Student Management</h1>
          <p className="text-gray-600">Manage all student records and information</p>
        </header>

        <div className="p-8">
          <Card className="p-6">
            {/* Actions Bar */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-3 size-4 text-gray-400" />
                  <Input
                    placeholder="Search students..."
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
                    Add New Student
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Add New Student</DialogTitle>
                    <DialogDescription>
                      Enter the student's information to create a new record.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="student-name">Student Name</Label>
                      <Input id="student-name" placeholder="Enter full name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="roll-no">Roll Number</Label>
                      <Input id="roll-no" placeholder="e.g., 5A-001" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="class">Class</Label>
                      <Select>
                        <SelectTrigger id="class">
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5a">Grade 5A</SelectItem>
                          <SelectItem value="5b">Grade 5B</SelectItem>
                          <SelectItem value="6a">Grade 6A</SelectItem>
                          <SelectItem value="6b">Grade 6B</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parent-name">Parent Name</Label>
                      <Input id="parent-name" placeholder="Enter parent's name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parent-email">Parent Email</Label>
                      <Input id="parent-email" type="email" placeholder="parent@email.com" />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button className="bg-[#4CAF50] hover:bg-[#45a049]">
                      Add Student
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="p-4 bg-gradient-to-br from-[#4CAF50]/10 to-[#4CAF50]/5">
                <p className="text-sm text-gray-600 mb-1">Total Students</p>
                <p className="text-3xl font-semibold text-[#4CAF50]">{mockStudents.length}</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-[#2196F3]/10 to-[#2196F3]/5">
                <p className="text-sm text-gray-600 mb-1">Active Classes</p>
                <p className="text-3xl font-semibold text-[#2196F3]">12</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-[#FF9800]/10 to-[#FF9800]/5">
                <p className="text-sm text-gray-600 mb-1">New This Month</p>
                <p className="text-3xl font-semibold text-[#FF9800]">23</p>
              </Card>
            </div>

            {/* Students Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#2A4F6E]">
                    <TableHead className="text-white">Roll No.</TableHead>
                    <TableHead className="text-white">Name</TableHead>
                    <TableHead className="text-white">Class</TableHead>
                    <TableHead className="text-white">Parent Assigned</TableHead>
                    <TableHead className="text-white">Contact Email</TableHead>
                    <TableHead className="text-white text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium">{student.rollNo}</TableCell>
                      <TableCell>{student.name}</TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell>{student.parent}</TableCell>
                      <TableCell className="text-gray-600">{student.email}</TableCell>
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
