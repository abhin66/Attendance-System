import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import GenerateQR from "./pages/GenerateQR";
import ScanQR from "./pages/ScanQR";
import AttendanceRecords from "./pages/AttendanceRecords";
import NotFound from "./pages/NotFound";
import { getUser } from "./lib/auth";

const queryClient = new QueryClient();

function AdminRoute({ children }: { children: React.ReactNode }) {
  const user = getUser();
  if (!user || user.role !== "admin") return <Navigate to="/" replace />;
  return <>{children}</>;
}

function FacultyRoute({ children }: { children: React.ReactNode }) {
  const user = getUser();
  if (!user || user.role !== "faculty") return <Navigate to="/" replace />;
  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/generate-qr" element={<AdminRoute><GenerateQR /></AdminRoute>} />
          <Route path="/admin/attendance" element={<AdminRoute><AttendanceRecords /></AdminRoute>} />
          <Route path="/scan" element={<FacultyRoute><ScanQR /></FacultyRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
