// Navbar.tsx
import { AppBar, Toolbar, Typography, Box, Avatar } from "@mui/material";

import "./Navbar.scss";

const Navbar = () => {
  return (
    <AppBar position="static" className="navbar">
      <Toolbar className="navbar-toolbar">
        {/* Push content to the right */}
        <Box className="navbar-right">
          <Typography variant="subtitle1" className="navbar-text">
           <span className="navbar-subtext">Hi, Welcome Back,</span>{" "}
            <span className="navbar-username">Tutor Aravinth</span>
          </Typography>


          <Avatar src="https://i.pravatar.cc/40" alt="User Avatar" />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
