import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import BookIcon from "@mui/icons-material/Book";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ClassIcon from "@mui/icons-material/Class";
import EventNoteIcon from "@mui/icons-material/EventNote";
import LogoutIcon from "@mui/icons-material/Logout";
import logo from "../../assets/images/logomobile.svg";
import "./SideNavbar.scss";

const menuItems = [
  { label: "Study Materials", icon: <BookIcon />, color: "inherit" },
  { label: "My Request", icon: <AssignmentIcon />, color: "inherit" },
  { label: "Class Selection", icon: <ClassIcon />, color: "inherit" },
  { label: "Lesson Plan", icon: <EventNoteIcon />, color: "inherit" },
  {
    label: "Logout",
    icon: <LogoutIcon />,
    color: "error.main",
    isLogout: true,
  },
];

const Sidebar = () => {
  return (
    <Box className="sidebar">
      <Box className="sidebar-logo">
        <img src={logo} alt="Logo"/>
      </Box>

      <List className="sidebar-menu">
        {menuItems.map((item, index) => (
          <ListItemButton
            key={index}
            style={{
              fontSize:"14px"
            }}
            className={`sidebar-item ${item.isLogout ? "logout" : ""}`}
          >
            <ListItemIcon className="sidebar-icon">{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;
