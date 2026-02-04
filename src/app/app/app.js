import { Outlet } from "react-router";
import { AuthProvider } from "../../proividers";
import { AlertProvider } from "../context";

export const App = () => {
  return (
    <AuthProvider>
      <AlertProvider>
        <Outlet />
      </AlertProvider>
    </AuthProvider>
  );
};
