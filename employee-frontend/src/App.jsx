import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
      />

      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />}
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="employees" element={<Employees />} />

        <Route
          path="employees/add"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN"]}>
              <AddEmployee />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="employees/edit/:id"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN"]}>
              <EditEmployee />
            </RoleProtectedRoute>
          }
        />
      </Route>

      <Route
        path="*"
        element={isAuthenticated ? <NotFound /> : <Navigate to="/login" replace />}
      />
    </Routes>
  );
}