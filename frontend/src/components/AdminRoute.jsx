//components/AdminRoute.jsx
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const role = localStorage.getItem("role");

  if (role !== "admin") {
    alert("You must be an admin to access this page");
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default AdminRoute;