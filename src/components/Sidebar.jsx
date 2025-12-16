// "use client"

// import Drawer from "@mui/material/Drawer"
// import List from "@mui/material/List"
// import ListItem from "@mui/material/ListItem"
// import ListItemButton from "@mui/material/ListItemButton"
// import ListItemIcon from "@mui/material/ListItemIcon"
// import ListItemText from "@mui/material/ListItemText"
// import Box from "@mui/material/Box"
// import Typography from "@mui/material/Typography"
// import Divider from "@mui/material/Divider"
// import DashboardIcon from "@mui/icons-material/Dashboard"
// import PersonIcon from "@mui/icons-material/Person"
// import MenuBookIcon from "@mui/icons-material/MenuBook"
// import PaymentIcon from "@mui/icons-material/Payment"
// import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance"
// import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet"
// import SyncAltIcon from "@mui/icons-material/SyncAlt"
// import BookIcon from "@mui/icons-material/Book"
// import CheckroomIcon from "@mui/icons-material/Checkroom"
// import HotelIcon from "@mui/icons-material/Hotel"
// import AccessTimeIcon from "@mui/icons-material/AccessTime"
// import DirectionsBusIcon from "@mui/icons-material/DirectionsBus"
// import LocalHospitalIcon from "@mui/icons-material/LocalHospital"
// import AssignmentIcon from "@mui/icons-material/Assignment"
// import SportsIcon from "@mui/icons-material/Sports"

// // Menu items configuration
// const MENU_ITEMS = [
//   { text: "Dashboard", icon: DashboardIcon, active: true },
//   { text: "Learner Information", icon: PersonIcon },
//   { text: "Academics", icon: MenuBookIcon },
//   { text: "Billing Management", icon: PaymentIcon },
//   { text: "Multi-Currency", icon: AttachMoneyIcon },
//   { text: "General Ledger", icon: AccountBalanceIcon },
//   { text: "Cash Book", icon: AccountBalanceWalletIcon },
//   { text: "Bank Reconciliation", icon: SyncAltIcon },
//   { text: "Journal", icon: BookIcon },
//   { text: "Uniforms", icon: CheckroomIcon },
//   { text: "Dormitory", icon: HotelIcon },
//   { text: "Attendance", icon: AccessTimeIcon },
//   { text: "Transport", icon: DirectionsBusIcon },
//   { text: "Medical", icon: LocalHospitalIcon },
//   { text: "Homework", icon: AssignmentIcon },
//   { text: "Sport", icon: SportsIcon },
// ]

// function Sidebar({ mobileOpen, handleDrawerToggle, drawerWidth }) {
//   const drawerContent = (
//     <Box>
//       {/* School Logo and Name */}
//       <Box
//         sx={{
//           p: { xs: 2, md: 3 },
//           backgroundColor: "#10B981", // Green background
//         }}
//       >
//         <Typography
//           variant="h6"
//           sx={{
//             fontWeight: 700,
//             color: "#FFFFFF", // White text
//             mb: 0.5,
//             fontSize: { xs: "1.1rem", md: "1.25rem" },
//           }}
//         >
//           Melsoft School
//         </Typography>
//         <Typography
//           variant="body2"
//           sx={{
//             color: "#b5d8c3ff", // Light green text
//             fontWeight: 700,
//           }}
//         >
//           Premium
//         </Typography>
//       </Box>

//       <Divider sx={{ borderColor: "#059669" }} />

//       {/* Navigation Menu */}
//       <List sx={{ px: 2, py: 1 }}>
//         {MENU_ITEMS.map((item, index) => (
//           <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
//             <ListItemButton
//               sx={{
//                 borderRadius: 2,
//                 backgroundColor: item.active ? "#D1FAE5" : "transparent", // Light green for active
//                 "&:hover": {
//                   backgroundColor: item.active ? "#A7F3D0" : "#F0FDF4", // Green hover states
//                 },
//                 py: 1.5,
//               }}
//               onClick={() => {
//                 if (mobileOpen && window.innerWidth < 900) {
//                   handleDrawerToggle()
//                 }
//               }}
//             >
//               <ListItemIcon
//                 sx={{
//                   minWidth: 40,
//                   color: item.active ? "#059669" : "#6B7280", // Green for active icons
//                 }}
//               >
//                 <item.icon fontSize="small" />
//               </ListItemIcon>
//               <ListItemText
//                 primary={item.text}
//                 primaryTypographyProps={{
//                   fontSize: "0.875rem",
//                   fontWeight: item.active ? 600 : 400,
//                   color: item.active ? "#059669" : "#374151", // Green for active text
//                 }}
//               />
//             </ListItemButton>
//           </ListItem>
//         ))}
//       </List>
//     </Box>
//   )

