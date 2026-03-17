import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { Login } from "./pages/Login";
import { ParentDashboard } from "./pages/parent/ParentDashboard";
import { ChildOverview } from "./pages/parent/ChildOverview";
import { TermResults } from "./pages/parent/TermResults";
import { ParentMessaging } from "./pages/parent/ParentMessaging";
import { TeacherDashboard } from "./pages/teacher/TeacherDashboard";
import { ResultUpload } from "./pages/teacher/ResultUpload";
import { AttendanceRecording } from "./pages/teacher/AttendanceRecording";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { ActivityLog } from "./pages/admin/ActivityLog";
import { StudentManagement } from "./pages/admin/StudentManagement";
import { TeacherManagement } from "./pages/admin/TeacherManagement";
import { NotFound } from "./pages/NotFound";
import { MarketingLayout } from "./pages/marketing/MarketingLayout";
import { Home } from "./pages/marketing/Home";
import { About } from "./pages/marketing/About";
import { Gallery } from "./pages/marketing/Gallery";
import { Hygiene } from "./pages/marketing/Hygiene";

export const router = createBrowserRouter([
  // Marketing Website Routes
  {
    path: "/",
    Component: MarketingLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "gallery",
        Component: Gallery,
      },
      {
        path: "hygiene",
        Component: Hygiene,
      },
    ],
  },
  // Smart Portal Routes
  {
    path: "/portal",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: Login,
  },
  // Parent Portal Routes
  {
    path: "/parent",
    Component: ParentDashboard,
  },
  {
    path: "/parent/child/:childId",
    Component: ChildOverview,
  },
  {
    path: "/parent/child/:childId/results",
    Component: TermResults,
  },
  {
    path: "/parent/messages",
    Component: ParentMessaging,
  },
  // Teacher Portal Routes
  {
    path: "/teacher",
    Component: TeacherDashboard,
  },
  {
    path: "/teacher/upload-results",
    Component: ResultUpload,
  },
  {
    path: "/teacher/attendance",
    Component: AttendanceRecording,
  },
  // Admin Portal Routes
  {
    path: "/admin",
    Component: AdminDashboard,
  },
  {
    path: "/admin/activity-log",
    Component: ActivityLog,
  },
  {
    path: "/admin/students",
    Component: StudentManagement,
  },
  {
    path: "/admin/teachers",
    Component: TeacherManagement,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);