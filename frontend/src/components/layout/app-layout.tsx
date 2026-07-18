import { Outlet } from "react-router-dom";
import Navbar from "./navbar";
import Footer from "./footer";

const AppLayout = () => {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
