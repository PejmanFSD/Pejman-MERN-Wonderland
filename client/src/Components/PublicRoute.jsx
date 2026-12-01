import { Navigate, Outlet } from "react-router-dom";

export default function PublicRoute({ currentUser }) {
  if (currentUser) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}