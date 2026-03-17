import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Save, CheckCircle, XCircle, Clock } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

const mockStudents = [
  { id: 1, name: "Emma Johnson", rollNo: "5A-001", photo: "👧" },
  { id: 2, name: "James Wilson", rollNo: "5A-002", photo: "👦" },
  { id: 3, name: "Olivia Brown", rollNo: "5A-003", photo: "👧" },
  { id: 4, name: "Noah Davis", rollNo: "5A-004", photo: "👦" },
  { id: 5, name: "Sophia Miller", rollNo: "5A-005", photo: "👧" },
  { id: 6, name: "Liam Garcia", rollNo: "5A-006", photo: "👦" },
  { id: 7, name: "Ava Martinez", rollNo: "5A-007", photo: "👧" },
  { id: 8, name: "William Anderson", rollNo: "5A-008", photo: "👦" },
  { id: 9, name: "Isabella Taylor", rollNo: "5A-009", photo: "👧" },
  { id: 10, name: "Lucas Thomas", rollNo: "5A-010", photo: "👦" },
];

type AttendanceStatus = "present" | "absent" | "late" | null;

export function AttendanceRecording() {
  const [selectedClass, setSelectedClass] = useState("5a");
  const [attendance, setAttendance] = useState<{ [key: number]: AttendanceStatus }>({});

  const handleAttendanceChange = (studentId: number, status: AttendanceStatus) => {
    setAttendance({ ...attendance, [studentId]: status });
  };

  const handleSubmit = () => {
    const presentCount = Object.values(attendance).filter((s) => s === "present").length;
    const absentCount = Object.values(attendance).filter((s) => s === "absent").length;
    const lateCount = Object.values(attendance).filter((s) => s === "late").length;

    alert(
      `Attendance Recorded!\nPresent: ${presentCount}\nAbsent: ${absentCount}\nLate: ${lateCount}`
    );
  };

  const getStatusStats = () => {
    const present = Object.values(attendance).filter((s) => s === "present").length;
    const absent = Object.values(attendance).filter((s) => s === "absent").length;
    const late = Object.values(attendance).filter((s) => s === "late").length;
    return { present, absent, late };
  };

  const stats = getStatusStats();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-[#4CAF50] text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/teacher">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <ArrowLeft className="size-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl">Record Attendance</h1>
              <p className="text-sm text-white/80">Tuesday, March 17, 2026</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Card className="p-6">
          {/* Class Selection */}
          <div className="mb-6">
            <Label>Select Class</Label>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Select class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5a">Grade 5A</SelectItem>
                <SelectItem value="5b">Grade 5B</SelectItem>
                <SelectItem value="6a">Grade 6A</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Present</p>
                  <p className="text-3xl font-semibold text-green-600">{stats.present}</p>
                </div>
                <CheckCircle className="size-10 text-green-600" />
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-red-50 to-red-100 border-red-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Absent</p>
                  <p className="text-3xl font-semibold text-red-600">{stats.absent}</p>
                </div>
                <XCircle className="size-10 text-red-600" />
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Late</p>
                  <p className="text-3xl font-semibold text-yellow-600">{stats.late}</p>
                </div>
                <Clock className="size-10 text-yellow-600" />
              </div>
            </Card>
          </div>

          {/* Student List */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-[#2A4F6E] mb-4">
              Grade 5A Students ({mockStudents.length} total)
            </h3>

            {mockStudents.map((student) => (
              <Card
                key={student.id}
                className={`p-4 transition-all ${
                  attendance[student.id] === "present"
                    ? "bg-green-50 border-green-300"
                    : attendance[student.id] === "absent"
                    ? "bg-red-50 border-red-300"
                    : attendance[student.id] === "late"
                    ? "bg-yellow-50 border-yellow-300"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{student.photo}</div>
                    <div>
                      <h4 className="font-semibold text-[#2A4F6E]">{student.name}</h4>
                      <p className="text-sm text-gray-600">{student.rollNo}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleAttendanceChange(student.id, "present")}
                      className={`${
                        attendance[student.id] === "present"
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-green-100 text-green-700 hover:bg-green-200"
                      }`}
                      size="sm"
                    >
                      <CheckCircle className="size-4 mr-1" />
                      Present
                    </Button>

                    <Button
                      onClick={() => handleAttendanceChange(student.id, "absent")}
                      className={`${
                        attendance[student.id] === "absent"
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-red-100 text-red-700 hover:bg-red-200"
                      }`}
                      size="sm"
                    >
                      <XCircle className="size-4 mr-1" />
                      Absent
                    </Button>

                    <Button
                      onClick={() => handleAttendanceChange(student.id, "late")}
                      className={`${
                        attendance[student.id] === "late"
                          ? "bg-yellow-600 hover:bg-yellow-700"
                          : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                      }`}
                      size="sm"
                    >
                      <Clock className="size-4 mr-1" />
                      Late
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end mt-6">
            <Button
              onClick={handleSubmit}
              className="bg-[#4CAF50] hover:bg-[#45a049] px-8"
              size="lg"
            >
              <Save className="size-4 mr-2" />
              Submit Attendance
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
