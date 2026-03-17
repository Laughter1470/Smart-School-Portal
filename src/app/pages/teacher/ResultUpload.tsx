import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Upload, Save } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

const mockStudents = [
  { id: 1, name: "Emma Johnson", rollNo: "5A-001" },
  { id: 2, name: "James Wilson", rollNo: "5A-002" },
  { id: 3, name: "Olivia Brown", rollNo: "5A-003" },
  { id: 4, name: "Noah Davis", rollNo: "5A-004" },
  { id: 5, name: "Sophia Miller", rollNo: "5A-005" },
  { id: 6, name: "Liam Garcia", rollNo: "5A-006" },
];

export function ResultUpload() {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedTerm, setSelectedTerm] = useState("");
  const [uploadMethod, setUploadMethod] = useState("digital");
  const [scores, setScores] = useState<{ [key: number]: string }>({});

  const handleScoreChange = (studentId: number, value: string) => {
    setScores({ ...scores, [studentId]: value });
  };

  const handleSave = () => {
    // Mock save functionality
    alert("Results saved successfully!");
  };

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
            <h1 className="text-xl">Upload Results</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Card className="p-6">
          {/* Selection Form */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="space-y-2">
              <Label>Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5a">Grade 5A</SelectItem>
                  <SelectItem value="5b">Grade 5B</SelectItem>
                  <SelectItem value="6a">Grade 6A</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Subject</Label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="math">Mathematics</SelectItem>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="science">Science</SelectItem>
                  <SelectItem value="history">History</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Term</Label>
              <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                <SelectTrigger>
                  <SelectValue placeholder="Select term" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="term1">First Term</SelectItem>
                  <SelectItem value="term2">Second Term</SelectItem>
                  <SelectItem value="term3">Third Term</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Upload Method Tabs */}
          <Tabs value={uploadMethod} onValueChange={setUploadMethod}>
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="digital">Digital Entry</TabsTrigger>
              <TabsTrigger value="bulk">Bulk Upload (PDF)</TabsTrigger>
            </TabsList>

            {/* Digital Entry */}
            <TabsContent value="digital">
              <Card className="p-4">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-[#2A4F6E] mb-2">
                    Enter Scores for Grade 5A - Mathematics
                  </h3>
                  <p className="text-sm text-gray-600">Enter scores out of 100</p>
                </div>

                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#4CAF50]">
                        <TableHead className="text-white">Roll No.</TableHead>
                        <TableHead className="text-white">Student Name</TableHead>
                        <TableHead className="text-white">Score (out of 100)</TableHead>
                        <TableHead className="text-white">Grade</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockStudents.map((student) => {
                        const score = parseInt(scores[student.id] || "0");
                        const grade =
                          score >= 90
                            ? "A"
                            : score >= 80
                            ? "B+"
                            : score >= 70
                            ? "B"
                            : score >= 60
                            ? "C"
                            : score > 0
                            ? "D"
                            : "-";

                        return (
                          <TableRow key={student.id}>
                            <TableCell className="font-medium">{student.rollNo}</TableCell>
                            <TableCell>{student.name}</TableCell>
                            <TableCell>
                              <Input
                                type="number"
                                min="0"
                                max="100"
                                placeholder="Enter score"
                                value={scores[student.id] || ""}
                                onChange={(e) => handleScoreChange(student.id, e.target.value)}
                                className="w-32"
                              />
                            </TableCell>
                            <TableCell>
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                  grade === "A"
                                    ? "bg-[#4CAF50] text-white"
                                    : grade === "B+" || grade === "B"
                                    ? "bg-blue-500 text-white"
                                    : grade === "C"
                                    ? "bg-yellow-500 text-white"
                                    : "bg-gray-300 text-gray-700"
                                }`}
                              >
                                {grade}
                              </span>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex justify-end mt-6">
                  <Button onClick={handleSave} className="bg-[#4CAF50] hover:bg-[#45a049]">
                    <Save className="size-4 mr-2" />
                    Save Results
                  </Button>
                </div>
              </Card>
            </TabsContent>

            {/* Bulk Upload */}
            <TabsContent value="bulk">
              <Card className="p-8">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-[#4CAF50] transition-colors cursor-pointer">
                  <Upload className="size-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-semibold text-[#2A4F6E] mb-2">
                    Upload PDF Result File
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Drag and drop your PDF file here, or click to browse
                  </p>
                  <Button className="bg-[#4CAF50] hover:bg-[#45a049]">
                    Select PDF File
                  </Button>
                  <p className="text-xs text-gray-500 mt-4">
                    Supported format: PDF (Max size: 10MB)
                  </p>
                </div>

                <div className="mt-6 p-4 bg-blue-50 border-l-4 border-[#2196F3] rounded">
                  <h4 className="font-semibold text-[#2196F3] mb-2">Upload Guidelines:</h4>
                  <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                    <li>Ensure all student names and scores are clearly visible</li>
                    <li>PDF should contain class, subject, and term information</li>
                    <li>Maximum file size: 10MB</li>
                    <li>Results will be processed and verified before publishing</li>
                  </ul>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
