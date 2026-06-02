import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { getApiKey } from "../utlis/auth";

interface Props {
  children: ReactNode;
}

export default function PrivateRoute({ children }: Props) {
  const key = getApiKey();

  return key ? <>{children}</> : <Navigate to="/login" />;
}