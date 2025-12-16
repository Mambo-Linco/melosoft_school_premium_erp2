// "use client"

// import { useState } from "react"
// import Box from "@mui/material/Box"
// import Sidebar from "@/src/components/Sidebar"
// import Header from "@/src/components/Header"
// import ChatWithMe from "@/src/components/ChatWithMe"
// import { MessageProvider } from "@/src/context/MessageContext"

// // Sidebar width constant
// const DRAWER_WIDTH = 250

// export default function ChatPage() {
//   const [sidebarOpen, setSidebarOpen] = useState(true)

//   return (
//     <MessageProvider>
//       <Box sx={{ display: "flex", width: "100%" }}>
//         {/* Sidebar Navigation */}
//         <Sidebar open={sidebarOpen} drawerWidth={DRAWER_WIDTH} />

//         {/* Main Content Area */}
//         <Box
//           component="main"
//           sx={{
//             flexGrow: 1,
//             minHeight: "100vh",
//             backgroundColor: "#F9FAFB",
//             transition: "margin 0.3s ease-in-out",
//             marginLeft: sidebarOpen ? 0 : `-${DRAWER_WIDTH}px`,
//           }}
//         >
//           {/* Header with search and user profile */}
//           <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

//           {/* Chat Content */}
//           <ChatWithMe />
//         </Box>
//       </Box>
//     </MessageProvider>
//   )
// }
