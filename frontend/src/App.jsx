import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

import JS_Dashboard from "./pages/jobseeker/Dashboard";
import EMP_Dashboard from "./pages/employer/Dashboard";
import ADMIN_Dashboard from "./pages/admin/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Job Seeker */}
        <Route
          path="/jobseeker/dashboard"
          element={
            <ProtectedRoute role="jobseeker">
              <JS_Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Employer */}
        <Route
          path="/employer/dashboard"
          element={
            <ProtectedRoute role="employer">
              <EMP_Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <ADMIN_Dashboard />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
