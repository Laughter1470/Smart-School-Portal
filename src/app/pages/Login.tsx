import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router";
import { GraduationCap, Mail, Lock, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get("role") || "parent";
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (role: string) => {
    // Mock login - navigate to respective dashboard
    switch (role) {
      case "admin":
        navigate("/admin");
        break;
      case "teacher":
        navigate("/teacher");
        break;
      case "parent":
        navigate("/parent");
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2A4F6E] to-[#1a3a52] flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 bg-white">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-[#2A4F6E] rounded-full mb-4">
            <GraduationCap className="size-10 text-white" />
          </div>
          <h1 className="text-3xl text-[#2A4F6E] mb-2">Welcome Back</h1>
          <p className="text-gray-600 text-center">Sign in to access your portal</p>
        </div>

        <Tabs defaultValue={defaultRole} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="admin">Admin</TabsTrigger>
            <TabsTrigger value="teacher">Teacher</TabsTrigger>
            <TabsTrigger value="parent">Parent</TabsTrigger>
          </TabsList>

          {["admin", "teacher", "parent"].map((role) => (
            <TabsContent key={role} value={role} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 size-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 size-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <a href="#" className="text-sm text-[#2A4F6E] hover:underline">
                  Forgot Password?
                </a>
              </div>

              <Button
                className={`w-full ${
                  role === "admin"
                    ? "bg-[#2A4F6E] hover:bg-[#1a3a52]"
                    : role === "teacher"
                    ? "bg-[#4CAF50] hover:bg-[#45a049]"
                    : "bg-[#FF9800] hover:bg-[#e68900]"
                }`}
                onClick={() => handleLogin(role)}
              >
                Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
              </Button>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-gray-600 hover:text-[#2A4F6E]">
            <ArrowLeft className="inline-block mr-1 size-4" />
            Back to Home
          </Link>
        </div>
      </Card>
    </div>
  );
}