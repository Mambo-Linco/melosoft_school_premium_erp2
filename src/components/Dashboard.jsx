// "use client"

// import { useState } from "react"
// import Box from "@mui/material/Box"
// import Sidebar from "./Sidebar"
// import Header from "./Header"
// import StatsCards from "./StatsCards"
// import FinancialPerformanceChart from "./FinancialPerformanceChart"
// import UserDistributionChart from "./UserDistributionChart"
// import ClassPerformanceChart from "./ClassPerformanceChart"
// import LearnerSuccessAnalytics from "./LearnerSuccessAnalytics"
// import FinancialAnalytics from "./FinancialAnalytics"

// // Sidebar width constant
// const DRAWER_WIDTH = 250

// function Dashboard() {
//   const [sidebarOpen, setSidebarOpen] = useState(true)

//   // Toggle sidebar visibility
//   const handleSidebarToggle = () => {
//     setSidebarOpen(!sidebarOpen)
//   }

//   return (
//     <Box sx={{ display: "flex", width: "100%" }}>
//       {/* Sidebar Navigation */}
//       <Sidebar open={sidebarOpen} drawerWidth={DRAWER_WIDTH} />

//       {/* Main Content Area */}
//       <Box
//         component="main"
//         sx={{
//           flexGrow: 1,
//           minHeight: "100vh",
//           backgroundColor: "#F9FAFB",
//           transition: "margin 0.3s ease-in-out",
//           marginLeft: sidebarOpen ? 0 : `-${DRAWER_WIDTH}px`,
//         }}
//       >
//         {/* Header with search and user profile */}
//         <Header onMenuClick={handleSidebarToggle} />

//         {/* Dashboard Content */}
//         <Box sx={{ p: 3 }}>
//           {/* Statistics Cards Row */}
//           <StatsCards />

//           {/* Charts Row 1: Financial Performance and User Distribution */}
//           <Box
//             sx={{
//               display: "flex",
//               gap: 3,
//               mb: 3,
//               flexDirection: { xs: "column", lg: "row" },
//             }}
//           >
//             <Box sx={{ flex: 2 }}>
//               <FinancialPerformanceChart />
//             </Box>
//             <Box sx={{ flex: 1 }}>
//               <UserDistributionChart />
//             </Box>
//           </Box>

//           {/* Charts Row 2: Class Performance */}
//           <ClassPerformanceChart />

//           <LearnerSuccessAnalytics />

//           <FinancialAnalytics />
//         </Box>
//       </Box>
//     </Box>
//   )
// }

// export default Dashboard
"use client"

import { useState } from "react"
import Box from "@mui/material/Box"
import Sidebar from "./Sidebar"
import Header from "./Header"
import StatsCards from "./StatsCards"
import FinancialPerformanceChart from "./FinancialPerformanceChart"
import UserDistributionChart from "./UserDistributionChart"
import ClassPerformanceChart from "./ClassPerformanceChart"
import LearnerSuccessAnalytics from "./LearnerSuccessAnalytics"
import FinancialAnalytics from "./FinancialAnalytics"
import DailyFeesChart from "./DailyFeesChart"
import SessionFeesChart from "./SessionFeesChart"
import WeeklyCalendar from "./WeeklyCalendar"

// Sidebar width constant
const DRAWER_WIDTH = 250

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Toggle sidebar visibility
  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      {/* Sidebar Navigation */}
      <Sidebar open={sidebarOpen} drawerWidth={DRAWER_WIDTH} />

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
          backgroundColor: "#F9FAFB",
          transition: "margin 0.3s ease-in-out",
          marginLeft: sidebarOpen ? 0 : `-${DRAWER_WIDTH}px`,
        }}
      >
        {/* Header with search and user profile */}
        <Header onMenuClick={handleSidebarToggle} />

        {/* Dashboard Content */}
        <Box sx={{ p: 3 }}>
          {/* Statistics Cards Row */}
          <StatsCards />

          {/* Charts Row 1: Financial Performance and User Distribution */}
          <Box
            sx={{
              display: "flex",
              gap: 3,
              mb: 3,
              flexDirection: { xs: "column", lg: "row" },
            }}
          >
            <Box sx={{ flex: 2 }}>
              <FinancialPerformanceChart />
            </Box>
            <Box sx={{ flex: 1 }}>
              <UserDistributionChart />
            </Box>
          </Box>

          {/* Charts Row 2: Class Performance */}
          <ClassPerformanceChart />

          <LearnerSuccessAnalytics />

          <FinancialAnalytics />

          <Box sx={{ mb: 3 }}>
            <DailyFeesChart />
          </Box>

          <Box sx={{ mb: 3 }}>
            <SessionFeesChart />
          </Box>

          <Box sx={{ mb: 3 }}>
            <WeeklyCalendar />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Dashboard
