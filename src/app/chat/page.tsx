"use client"

import { useState } from "react"
import Box from "@mui/material/Box"
import Sidebar from "../../components/Sidebar"
import Header from "../../components/Header"
import ChatWithMe from "../../components/ChatWithMe"

// Sidebar width constant
const DRAWER_WIDTH = 250

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      {/* Sidebar Navigation */}
      <Sidebar {...({ open: sidebarOpen, drawerWidth: DRAWER_WIDTH } as any)} />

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
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Chat Content */}
        <ChatWithMe />
      </Box>
    </Box>
  )
}
