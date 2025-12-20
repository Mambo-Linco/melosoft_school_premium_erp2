// import React from 'react';
// import { Box, Card, CardContent, Typography } from '@mui/material';
// import TrendingUpIcon from '@mui/icons-material/TrendingUp';
// import TrendingDownIcon from '@mui/icons-material/TrendingDown';
// import SchoolIcon from '@mui/icons-material/School';
// import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

// function StatsCards() 
// {
//     // Dummy data for statistics cards
//     const statsData = [
//         {
//             title: 'Monthly Fees Collection',
//             value: '$124,500',
//             change: '+12%',
//             changeLabel: 'vs last month',
//             isPositive: true,
//             icon: <AttachMoneyIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
//             iconBg: '#e3f2fd'
//         },
//         {
//             title: 'Monthly Expenses',
//             value: '$45,200',
//             subtitle: 'Operational costs',
//             icon: <TrendingDownIcon sx={{ fontSize: 40, color: '#f44336' }} />,
//             iconBg: '#ffebee'
//         },
//         {
//             title: 'Total Learners',
//             value: '1,850',
//             subtitle: 'Active students enrolled',
//             icon: <SchoolIcon sx={{ fontSize: 40, color: '#ff9800' }} />,
//             iconBg: '#fff3e0'
//         }
//     ];

//     return (
//         <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
//             {statsData.map((stat, index) => (
//                 <Card 
//                     key={index}
//                     sx={{ 
//                         flex: '1 1 300px',
//                         minWidth: '280px',
//                         boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
//                         borderRadius: 2
//                     }}
//                 >
//                     <CardContent>
//                         {/* Header with Title and Icon */}
//                         <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
//                             <Typography variant="body2" sx={{ color: '#666', fontWeight: 500 }}>
//                                 {stat.title}
//                             </Typography>
//                             <Box
//                                 sx={{
//                                     bgcolor: stat.iconBg,
//                                     borderRadius: 2,
//                                     width: 56,
//                                     height: 56,
//                                     display: 'flex',
//                                     alignItems: 'center',
//                                     justifyContent: 'center'
//                                 }}
//                             >
//                                 {stat.icon}
//                             </Box>
//                         </Box>

//                         {/* Main Value */}
//                         <Typography 
//                             variant="h4" 
//                             sx={{ fontWeight: 700, mb: 1, color: '#1a1a1a' }}
//                         >
//                             {stat.value}
//                         </Typography>

//                         {/* Additional Info */}
//                         {stat.change ? (
//                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                 <Box
//                                     sx={{
//                                         display: 'flex',
//                                         alignItems: 'center',
//                                         bgcolor: '#e8f5e9',
//                                         color: '#4caf50',
//                                         px: 1,
//                                         py: 0.5,
//                                         borderRadius: 1,
//                                         fontSize: '0.8rem',
//                                         fontWeight: 600
//                                     }}
//                                 >
//                                     <TrendingUpIcon sx={{ fontSize: 16, mr: 0.5 }} />
//                                     {stat.change}
//                                 </Box>
//                                 <Typography variant="caption" sx={{ color: '#999' }}>
//                                     {stat.changeLabel}
//                                 </Typography>
//                             </Box>
//                         ) : (
//                             <Typography variant="body2" sx={{ color: '#999' }}>
//                                 {stat.subtitle}
//                             </Typography>
//                         )}
//                     </CardContent>
//                 </Card>
//             ))}
//         </Box>
//     );
// }

// export default StatsCards;
import Grid from "@mui/material/Grid"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import TrendingUpIcon from "@mui/icons-material/TrendingUp"
import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
import TrendingDownIcon from "@mui/icons-material/TrendingDown"
import PeopleIcon from "@mui/icons-material/People"
import MoneyOffIcon from "@mui/icons-material/MoneyOff"
import PaymentIcon from "@mui/icons-material/Payment"
import ReceiptIcon from "@mui/icons-material/Receipt"
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet"

