import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";


import DashboardLayout from "./layouts/DashboardLayout/DashboardLayout";
import StudentDashboard from "./pages/student/StudentDashboard";
import LandingPage from "./pages/LandingPage";

function PlaceholderPage({
  title,
}: {
  title: string;
}) {
  return <h1>{title}</h1>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<DashboardLayout />}>
        <Route
          path="/student/dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/student/cases"
          element={<PlaceholderPage title="My Cases" />}
        />

        <Route
          path="/student/cases/new"
          element={
            <PlaceholderPage title="Submit Request" />
          }
        />

        <Route
          path="/student/notifications"
          element={
            <PlaceholderPage title="Notifications" />
          }
        />

        <Route
          path="/staff/dashboard"
          element={
            <PlaceholderPage title="Staff Dashboard" />
          }
        />

        <Route
          path="/staff/cases"
          element={
            <PlaceholderPage title="Department Queue" />
          }
        />

        <Route
          path="/staff/assigned"
          element={
            <PlaceholderPage title="Assigned to Me" />
          }
        />

        <Route
          path="/staff/students"
          element={<PlaceholderPage title="Students" />}
        />

        <Route
          path="/staff/notifications"
          element={
            <PlaceholderPage title="Notifications" />
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <PlaceholderPage title="Admin Dashboard" />
          }
        />

        <Route
          path="/admin/cases"
          element={<PlaceholderPage title="All Cases" />}
        />

        <Route
          path="/admin/users"
          element={<PlaceholderPage title="Users" />}
        />

        <Route
          path="/admin/departments"
          element={
            <PlaceholderPage title="Departments" />
          }
        />

        <Route
          path="/admin/reports"
          element={<PlaceholderPage title="Reports" />}
        />

        <Route
          path="/admin/notifications"
          element={
            <PlaceholderPage title="Notifications" />
          }
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}