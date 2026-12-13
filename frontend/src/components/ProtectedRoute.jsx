import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRole }) {
  const { user } = useAuth(); // checks whether the user is logged in or not by checking the user object from the AuthContext. If the user is not logged in, it redirects them to the login page. If the user is logged in, it renders the children components (the protected route content).
  const token = localStorage.getItem("token"); // checks whether a login token exists.
  
  //check authentication.
  if (!user || !token) {
    return <Navigate to="/login" replace />;  // redirects logged-out users to the login page
  }
  
  // check user role authorization
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/" replace />;  // redirects unauthorized users to the unauthorized page
  }
  return children;
}

export default ProtectedRoute;