const STATS_DATA = [
    {
    title: "Monthly Total Fees",
    value: "$206,800",
    subtitle: "Total fees for month",
    icon: AccountBalanceWalletIcon,
    iconBg: "#D1FAE5",
    iconColor: "#10B981",
    trend: null,
  },
  {
    title: "Monthly Fees Collection",
    value: "$124,500",
    subtitle: "+12% vs last month",
    icon: AttachMoneyIcon,
    iconBg: "#DBEAFE",
    iconColor: "#2563EB",
    trend: "up",
  },
  {
    title: "Outstanding Fees",
    value: "$82,300",
    subtitle: "Unpaid student fees",
    icon: ReceiptIcon,
    iconBg: "#FEF3C7",
    iconColor: "#F59E0B",
    trend: null,
  },
  {
    title: "Monthly Sales Collection",
    value: "$206,999",
    subtitle: "Total Monthly Sales Revenue",
    icon: AccountBalanceWalletIcon,
    iconBg: "#D1FAE5",
    iconColor: "#10B981",
    trend: null,
  },
  {
    title: "Monthly Sales ",
    value: "$200000",
    subtitle: "Total Monthly Sales",
    icon: AccountBalanceWalletIcon,
    iconBg: "#D1FAE5",
    iconColor: "#10B981",
    trend: null,
  },
  {
    title: "Outstanding  --- Sales",
    value: "$45,565",
    subtitle: "Outstanding Sales Amount",
    icon: TrendingDownIcon,
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    trend: null,
  },
  {
    title: "Monthly Purchases",
    value: "$45,200",
    subtitle: "Operational costs",
    icon: TrendingDownIcon,
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    trend: null,
  },
  {
    title: "Monthly Payments",
    value: "$38,750",
    subtitle: "Payments to suppliers",
    icon: PaymentIcon,
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    trend: null,
  },
  {
    title: "Outstanding Payments",
    value: "$15,200",
    subtitle: "Due to suppliers",
    icon: MoneyOffIcon,
    iconBg: "#FECACA",
    iconColor: "#DC2626",
    trend: null,
  },
    {
    title: "Total Users",
    value: "3,408",
    subtitle: "Active Users",
    icon: PeopleIcon,
    iconBg: "#FED7AA",
    iconColor: "#F97316",
    trend: null,
  },
]

function StatsCards() {
  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {STATS_DATA.map((stat, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
          <Card
            elevation={0}
            sx={{
              borderRadius: 3,
              border: "1px solid #E5E7EB",
              height: "100%",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              {/* Header with Title and Icon */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  mb: 2,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "#6B7280",
                    fontWeight: 500,
                  }}
                >
                  {stat.title}
                </Typography>
                <Box
                  sx={{
                    backgroundColor: stat.iconBg,
                    borderRadius: 2,
                    p: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <stat.icon
                    sx={{
                      fontSize: 20,
                      color: stat.iconColor,
                    }}
                  />
                </Box>
              </Box>

              {/* Value */}
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#1F2937",
                  mb: 1,
                }}
              >
                {stat.value}
              </Typography>

              {/* Subtitle with optional trend */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {stat.trend === "up" && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      backgroundColor: "#D1FAE5",
                      borderRadius: 1,
                      px: 1,
                      py: 0.5,
                    }}
                  >
                    <TrendingUpIcon
                      sx={{
                        fontSize: 14,
                        color: "#10B981",
                        mr: 0.5,
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#10B981",
                        fontWeight: 600,
                      }}
                    >
                      {stat.subtitle}
                    </Typography>
                  </Box>
                )}
                {stat.trend === "down" && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      backgroundColor: "#FEF3C7",
                      borderRadius: 1,
                      px: 1,
                      py: 0.5,
                    }}
                  >
                    <TrendingDownIcon
                      sx={{
                        fontSize: 14,
                        color: "#F59E0B",
                        mr: 0.5,
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#F59E0B",
                        fontWeight: 600,
                      }}
                    >
                      {stat.subtitle}
                    </Typography>
                  </Box>
                )}
                {!stat.trend && (
                  <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                    {stat.subtitle}
                  </Typography>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default StatsCards
