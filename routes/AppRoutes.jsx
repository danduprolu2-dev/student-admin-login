import React, { lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";

const Login = lazy(() => import("../pages/login"));
const StudentDashboard = lazy(
  () => import("../pages/student/StudentDashboard"),
);
const StudentProfile = lazy(() => import("../pages/student/StudentProfile"));
const StudentCourses = lazy(() => import("../pages/student/StudentCourses"));
const StudentMarks = lazy(() => import("../pages/student/StudentMarks"));
const AdminDashboard = lazy(() => import("../pages/admin/AdminDashboard"));
const ManageStudents = lazy(() => import("../pages/admin/ManageStudents"));
const ManageCourses = lazy(() => import("../pages/admin/ManageCourses"));
const Reports = lazy(() => import("../pages/admin/Reports"));

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Login />} />

    <Route
      element={
        <ProtectedRoute allowedRoles={["student"]}>
          <Layout />
        </ProtectedRoute>
      }
    >
      <Route path="student">
        <Route index element={<StudentDashboard />} />
        <Route path="profile" element={<StudentProfile />} />
        <Route path="profile/:id" element={<StudentProfile />} />
        <Route path="courses" element={<StudentCourses />} />
        <Route path="marks" element={<StudentMarks />} />
      </Route>
    </Route>

    <Route
      element={
        <ProtectedRoute allowedRoles={["admin"]}>
          <Layout />
        </ProtectedRoute>
      }
    >
      <Route path="admin">
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<ManageStudents />} />
        <Route path="courses" element={<ManageCourses />} />
        <Route path="reports" element={<Reports />} />
      </Route>
    </Route>
  </Routes>
);

export default AppRoutes;
