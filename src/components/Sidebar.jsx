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
// import {
//   MenuBook as LibraryIcon,
//   Inventory as InventoryIcon,
//   CloudDownload as DownloadIcon,
//   Message as MessagesIcon,
//   School as ExaminationsIcon,
//   Security as DisciplineIcon,
//   School as CertificateIcon,
//   People as HRIcon,
//   Group as CustomerIcon,
//   Work as SupplierIcon,
//   AttachMoney as ExpensesIcon,
//   Business as AssetsIcon,
//   Assessment as ReportsIcon,
//   PointOfSale as FixedAssetsReportsIcon,
//   MonetizationOn as FinancialReportsIcon,
//   Insights as BIReportsIcon,
//   Settings as SystemSettingsIcon,
// } from "@mui/icons-material";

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
//   { text: "Sport", icon: SportsIcon },
//   { text: "Library", icon: LibraryIcon },
//   { text: "Inventory", icon: InventoryIcon },
//   { text: "Download Centre", icon: DownloadIcon },
//   { text: "Messages", icon: MessagesIcon },
//   { text: "Examinations", icon: ExaminationsIcon },
//   { text: "Discipline", icon: DisciplineIcon },
//   { text: "Certificate", icon: CertificateIcon },
//   { text: "HR & Payroll", icon: HRIcon },
//   { text: "Customer", icon: CustomerIcon },
//   { text: "Supplier", icon: SupplierIcon },
//   { text: "MV Expenses", icon: ExpensesIcon },
//   { text: "Fixed Assets", icon: AssetsIcon },
//   { text: "Reports", icon: ReportsIcon },
//   { text: "Fixed Assets Reports", icon: FixedAssetsReportsIcon },
//   { text: "Financial Reports", icon: FinancialReportsIcon },
//   { text: "BI Reports", icon: BIReportsIcon },
//   { text: "System Settings", icon: SystemSettingsIcon },
// ]

// function Sidebar({ mobileOpen, handleDrawerToggle, drawerWidth }) {
//   const drawerContent = (
//     <Box
//       sx={{
//         backgroundColor: "#10B981",//"#4CBB17", // Green background
//         height: "100%",
//       }}
//     >
//       {/* School Logo and Name */}
      
//       <Box
//         sx={{
//           p: { xs: 2, md: 3 },
//           display: "flex", alignItems: "center", gap: 1 
//         }}
//       >
//         <Box
//           sx={{
//             width: { xs: 20, sm: 30 },
//             height: { xs: 20, sm: 30 },
//             borderRadius: "50%",
//             background: "#FFFFFF",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             fontWeight: "bold",
//             color: "#10B981",
//             fontSize: { xs: "10px", sm: "12px" },
//           }}
//         >
//           <img
//               src="s-favican.png" // Updated URL
//               // alt="Decorative illustration"
//               style={{ width: "100%", height: "100%", objectFit: "contain" }}
//             />
//         </Box>
//         <Typography
//           variant="h6"
//           sx={{
//             fontWeight: "strong",
//             color: "#FFFFFF",
//             mb: 0.5,
//             fontSize: { xs: "1.1rem", md: "1.25rem" },
//           }}
//         >
//           Melsoft School
//         </Typography>
//         <Typography
//           variant="body2"
//           sx={{
//             color: "#FFFFFF",
//             fontWeight: "strong",
//             mb: 0.5,
//             fontSize: { xs: "1.1rem", md: "1.25rem" },
//             // p: { xs: 2, md: 3 },
//           }}
//         >
//           Premium
//         </Typography>
//       </Box>

//       <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)" }} />

//       {/* Navigation Menu */}
//       <List sx={{ px: 2, py: 1 }}>
//         {MENU_ITEMS.map((item, index) => (
//           <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
//             <ListItemButton
//               sx={{
//                 borderRadius: 2,
//                 backgroundColor: "transparent",
//                 "&:hover": {
//                   backgroundColor: "rgba(0, 0, 0, 0.2)",
//                   "& .MuiListItemIcon-root": {
//                     color: "#FF6B35",
//                   },
//                   "& .MuiListItemText-primary": {
//                     color: "#FF6B35",
//                   },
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
//                   color: "#FFFFFF",
//                 }}
//               >
//                 <item.icon fontSize="small" />
//               </ListItemIcon>
//               <ListItemText
//                 primary={item.text}
//                 primaryTypographyProps={{
//                   fontSize: "0.875rem",
//                   fontWeight: item.active ? 600 : 400,
//                   color: "#FFFFFF",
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
//             backgroundColor: "#10B981",
//             borderRight: "2px solid #059669",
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
//             backgroundColor: "#10B981",
//             borderRight: "2px solid #059669",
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

