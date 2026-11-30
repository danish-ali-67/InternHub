import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { user } = useAuth(); // checks whether the user is logged in or not by checking the user object from the AuthContext. If the user is not logged in, it redirects them to the login page. If the user is logged in, it renders the children components (the protected route content).
  const token = localStorage.getItem("token"); // checks whether a login token exists.

  if (!user || !token) {
    return <Navigate to="/login" replace />;  // redirects logged-out users to the login page
  }

  return children;
}

export default ProtectedRoute;