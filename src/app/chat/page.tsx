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
  { text: "Sport", icon: SportsIcon },
  { text: "Library", icon: LibraryIcon },
  { text: "Inventory", icon: InventoryIcon },
  { text: "Download Centre", icon: DownloadIcon },
  { text: "Messages", icon: MessagesIcon },
  { text: "Examinations", icon: ExaminationsIcon },
  { text: "Discipline", icon: DisciplineIcon },
  { text: "Certificate", icon: CertificateIcon },
  { text: "HR & Payroll", icon: HRIcon },
  { text: "Customer", icon: CustomerIcon },
  { text: "Supplier", icon: SupplierIcon },
  { text: "MV Expenses", icon: ExpensesIcon },
  { text: "Fixed Assets", icon: AssetsIcon },
  { text: "Reports", icon: ReportsIcon },
  { text: "Fixed Assets Reports", icon: FixedAssetsReportsIcon },
  { text: "Financial Reports", icon: FinancialReportsIcon },
  { text: "BI Reports", icon: BIReportsIcon },
  { text: "System Settings", icon: SystemSettingsIcon },
]

function Sidebar({ mobileOpen, handleDrawerToggle, drawerWidth }) {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})

  const handleToggle = (itemText: string) => {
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
            width: { xs: 20, sm: 30 },
            height: { xs: 20, sm: 30 },
            borderRadius: "50%",
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            color: "#10B981",
            fontSize: { xs: "10px", sm: "12px" },
          }}
        >
          <img src="s-favican.png" alt="School Logo" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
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
