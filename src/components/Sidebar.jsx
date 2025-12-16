// import React from 'react';
// import { 
//     Box, 
//     Drawer, 
//     List, 
//     ListItem, 
//     ListItemButton, 
//     ListItemIcon, 
//     ListItemText, 
//     Typography 
// } from '@mui/material';
// import DashboardIcon from '@mui/icons-material/Dashboard';
// import PersonIcon from '@mui/icons-material/Person';
// import SchoolIcon from '@mui/icons-material/School';
// import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
// import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
// import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
// import MenuBookIcon from '@mui/icons-material/MenuBook';
// import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
// import DescriptionIcon from '@mui/icons-material/Description';
// import CheckroomIcon from '@mui/icons-material/Checkroom';
// import HotelIcon from '@mui/icons-material/Hotel';
// import AccessTimeIcon from '@mui/icons-material/AccessTime';
// import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
// import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
// import AssignmentIcon from '@mui/icons-material/Assignment';
// import SportsIcon from '@mui/icons-material/Sports';

// const DRAWER_WIDTH = 250;

// function Sidebar() 
// {
//     // Sidebar menu items with icons
//     const menuItems = [
//         { text: 'Dashboard', icon: <DashboardIcon />, active: true },
//         { text: 'Learner Information', icon: <PersonIcon />, active: false },
//         { text: 'Academics', icon: <SchoolIcon />, active: false },
//         { text: 'Billing Management', icon: <AttachMoneyIcon />, active: false },
//         { text: 'Multi-Currency', icon: <CurrencyExchangeIcon />, active: false },
//         { text: 'General Ledger', icon: <AccountBalanceIcon />, active: false },
//         { text: 'Cash Book', icon: <MenuBookIcon />, active: false },
//         { text: 'Bank Reconciliation', icon: <AccountBalanceWalletIcon />, active: false },
//         { text: 'Journal', icon: <DescriptionIcon />, active: false },
//         { text: 'Uniforms', icon: <CheckroomIcon />, active: false },
//         { text: 'Dormitory', icon: <HotelIcon />, active: false },
//         { text: 'Attendance', icon: <AccessTimeIcon />, active: false },
//         { text: 'Transport', icon: <DirectionsBusIcon />, active: false },
//         { text: 'Medical', icon: <LocalHospitalIcon />, active: false },
//         { text: 'Homework', icon: <AssignmentIcon />, active: false },
//         { text: 'Sport', icon: <SportsIcon />, active: false }
//     ];

//     return (
//         <Drawer
//             variant="permanent"
//             sx={{
//                 width: DRAWER_WIDTH,
//                 flexShrink: 0,
//                 '& .MuiDrawer-paper': {
//                     width: DRAWER_WIDTH,
//                     boxSizing: 'border-box',
//                     bgcolor: '#ffffff',
//                     borderRight: '1px solid #e0e0e0'
//                 }
//             }}
//         >
//             {/* School Branding */}
//             <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0' }}>
//                 <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
//                     Melsoft School
//                 </Typography>
//                 <Typography variant="body2" sx={{ color: '#666', mt: 0.5 }}>
//                     Premium
//                 </Typography>
//             </Box>

//             {/* Navigation Menu */}
//             <List sx={{ pt: 2 }}>
//                 {menuItems.map((item, index) => (
//                     <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
//                         <ListItemButton
//                             sx={{
//                                 mx: 1,
//                                 borderRadius: 1,
//                                 bgcolor: item.active ? '#e3f2fd' : 'transparent',
//                                 '&:hover': {
//                                     bgcolor: item.active ? '#e3f2fd' : '#f5f5f5'
//                                 }
//                             }}
//                         >
//                             <ListItemIcon sx={{ 
//                                 minWidth: 40, 
//                                 color: item.active ? '#1976d2' : '#757575' 
//                             }}>
//                                 {item.icon}
//                             </ListItemIcon>
//                             <ListItemText 
//                                 primary={item.text}
//                                 primaryTypographyProps={{
//                                     fontSize: '0.9rem',
//                                     fontWeight: item.active ? 600 : 400,
//                                     color: item.active ? '#1976d2' : '#333'
//                                 }}
//                             />
//                         </ListItemButton>
//                     </ListItem>
//                 ))}
//             </List>
//         </Drawer>
//     );
// }

// export default Sidebar;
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

function Sidebar({ open, drawerWidth }) {
  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#FFFFFF",
          borderRight: "1px solid #E5E7EB",
        },
      }}
    >
      {/* School Logo and Name */}
      <Box sx={{ p: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "#1F2937",
            mb: 0.5,
          }}
        >
          Melsoft School
        </Typography>
        <Typography variant="body2" sx={{ color: "#6B7280" }}>
          Premium
        </Typography>
      </Box>

      <Divider />

      {/* Navigation Menu */}
      <List sx={{ px: 2, py: 1 }}>
        {MENU_ITEMS.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              sx={{
                borderRadius: 2,
                backgroundColor: item.active ? "#EFF6FF" : "transparent",
                "&:hover": {
                  backgroundColor: item.active ? "#DBEAFE" : "#F3F4F6",
                },
                py: 1.5,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: item.active ? "#2563EB" : "#6B7280",
                }}
              >
                <item.icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: "0.875rem",
                  fontWeight: item.active ? 600 : 400,
                  color: item.active ? "#2563EB" : "#374151",
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  )
}

export default Sidebar
