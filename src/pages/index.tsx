import React, { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Card,
  CardContent,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LogoutIcon from "@mui/icons-material/Logout";
import Cookies from "js-cookie";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const drawerWidth = 240;

const occupancyData = [
  { month: "Jan", booked: 80, available: 20 },
  { month: "Feb", booked: 70, available: 30 },
  { month: "Mar", booked: 90, available: 10 },
  { month: "Apr", booked: 85, available: 15 },
  { month: "May", booked: 95, available: 5 },
];

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 10000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 14000 },
  { month: "May", revenue: 16000 },
];

const roomTypeData = [
  { name: "Single", value: 40 },
  { name: "Double", value: 35 },
  { name: "Suite", value: 25 },
];

const bookingSourceData = [
  { name: "Direct", value: 50 },
  { name: "OTA", value: 30 },
  { name: "Corporate", value: 20 },
];

const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

export default function AdminDashboard() {
  const [selectedMenu, setSelectedMenu] = useState("Dashboard");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    Cookies.remove("userRole");
    const authUrl = process.env.NEXT_PUBLIC_AUTH_API_URL
    window.location.href=`${authUrl}`;
  };

  const menuItems = [{ text: "Dashboard", icon: <DashboardIcon /> }];

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          bgcolor: "background.paper",
          height: "100vh",
          pt: 8,
          px: 2,
          borderRight: "1px solid #ddd",
          position: "fixed",
        }}
      >
        {menuItems.map((item) => (
          <Box
            key={item.text}
            onClick={() => setSelectedMenu(item.text)}
            sx={{
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              p: 1.5,
              borderRadius: 1,
              backgroundColor: selectedMenu === item.text ? "primary.main" : "transparent",
              color: selectedMenu === item.text ? "white" : "text.primary",
              "&:hover": {
                backgroundColor:
                  selectedMenu === item.text ? "primary.dark" : "grey.100",
              },
              mb: 1,
            }}
          >
            <Box sx={{ mr: 2 }}>{item.icon}</Box>
            <Typography>{item.text}</Typography>
          </Box>
        ))}
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
          width: `calc(100% - ${drawerWidth}px)`,
        }}
      >
        {/* AppBar */}
        <AppBar position="fixed" sx={{ ml: `${drawerWidth}px`, width: `calc(100% - ${drawerWidth}px)` }}>
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" noWrap>
              Hotel Admin
            </Typography>
            <Box>
              <IconButton onClick={handleProfileClick} color="inherit">
                <Avatar alt="User" src="" />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleProfileClose}
              >
                <MenuItem onClick={handleLogout}>
                  <LogoutIcon sx={{ mr: 1 }} /> Logout
                </MenuItem>
              </Menu>
            </Box>
          </Toolbar>
        </AppBar>

        {/* Dashboard Content */}
        <Box sx={{ mt: 10, p: 3 }}>
          <Typography variant="h4" gutterBottom>
            {selectedMenu}
          </Typography>

          {selectedMenu === "Dashboard" && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              {/* KPI Cards */}
              {[{ title: "Total Bookings", value: "1,240" },
                { title: "Revenue", value: "$124,000" },
                { title: "Available Rooms", value: "120" },
                { title: "Occupancy Rate", value: "85%" }].map((kpi) => (
                <Card key={kpi.title} sx={{ flex: "1 1 220px", minWidth: 220, height: 130 }}>
                  <CardContent>
                    <Typography variant="h6">{kpi.title}</Typography>
                    <Typography variant="h4" fontWeight="bold">{kpi.value}</Typography>
                  </CardContent>
                </Card>
              ))}

              {/* Room Occupancy Trend */}
              <Card sx={{ flex: "2 1 600px", height: 350 }}>
                <CardContent sx={{ height: "100%" }}>
                  <Typography variant="h6">Room Occupancy Trend</Typography>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={occupancyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="booked" stroke="#8884d8" strokeWidth={2} />
                      <Line type="monotone" dataKey="available" stroke="#82ca9d" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Monthly Revenue */}
              <Card sx={{ flex: "1 1 300px", height: 350 }}>
                <CardContent sx={{ height: "100%" }}>
                  <Typography variant="h6">Monthly Revenue</Typography>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="revenue" fill="#ffc658" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Room Type Distribution */}
              <Card sx={{ flex: "1 1 300px", height: 350 }}>
                <CardContent sx={{ height: "100%" }}>
                  <Typography variant="h6">Room Type Distribution</Typography>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={roomTypeData} dataKey="value" nameKey="name" outerRadius={80} label>
                        {roomTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Booking Sources */}
              <Card sx={{ flex: "1 1 300px", height: 350 }}>
                <CardContent sx={{ height: "100%" }}>
                  <Typography variant="h6">Booking Sources</Typography>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={bookingSourceData} dataKey="value" nameKey="name" outerRadius={80} label>
                        {bookingSourceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