//   return (
//     <Box
//       component="nav"
//       sx={{
//         width: { md: drawerWidth },
//         flexShrink: { md: 0 },
//       }}
//     >
//       <Drawer
//         variant="temporary"
//         open={mobileOpen}
//         onClose={handleDrawerToggle}
//         ModalProps={{
//           keepMounted: true,
//         }}
//         sx={{
//           display: { xs: "block", md: "none" },
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             boxSizing: "border-box",
//             backgroundColor: "#FFFFFF",
//             borderRight: "2px solid #10B981", // Green border
//           },
//         }}
//       >
//         {drawerContent}
//       </Drawer>

//       <Drawer
//         variant="permanent"
//         sx={{
//           display: { xs: "none", md: "block" },
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             boxSizing: "border-box",
//             backgroundColor: "#FFFFFF",
//             borderRight: "2px solid #10B981", // Green border
//           },
//         }}
//         open
//       >
//         {drawerContent}
//       </Drawer>
//     </Box>
//   )
// }

// export default Sidebar
"use client"

import Drawer from "@mui/material/Drawer"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Divider from "@mui/material/Divider"
import DashboardIcon from "@mui/icons-material/Dashboard"
import PersonIcon from "@mui/icons-material/Person"
import MenuBookIcon from "@mui/icons-material/MenuBook"
import PaymentIcon from "@mui/icons-material/Payment"
import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
import AccountBalanceIcon from "@mui/icons-material/AccountBalance"
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet"
import SyncAltIcon from "@mui/icons-material/SyncAlt"
import BookIcon from "@mui/icons-material/Book"
import CheckroomIcon from "@mui/icons-material/Checkroom"
import HotelIcon from "@mui/icons-material/Hotel"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus"
import LocalHospitalIcon from "@mui/icons-material/LocalHospital"
import AssignmentIcon from "@mui/icons-material/Assignment"
import SportsIcon from "@mui/icons-material/Sports"

// Menu items configuration
const MENU_ITEMS = [
  { text: "Dashboard", icon: DashboardIcon, active: true },
  { text: "Learner Information", icon: PersonIcon },
  { text: "Academics", icon: MenuBookIcon },
  { text: "Billing Management", icon: PaymentIcon },
  { text: "Multi-Currency", icon: AttachMoneyIcon },
  { text: "General Ledger", icon: AccountBalanceIcon },
  { text: "Cash Book", icon: AccountBalanceWalletIcon },
  { text: "Bank Reconciliation", icon: SyncAltIcon },
  { text: "Journal", icon: BookIcon },
  { text: "Uniforms", icon: CheckroomIcon },
  { text: "Dormitory", icon: HotelIcon },
  { text: "Attendance", icon: AccessTimeIcon },
  { text: "Transport", icon: DirectionsBusIcon },
  { text: "Medical", icon: LocalHospitalIcon },
  { text: "Homework", icon: AssignmentIcon },
  { text: "Sport", icon: SportsIcon },
]

function Sidebar({ mobileOpen, handleDrawerToggle, drawerWidth }) {
  const drawerContent = (
    <Box
      sx={{
        backgroundColor: "#10B981",
        height: "100%",
      }}
    >
      {/* School Logo and Name */}
      <Box
        sx={{
          p: { xs: 2, md: 3 },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "#FFFFFF",
            mb: 0.5,
            fontSize: { xs: "1.1rem", md: "1.25rem" },
          }}
        >
          Melsoft School
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#FFFFFF",
          }}
        >
          Premium
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)" }} />

      {/* Navigation Menu */}
      <List sx={{ px: 2, py: 1 }}>
        {MENU_ITEMS.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              sx={{
                borderRadius: 2,
                backgroundColor: "transparent",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.2)",
                  "& .MuiListItemIcon-root": {
                    color: "#FF6B35",
                  },
                  "& .MuiListItemText-primary": {
                    color: "#FF6B35",
                  },
                },
                py: 1.5,
              }}
              onClick={() => {
                if (mobileOpen && window.innerWidth < 900) {
                  handleDrawerToggle()
                }
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: "#FFFFFF",
                }}
              >
                <item.icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: "0.875rem",
                  fontWeight: item.active ? 600 : 400,
                  color: "#FFFFFF",
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  )

  return (
    <Box
      component="nav"
      sx={{
        width: { md: drawerWidth },
        flexShrink: { md: 0 },
      }}
    >
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#10B981",
            borderRight: "2px solid #059669",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#10B981",
            borderRight: "2px solid #059669",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  )
}

export default Sidebar