import { useState } from "react"
import Drawer from "@mui/material/Drawer"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Divider from "@mui/material/Divider"
import Collapse from "@mui/material/Collapse"
import ExpandLess from "@mui/icons-material/ExpandLess"
import ExpandMore from "@mui/icons-material/ExpandMore"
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
import {
  MenuBook as LibraryIcon,
  Inventory as InventoryIcon,
  CloudDownload as DownloadIcon,
  Message as MessagesIcon,
  School as ExaminationsIcon,
  Security as DisciplineIcon,
  School as CertificateIcon,
  People as HRIcon,
  Group as CustomerIcon,
  Work as SupplierIcon,
  AttachMoney as ExpensesIcon,
  Business as AssetsIcon,
  Assessment as ReportsIcon,
  PointOfSale as FixedAssetsReportsIcon,
  MonetizationOn as FinancialReportsIcon,
  Insights as BIReportsIcon,
  Settings as SystemSettingsIcon,
} from "@mui/icons-material"

const MENU_ITEMS = [
  { text: "Dashboard", icon: DashboardIcon, active: true },
  {
    text: "Learner Information",
    icon: PersonIcon,
    submenu: [
      "Learner Details",
      "Learner Admission",
      "Learner History",
      "Learner Login Credential",
      "Learner Categories",
      "Disabled Learner",
    ],
  },
  {
    text: "Academics",
    icon: MenuBookIcon,
    submenu: [
      "Learner Time Table",
      "Assign Learner Teacher",
      "Assign Subjects",
      "Promote Learner",
      "Subjects",
      "Level",
      "Class",
    ],
  },
  {
    text: "Billing Management",
    icon: PaymentIcon,
    submenu: [
      "Invoicing",
      "Receipting",
      "Search Bill Payment",
      "Search Due Bill",
      "Bill Master",
      "Bill Group",
      "Bill Type",
      "Payment",
      "Bill Discount",
      "Bill Carry Forward",
    ],
  },
  {
    text: "Multi-Currency",
    icon: AttachMoneyIcon,
    submenu: ["Currency", "Foreign Currency", "Home Credentials", "Daily Rates", "History Rates"],
  },
  {
    text: "General Ledger",
    icon: AccountBalanceIcon,
    submenu: ["Account Type", "GL Account", "Sub Account"],
  },
  {
    text: "Cash Book",
    icon: AccountBalanceWalletIcon,
    submenu: ["Cash Book Account", "Cash Book Processing", "Cash Book Report", "Make Deposits", "Undeposited Funds"],
  },
  {
    text: "Bank Reconciliation",
    icon: SyncAltIcon,
    submenu: ["Bank Year", "Reconcile Statement", "Statement Report"],
  },
  {
    text: "Journal",
    icon: BookIcon,
    submenu: ["Journal Account", "Journal Processing", "Journal Report"],
  },
  {
    text: "Uniforms",
    icon: CheckroomIcon,
    submenu: [
      "Types",
      "Groups",
      "Values",
      "Ware House",
      "Add Item",
      "Uniform POS",
      "Uniform Receipting",
      "Uniform Statement",
    ],
  },
  {
    text: "Dormitory",
    icon: HotelIcon,
    submenu: ["Dormitory Rooms", "Room Type", "Dormitory", "Learner Dormitory Report"],
  },
  {
    text: "Attendance",
    icon: AccessTimeIcon,
    submenu: ["Learner Attendance", "Attendance By Date", "Attendance Report"],
  },
  {
    text: "Transport",
    icon: DirectionsBusIcon,
    submenu: ["Routes", "Vehicles", "Assign Vehicle", "Learner Transport Report"],
  },
  {
    text: "Medical",
    icon: LocalHospitalIcon,
    submenu: ["Medical Practitioner", "Allergies", "Medical Details"],
  },
  {
    text: "Homework",
    icon: AssignmentIcon,
    submenu: ["Homework", "Homework Report"],
  },
  { text: "Sport", 
    icon: SportsIcon,
    submenu:["Category", "Sport Team", "Assign Student Sport", "Student Report"]
  },
  { text: "Library",
    icon: LibraryIcon,
    submenu: ["Add Book", "Book List", "Issue Return", "Add Learner", "Add Staff Member"]
  },
  { text: "<< Inventory >>",
    icon: InventoryIcon,
    submenu:["Issue Item", "Receive Stock", "Add Item", "Item Category", "Warehouse", "Add Supplier"]
  },
  { text: "Download Centre",
    icon: DownloadIcon,
    submenu: ["Upload Content", "Assignments", "Study Material", "Syllabus", "Other Downloads"]
  },
  { text: "Messages",
    icon: MessagesIcon,
    submenu:["Exam List", "Exam Schedule", "Marks Register", "Marks Grade"]
  },
  { text: "Examinations",
    icon: ExaminationsIcon,
    submenu:["Exam List", "Exam Schedule", "Marks Register", "Marks Grade"]
  },
  { text: "Discipline",
    icon: DisciplineIcon,
    submenu:["Incident Type", "Incident Category", "Create Incident"]
  },
  { text: "Certificate", icon: CertificateIcon,
    submenu:["Learner Certificate", "General Certificate", "Learner ID Card", "General ID Card"]
  },
  { text: "HR & Payroll", icon: HRIcon,
    submenu:["like HR Directory", "HR Attendance", "HR Attendance Report", "Payroll", "Payroll Report", "Approval Leave Request","Apply Leave", "Leave Type", "Department", "Designation", "Disabled Staff"]

  },
  { text: "Customer",
    icon: CustomerIcon,
    submenu:["Add Customer", "Customer Invoice", "Customer Receipt", "Customer Statement"]
  },
  { text: "Supplier",
    icon: SupplierIcon,
    submenu:["Add Supplier", "Supplier Invoice", "Supplier Statement"]
  },
  { text: "MV Expenses",
    icon: ExpensesIcon,
    submenu:["Expenses History", "Expenses Report"]
  },
  { text: "Fixed Assets",
    icon: AssetsIcon,
    submenu:["Department", "Employee", "Depreciation Methods", "Asset Types", "Asset Book Depreciation"]
  },
  { text: "Reports",
    icon: ReportsIcon,submenu:["Learner Report", "Guardian Report", "Learner History", "Learner Login Credential", "Balance Fees Report", "Fees Statement", "Fees Collection Report", "Outstanding Fees Report", "Fees Summary Report", "Account Transaction", "Attendance Report", "Exam Marks Report", "Displine Reports", "End of Term Report", "Payroll Report", "Staff Attendance Report", "Evaluation Report", "Learner Transport Report", "WareHouse Transfer", "Inventory Stock Mvmnt", "Inventory Stock Level", "Uniform Stock Mgnt", "Uniform Stock Level", "Uniform Stock Mvmnt", "Learner Domitory Report","User Log"]
  },
  { text: "Fixed Assets Reports",
    icon: FixedAssetsReportsIcon,
    submenu:["Depreciation Reports", "Listings"]
  },
  { text: "Financial Reports",
    icon: FinancialReportsIcon,
    submenu:["Income Statement", "Trial balance", "Balance Sheet"]
  },
  { text: "BI Reports", icon: BIReportsIcon,
    submenu:["Financial Section", "Uniform & Inventory", "Int Perfomance Overview", "Learner Perfomance", "Learner Success Analytics", "Dashbord Visualizations"]
  },
  { text: "System Settings",
    icon: SystemSettingsIcon,
    submenu:["General Setting", "Session Setting", "Notification Setting", "SMS Setting", "Email Setting", "Payment Methods", "Roles Permissions", "Backup/ Restore", "Languages", "Users", "Modules"]
  },
]

