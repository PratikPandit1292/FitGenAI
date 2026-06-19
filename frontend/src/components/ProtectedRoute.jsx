import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {

  const authUser = localStorage.getItem(
    "fitgenai_auth"
  );

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}