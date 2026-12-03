import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AppLayout } from "@/components/layout/AppLayout";
import { DashboardPage } from "@/pages/DashboardPage";
import { LoginPage } from "@/pages/LoginPage";
import { PlaceholderPage } from "@/pages/PlaceholderPage";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    element: <ProtectedRoute />,
    children: [{
      element: <AppLayout />,
      children: [
        { path: "/dashboard", element: <DashboardPage /> },
        {
          element: <ProtectedRoute allowedRoles={["student", "instructor"]} />,
          children: [{ path: "/courses", element: <PlaceholderPage /> }],
        },
        {
          element: <ProtectedRoute allowedRoles={["admin"]} />,
          children: [{ path: "/people", element: <PlaceholderPage /> }],
        },
      ],
    }],
  },
  { path: "/", element: <Navigate to="/dashboard" replace /> },
  { path: "*", element: <Navigate to="/" replace /> },
]);