function Sidebar({ mobileOpen, handleDrawerToggle, drawerWidth }) {
  const [expandedItems, setExpandedItems] = useState({})

  const handleToggle = (itemText) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemText]: !prev[itemText],
    }))
  }

  const drawerContent = (
    <Box
      sx={{
        backgroundColor: "#10B981",
        height: "100%",
        overflowY: "auto",
      }}
    >
      <Box
        sx={{
          p: { xs: 2, md: 3 },
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box
          sx={{
            // width: { xs: 20, sm: 30 },
            // height: { xs: 20, sm: 30 },
            borderRadius: "50%",
            background: "#10B981",
            // display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            color: "#10B981",
            // fontSize: { xs: "10px", sm: "12px" },
          }}
        >
          {/* <img src="s-favican.png" alt="School Logo" style={{ width: "100%", height: "100%", objectFit: "contain" }} /> */}
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "strong",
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
            fontWeight: "strong",
            mb: 0.5,
            fontSize: { xs: "1.1rem", md: "1.25rem" },
          }}
        >
          Premium
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)" }} />

      <List sx={{ px: 2, py: 1 }}>
        {MENU_ITEMS.map((item, index) => (
          <div key={index}>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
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
                  if (item.submenu) {
                    handleToggle(item.text)
                  } else {
                    if (mobileOpen && window.innerWidth < 900) {
                      handleDrawerToggle()
                    }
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
                {item.submenu && (
                  <Box sx={{ color: "#FFFFFF" }}>{expandedItems[item.text] ? <ExpandLess /> : <ExpandMore />}</Box>
                )}
              </ListItemButton>
            </ListItem>

            {item.submenu && (
              <Collapse in={expandedItems[item.text]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.submenu.map((subItem, subIndex) => (
                    <ListItem key={subIndex} disablePadding sx={{ mb: 0.5 }}>
                      <ListItemButton
                        sx={{
                          borderRadius: 2,
                          pl: 7,
                          backgroundColor: "transparent",
                          "&:hover": {
                            backgroundColor: "rgba(0, 0, 0, 0.2)",
                            "& .MuiListItemText-primary": {
                              color: "#FF6B35",
                            },
                          },
                          py: 1,
                        }}
                        onClick={() => {
                          if (mobileOpen && window.innerWidth < 900) {
                            handleDrawerToggle()
                          }
                        }}
                      >
                        <ListItemText
                          primary={subItem}
                          primaryTypographyProps={{
                            fontSize: "0.8rem",
                            color: "#FFFFFF",
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </Collapse>
            )}
          </div>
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
