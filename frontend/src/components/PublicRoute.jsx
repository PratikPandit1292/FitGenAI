import React from "react";
import { Navigate } from "react-router-dom";

export default function PublicRoute({ children }) {

  const authUser = localStorage.getItem(
    "fitgenai_auth"
  );

  if (authUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}