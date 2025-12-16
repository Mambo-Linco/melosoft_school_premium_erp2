# Melsoft School Dashboard - Development Guide

This guide explains the development workflow, coding standards, and best practices for the Melsoft School Dashboard project.

## Table of Contents

1. [Development Environment](#development-environment)
2. [Coding Standards](#coding-standards)
3. [Component Architecture](#component-architecture)
4. [Adding New Features](#adding-new-features)
5. [Working with Data](#working-with-data)
6. [Styling Guidelines](#styling-guidelines)
7. [Testing](#testing)
8. [Deployment](#deployment)

## Development Environment

### Recommended Tools

- **IDE**: Visual Studio Code with extensions:
  - ES7+ React/Redux/React-Native snippets
  - Prettier - Code formatter
  - Material-UI Snippets

- **Browser**: Chrome with React Developer Tools extension

- **Terminal**: Built-in VS Code terminal or iTerm2/Windows Terminal

### Development Workflow

1. Start development server: `npm start`
2. Make changes to components in `src/components/`
3. View changes in browser at `http://localhost:3000`
4. Check console for errors
5. Test responsive design using browser DevTools

## Coding Standards

This project follows strict coding conventions for consistency and readability.

### Naming Conventions

#### 1. camelCase for Variables and Functions

const studentCount = 1850
const monthlyRevenue = 124500
function calculateTotal() { }
function handleButtonClick() { }

#### 2. PascalCase for Components and Classes
 Correct
function Dashboard() { }
function StatsCards() { }
class DataManager { }

#### 3. UPPER_SNAKE_CASE for Constants
Correct
const DRAWER_WIDTH = 250
const MAX_STUDENTS = 2000
const API_BASE_URL = "https://api.example.com"

### Code Formatting

#### 1. Indentation: 4 Spaces
Correct
function example()
{
    if (condition)
    {
        doSomething()
    }
}

#### 2. Curly Braces on New Line
Correct
function example()
{
    if (condition)
    {
        doSomething()
    }
}

#### 3. One Statement Per Line
Correct
const name = "John"
const age = 25
setName(name)
setAge(age)

### Comments

Add meaningful comments to explain complex logic:


// Calculate the percentage change from last month
const percentageChange = ((currentMonth - lastMonth) / lastMonth) * 100

// Filter only active students enrolled this semester
const activeStudents = students.filter(student => student.status === "active")

// Toggle sidebar visibility state
const handleSidebarToggle = () =>
{
    setSidebarOpen(!sidebarOpen)
}
## Component Architecture

### Component Structure

Each component follows this structure:
"use client"  // For Next.js 13+ if using hooks

// 1. Import statements
import { useState } from "react"
import Box from "@mui/material/Box"
import OtherComponent from "./OtherComponent"

// 2. Constants (UPPER_SNAKE_CASE)
const DRAWER_WIDTH = 250
const MAX_ITEMS = 100

// 3. Component definition (PascalCase)
function ComponentName()
{
    // 4. State declarations (camelCase)
    const [dataItems, setDataItems] = useState([])
    
    // 5. Event handlers (camelCase)
    const handleItemClick = () =>
    {
        // Implementation
    }
    
    // 6. Render logic
    return (
        <Box>
            {/* JSX content */}
        </Box>
    )
}

// 7. Export
export default ComponentName

### Component Types

#### 1. Container Components
- Manage state and data
- Handle business logic
- Pass data to child components
- Example: Dashboard.jsx

#### 2. Feature Components
- Implement specific features
- May have local state
- Example: Sidebar.jsx, Header.jsx

#### 3. Presentational Components
- Display data received via props
- Minimal logic
- Example: StatsCards.jsx

## Adding New Features

### Step 1: Plan the Feature

1. Determine what data is needed
2. Decide which component should manage the state
3. Plan the UI layout

### Step 2: Create the Component

# Create new component file
touch src/components/NewFeature.jsx


### Step 3: Implement the Component

"use client"

import Box from "@mui/material/Box"
import Card from "@mui/material/Card"
import Typography from "@mui/material/Typography"

// Component constants
const DEFAULT_VALUE = 100

function NewFeature()
{
    // Component state
    const [value, setValue] = useState(DEFAULT_VALUE)
    
    // Event handlers
    const handleChange = (newValue) =>
    {
        setValue(newValue)
    }
    
    return (
        <Card sx={{ p: 3 }}>
            <Typography variant="h6">New Feature</Typography>
            <Typography>{value}</Typography>
        </Card>
    )
}

export default NewFeature
### Step 4: Add to Dashboard

In Dashboard.jsx
import NewFeature from "./NewFeature"

function Dashboard()
{
    return (
        <Box>
            <NewFeature />
        </Box>
    )
}

## Working with Data

### Dummy Data Structure

All components use dummy data constants:
Example from StatsCards.jsx
const STATS_DATA = [
    {
        title: "Monthly Fees Collection",
        value: "$124,500",
        change: "+12%",
        changeText: "vs last month",
        subtitle: "Operational costs",
        icon: "dollar",
        color: "#2563EB",
    },
    // ... more items
]
### Replacing with Real Data

#### Option 1: API Integration

## Styling Guidelines

### Material-UI Theme

## Testing

### Manual Testing Checklist

-  All components render without errors
-  Sidebar navigation items are clickable
-  Search bar accepts input
-  User profile dropdown works
-  Charts display data correctly
-  Responsive design works on mobile/tablet/desktop
-  No console errors or warnings

### Browser Testing

Test in:
- Chrome
- Edge (Windows)
