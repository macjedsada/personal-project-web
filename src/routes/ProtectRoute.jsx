import { Navigate } from "react-router";
import userStore from "../stores/userStore";

function ProtectedRoute({ children }) {
  const token = userStore((state) => state.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
