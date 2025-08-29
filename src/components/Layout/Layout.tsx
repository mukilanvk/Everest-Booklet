import { Box } from "@mui/material";
import Sidebar from "../SideNavbar/SideNavbar";
import Navbar from "../Navbar/Navbar";
import "./Layout.scss";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="layout">
      {/* Sidebar */}
      <div className="layout-sidebar">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="layout-main">
        <Navbar />
        <Box className="layout-content">{children}</Box>
      </div>
    </div>
  );
};

export default Layout;
