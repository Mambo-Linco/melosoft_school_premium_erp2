// "use client"

// import AppBar from "@mui/material/AppBar"
// import Toolbar from "@mui/material/Toolbar"
// import InputBase from "@mui/material/InputBase"
// import IconButton from "@mui/material/IconButton"
// import Badge from "@mui/material/Badge"
// import Avatar from "@mui/material/Avatar"
// import Box from "@mui/material/Box"
// import Typography from "@mui/material/Typography"
// import SearchIcon from "@mui/icons-material/Search"
// import CalendarTodayIcon from "@mui/icons-material/CalendarToday"
// import ViewModuleIcon from "@mui/icons-material/ViewModule"
// import NotificationsIcon from "@mui/icons-material/Notifications"
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
// import { useNavigate } from "react-router-dom"
// import { useMessages } from "../context/MessageContext"

// function Header({ onMenuClick }) {
//   const navigate = useNavigate()
//   const { unreadCount } = useMessages()

//   const handleNotificationClick = () => {
//     navigate("/chat")
//   }

//   return (
//     <AppBar
//       position="sticky"
//       elevation={0}
//       sx={{
//         backgroundColor: "#FFFFFF",
//         borderBottom: "1px solid #E5E7EB",
//       }}
//     >
//       <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
//         {/* Search Bar */}
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             backgroundColor: "#F9FAFB",
//             borderRadius: 2,
//             px: 2,
//             py: 1,
//             width: "100%",
//             maxWidth: 400,
//           }}
//         >
//           <SearchIcon sx={{ color: "#9CA3AF", mr: 1 }} />
//           <InputBase
//             placeholder="Search modules, students..."
//             sx={{
//               flex: 1,
//               color: "#6B7280",
//               fontSize: "0.875rem",
//             }}
//           />
//         </Box>

//         {/* Right Side Icons and User Profile */}
//         <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//           {/* Calendar Icon */}
//           <IconButton size="small">
//             <CalendarTodayIcon sx={{ color: "#6B7280" }} />
//           </IconButton>

//           {/* Grid View Icon */}
//           <IconButton size="small">
//             <ViewModuleIcon sx={{ color: "#6B7280" }} />
//           </IconButton>

//           {/* Notifications with Badge */}
//           <IconButton
//             size="small"
//             onClick={handleNotificationClick}
//             sx={{
//               cursor: "pointer",
//               "&:hover": {
//                 backgroundColor: "rgba(0, 0, 0, 0.04)",
//               },
//             }}
//           >
//             <Badge
//               badgeContent={unreadCount}
//               color="error"
//               sx={{
//                 "& .MuiBadge-badge": {
//                   fontSize: "0.625rem",
//                   height: 18,
//                   minWidth: 18,
//                 },
//               }}
//             >
//               <NotificationsIcon sx={{ color: "#6B7280" }} />
//             </Badge>
//           </IconButton>

//           {/* User Profile */}
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               gap: 1.5,
//               cursor: "pointer",
//               "&:hover": {
//                 opacity: 0.8,
//               },
//             }}
//           >
//             <Avatar src="https://i.pravatar.cc/150?img=12" sx={{ width: 40, height: 40 }} />
//             <Box>
//               <Typography
//                 variant="body2"
//                 sx={{
//                   fontWeight: 600,
//                   color: "#1F2937",
//                   lineHeight: 1.2,
//                 }}
//               >
//                 Admin User
//               </Typography>
//               <Typography variant="caption" sx={{ color: "#6B7280" }}>
//                 Lincoln
//               </Typography>
//             </Box>
//             <KeyboardArrowDownIcon sx={{ color: "#6B7280" }} />
//           </Box>
//         </Box>
//       </Toolbar>
//     </AppBar>
//   )
// }

// export default Header
"use client"

import AppBar from "@mui/material/AppBar"
import Toolbar from "@mui/material/Toolbar"
import InputBase from "@mui/material/InputBase"
import IconButton from "@mui/material/IconButton"
import Badge from "@mui/material/Badge"
import Avatar from "@mui/material/Avatar"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Menu from "@mui/material/Menu"
import MenuItem from "@mui/material/MenuItem"
import SearchIcon from "@mui/icons-material/Search"
import CalendarTodayIcon from "@mui/icons-material/CalendarToday"
import ViewModuleIcon from "@mui/icons-material/ViewModule"
import NotificationsIcon from "@mui/icons-material/Notifications"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
import LogoutIcon from "@mui/icons-material/Logout"
import { useNavigate } from "react-router-dom"
import { useMessages } from "../context/MessageContext"
import { useState } from "react"

function Header({ onMenuClick }) {
  const navigate = useNavigate()
  const { unreadCount } = useMessages()
  const [anchorEl, setAnchorEl] = useState(null)
  const openMenu = Boolean(anchorEl)

  const handleNotificationClick = () => {
    navigate("/chat")
  }

  const handleUserMenuClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleUserMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    // Clear authentication from localStorage
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userEmail")

    // Close menu
    handleUserMenuClose()

    // Redirect to login page
    navigate("/login")
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
        {/* Search Bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "#F9FAFB",
            borderRadius: 2,
            px: 2,
            py: 1,
            width: "100%",
            maxWidth: 400,
          }}
        >
          <SearchIcon sx={{ color: "#9CA3AF", mr: 1 }} />
          <InputBase
            placeholder="Search modules, students..."
            sx={{
              flex: 1,
              color: "#6B7280",
              fontSize: "0.875rem",
            }}
          />
        </Box>

        {/* Right Side Icons and User Profile */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Calendar Icon */}
          <IconButton size="small">
            <CalendarTodayIcon sx={{ color: "#6B7280" }} />
          </IconButton>

          {/* Grid View Icon */}
          <IconButton size="small">
            <ViewModuleIcon sx={{ color: "#6B7280" }} />
          </IconButton>

          {/* Notifications with Badge */}
          <IconButton
            size="small"
            onClick={handleNotificationClick}
            sx={{
              cursor: "pointer",
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 0.04)",
              },
            }}
          >
            <Badge
              badgeContent={unreadCount}
              color="error"
              sx={{
                "& .MuiBadge-badge": {
                  fontSize: "0.625rem",
                  height: 18,
                  minWidth: 18,
                },
              }}
            >
              <NotificationsIcon sx={{ color: "#6B7280" }} />
            </Badge>
          </IconButton>

          {/* User Profile */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              cursor: "pointer",
              "&:hover": {
                opacity: 0.8,
              },
            }}
            onClick={handleUserMenuClick}
          >
            <Avatar src="https://i.pravatar.cc/150?img=12" sx={{ width: 40, height: 40 }} />
            <Box>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: "#1F2937",
                  lineHeight: 1.2,
                }}
              >
                Admin User
              </Typography>
              <Typography variant="caption" sx={{ color: "#6B7280" }}>
                Administrator
              </Typography>
            </Box>
            <KeyboardArrowDownIcon sx={{ color: "#6B7280" }} />
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={openMenu}
            onClose={handleUserMenuClose}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            PaperProps={{
              sx: {
                mt: 1,
                minWidth: 200,
              },
            }}
          >
            <MenuItem onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 1, fontSize: 20 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Header
