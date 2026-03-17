import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Download } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

const mockTermResults = {
  "First Term": [
    { subject: "Mathematics", score: 85, grade: "A", comment: "Excellent problem-solving skills" },
    { subject: "English", score: 88, grade: "A", comment: "Great writing and comprehension" },
    { subject: "Science", score: 82, grade: "B+", comment: "Good understanding of concepts" },
    { subject: "History", score: 90, grade: "A", comment: "Outstanding knowledge and participation" },
    { subject: "Geography", score: 86, grade: "A", comment: "Very good map work" },
    { subject: "Art", score: 92, grade: "A", comment: "Exceptional creativity" },
  ],
  "Second Term": [
    { subject: "Mathematics", score: 88, grade: "A", comment: "Improved significantly in algebra" },
    { subject: "English", score: 92, grade: "A", comment: "Excellent progress in writing" },
    { subject: "Science", score: 85, grade: "B+", comment: "Strong practical skills" },
    { subject: "History", score: 90, grade: "A", comment: "Consistent excellence" },
    { subject: "Geography", score: 88, grade: "A", comment: "Great fieldwork participation" },
    { subject: "Art", score: 95, grade: "A", comment: "Remarkable artistic talent" },
  ],
  "Third Term": [
    { subject: "Mathematics", score: 90, grade: "A", comment: "Mastered all topics" },
    { subject: "English", score: 94, grade: "A", comment: "Outstanding literacy skills" },
    { subject: "Science", score: 88, grade: "A", comment: "Excellent lab work" },
    { subject: "History", score: 92, grade: "A", comment: "Comprehensive understanding" },
    { subject: "Geography", score: 90, grade: "A", comment: "Excellent progress" },
    { subject: "Art", score: 96, grade: "A", comment: "Truly exceptional work" },
  ],
};

export function TermResults() {
  const { childId } = useParams();
  const [selectedTerm, setSelectedTerm] = useState("Second Term");

  const calculateAverage = (results: typeof mockTermResults["First Term"]) => {
    const total = results.reduce((sum, r) => sum + r.score, 0);
    return (total / results.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-[#2A4F6E] text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to={`/parent/child/${childId}`}>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <ArrowLeft className="size-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl">Academic Results</h1>
              <p className="text-sm text-white/80">Emma Johnson - Grade 5A</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Card className="p-6">
          <Tabs defaultValue="Second Term" onValueChange={setSelectedTerm}>
            <div className="flex items-center justify-between mb-6">
              <TabsList>
                <TabsTrigger value="First Term">First Term</TabsTrigger>
                <TabsTrigger value="Second Term">Second Term</TabsTrigger>
                <TabsTrigger value="Third Term">Third Term</TabsTrigger>
              </TabsList>
              <Button className="bg-[#FF9800] hover:bg-[#e68900]">
                <Download className="size-4 mr-2" />
                Download Report Card
              </Button>
            </div>

            {Object.entries(mockTermResults).map(([term, results]) => (
              <TabsContent key={term} value={term} className="space-y-6">
                {/* Summary Card */}
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <Card className="p-4 bg-gradient-to-br from-[#4CAF50]/10 to-[#4CAF50]/5">
                    <p className="text-sm text-gray-600 mb-1">Average Score</p>
                    <p className="text-3xl font-semibold text-[#4CAF50]">{calculateAverage(results)}%</p>
                  </Card>
                  <Card className="p-4 bg-gradient-to-br from-[#2A4F6E]/10 to-[#2A4F6E]/5">
                    <p className="text-sm text-gray-600 mb-1">Total Subjects</p>
                    <p className="text-3xl font-semibold text-[#2A4F6E]">{results.length}</p>
                  </Card>
                  <Card className="p-4 bg-gradient-to-br from-[#FF9800]/10 to-[#FF9800]/5">
                    <p className="text-sm text-gray-600 mb-1">Class Rank</p>
                    <p className="text-3xl font-semibold text-[#FF9800]">3rd</p>
                    <p className="text-xs text-gray-500">out of 30 students</p>
                  </Card>
                </div>

                {/* Results Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#2A4F6E]">
                        <TableHead className="text-white">Subject</TableHead>
                        <TableHead className="text-white text-center">Score</TableHead>
                        <TableHead className="text-white text-center">Grade</TableHead>
                        <TableHead className="text-white">Teacher's Comment</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {results.map((result, index) => (
                        <TableRow key={index} className="hover:bg-gray-50">
                          <TableCell className="font-medium">{result.subject}</TableCell>
                          <TableCell className="text-center">
                            <span className="text-lg font-semibold text-[#2A4F6E]">{result.score}%</span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span className="px-3 py-1 bg-[#4CAF50] text-white rounded-full text-sm font-medium">
                              {result.grade}
                            </span>
                          </TableCell>
                          <TableCell className="text-gray-600">{result.comment}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Overall Comment */}
                <Card className="p-6 bg-blue-50 border-l-4 border-[#2A4F6E]">
                  <h3 className="font-semibold text-[#2A4F6E] mb-2">Overall Assessment</h3>
                  <p className="text-gray-700">
                    Emma has shown exceptional academic performance this term. She demonstrates
                    excellent understanding across all subjects and actively participates in class
                    discussions. Her commitment to learning is commendable. Keep up the great work!
                  </p>
                  <p className="text-sm text-gray-600 mt-3">- Mrs. Patricia Anderson, Class Teacher</p>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
