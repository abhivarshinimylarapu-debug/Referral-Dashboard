import { Navigate, useLocation } from "react-router-dom";
import NotFound from "../pages/NotFound";

function UnknownRoute() {
  const { pathname } = useLocation();

  const loginTypos = [
    "/dashbaord",
    "/logn",
    "/signin",
    "/dashbord",
    "/loginn",
  ];

  if (loginTypos.includes(pathname.toLowerCase())) {
    return <Navigate to="/login" replace />;
  }

  return <NotFound />;
}

export default UnknownRoute;