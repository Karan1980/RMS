/* ============================================================
   MANAGE USERS
============================================================ */

// const USER_ROWS = [
//   { id: 1, name: "Arjun Sharma", avatar: "AS", avatarColor: "#1976d2", location: "Delhi", department: "Information Technology", position: "IT Head", email: "arjun.sharma@rtms.in", mobile: "+91 9811001100", status: "Active", createdAt: "12 Jan 2024" },
//   { id: 2, name: "Priya Mehta", avatar: "PM", avatarColor: "#7b1fa2", location: "Mumbai", department: "Finance & Accounts", position: "Finance Controller", email: "priya.mehta@rtms.in", mobile: "+91 9822002200", status: "Active", createdAt: "18 Feb 2024" },
//   { id: 3, name: "Rahul Verma", avatar: "RV", avatarColor: "#388e3c", location: "Bangalore", department: "Software Development", position: "Senior Developer", email: "rahul.verma@rtms.in", mobile: "+91 9833003300", status: "Inactive", createdAt: "05 Mar 2024" },
//   { id: 4, name: "Sneha Patel", avatar: "SP", avatarColor: "#f57c00", location: "Ahmedabad", department: "Human Resources", position: "HR Manager", email: "sneha.patel@rtms.in", mobile: "+91 9844004400", status: "Active", createdAt: "22 Mar 2024" },
//   { id: 5, name: "Karan Singh", avatar: "KS", avatarColor: "#c62828", location: "Lucknow", department: "Operations", position: "Operations Manager", email: "karan.singh@rtms.in", mobile: "+91 9855005500", status: "Active", createdAt: "10 Apr 2024" },
//   { id: 6, name: "Divya Nair", avatar: "DN", avatarColor: "#00838f", location: "Chennai", department: "Quality Assurance", position: "QA Lead", email: "divya.nair@rtms.in", mobile: "+91 9866006600", status: "Suspended", createdAt: "02 May 2024" },
//   { id: 7, name: "Amit Joshi", avatar: "AJ", avatarColor: "#5d4037", location: "Pune", department: "Cloud Services", position: "Cloud Architect", email: "amit.joshi@rtms.in", mobile: "+91 9877007700", status: "Active", createdAt: "14 May 2024" },
//   { id: 8, name: "Neha Gupta", avatar: "NG", avatarColor: "#ad1457", location: "Kolkata", department: "Safety & Compliance", position: "Safety Officer", email: "neha.gupta@rtms.in", mobile: "+91 9888008800", status: "Inactive", createdAt: "28 Jun 2024" },
//   { id: 9, name: "Vikram Rao", avatar: "VR", avatarColor: "#283593", location: "Hyderabad", department: "Information Technology", position: "IT Head", email: "vikram.rao@rtms.in", mobile: "+91 9899009900", status: "Active", createdAt: "07 Jul 2024" },
//   { id: 10, name: "Pooja Desai", avatar: "PD", avatarColor: "#558b2f", location: "Surat", department: "Human Resources", position: "HR Executive", email: "pooja.desai@rtms.in", mobile: "+91 9810101010", status: "Active", createdAt: "19 Aug 2024" },
// ];

const USER_ROWS = [
  {
    id: 1,
    name: "Arjun Sharma",
    avatar: "AS",
    avatarColor: "#1976d2",
    location: "Delhi",
    department: "Information Technology",
    position: "IT Head",
    email: "arjun.sharma@rtms.in",
    mobile: "+91 9811001100",
    createdAt: "12 Jan 2024",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Mehta",
    avatar: "PM",
    avatarColor: "#7b1fa2",
    location: "Mumbai",
    department: "Finance & Accounts",
    position: "Finance Controller",
    email: "priya.mehta@rtms.in",
    mobile: "+91 9822002200",
    createdAt: "18 Feb 2024",
    status: "Active",
  },
  {
    id: 3,
    name: "Rahul Verma",
    avatar: "RV",
    avatarColor: "#388e3c",
    location: "Bangalore",
    department: "Software Development",
    position: "Senior Developer",
    email: "rahul.verma@rtms.in",
    mobile: "+91 9833003300",
    createdAt: "05 Mar 2024",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sneha Patel",
    avatar: "SP",
    avatarColor: "#f57c00",
    location: "Ahmedabad",
    department: "Human Resources",
    position: "HR Manager",
    email: "sneha.patel@rtms.in",
    mobile: "+91 9844004400",
    createdAt: "22 Mar 2024",
    status: "Active",
  },
  {
    id: 5,
    name: "Karan Singh",
    avatar: "KS",
    avatarColor: "#c62828",
    location: "Lucknow",
    department: "Operations",
    position: "Operations Manager",
    email: "karan.singh@rtms.in",
    mobile: "+91 9855005500",
    createdAt: "10 Apr 2024",
    status: "Active",
  },
  {
    id: 6,
    name: "Divya Nair",
    avatar: "DN",
    avatarColor: "#00838f",
    location: "Chennai",
    department: "Quality Assurance",
    position: "QA Lead",
    email: "divya.nair@rtms.in",
    mobile: "+91 9866006600",
    createdAt: "02 May 2024",
    status: "Suspended",
  },
  {
    id: 7,
    name: "Amit Joshi",
    avatar: "AJ",
    avatarColor: "#5d4037",
    location: "Pune",
    department: "Cloud Services",
    position: "Cloud Architect",
    email: "amit.joshi@rtms.in",
    mobile: "+91 9877007700",
    createdAt: "14 May 2024",
    status: "Active",
  },
  {
    id: 8,
    name: "Neha Gupta",
    avatar: "NG",
    avatarColor: "#ad1457",
    location: "Kolkata",
    department: "Safety & Compliance",
    position: "Safety Officer",
    email: "neha.gupta@rtms.in",
    mobile: "+91 9888008800",
    createdAt: "28 Jun 2024",
    status: "Inactive",
  },
  {
    id: 9,
    name: "Vikram Rao",
    avatar: "VR",
    avatarColor: "#283593",
    location: "Hyderabad",
    department: "Information Technology",
    position: "IT Head",
    email: "vikram.rao@rtms.in",
    mobile: "+91 9899009900",
    createdAt: "07 Jul 2024",
    status: "Active",
  },
  {
    id: 10,
    name: "Pooja Desai",
    avatar: "PD",
    avatarColor: "#558b2f",
    location: "Surat",
    department: "Human Resources",
    position: "HR Executive",
    email: "pooja.desai@rtms.in",
    mobile: "+91 9810101010",
    createdAt: "19 Aug 2024",
    status: "Active",
  },
];

const STATUS_CONFIG = {
  Active: { bg: "#e8f5e9", color: "#2e7d32", dot: "#43a047" },
  Inactive: { bg: "#fff3e0", color: "#e65100", dot: "#fb8c00" },
  Suspended: { bg: "#fce4ec", color: "#b71c1c", dot: "#e53935" },
};

function ManageUsers() {
  const [search, setSearch] = React.useState("");
  const [filterStatus, setFilterStatus] = React.useState("");
  const [filterDept, setFilterDept] = React.useState("");
  const [selectedUser, setSelectedUser] = React.useState(null);
  const [users, setUsers] = React.useState(USER_ROWS);

  const handleStatusChange = (id, newStatus) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: newStatus } : u));
    setSelectedUser((prev) => prev ? { ...prev, status: newStatus } : null);
  };

  const allDepts = [...new Set(users.map((r) => r.department))];

  const filtered = users.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.location.toLowerCase().includes(q);
    const matchStatus = !filterStatus || r.status === filterStatus;
    const matchDept = !filterDept || r.department === filterDept;
    return matchSearch && matchStatus && matchDept;
  });

  return (
    <>
      <PageTitle
        title="Manage Users"
        subtitle="View and manage all registered users in the system."
      />

      {/* <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" }, gap: 2, mb: 3 }}>
        {[
          { label: "Total Users", value: USER_ROWS.length, color: "#023861", bg: "#e8f0f7" },
          { label: "Active", value: USER_ROWS.filter(r => r.status === "Active").length, color: "#2e7d32", bg: "#e8f5e9" },
          { label: "Inactive", value: USER_ROWS.filter(r => r.status === "Inactive").length, color: "#e65100", bg: "#fff3e0" },
          { label: "Suspended", value: USER_ROWS.filter(r => r.status === "Suspended").length, color: "#b71c1c", bg: "#fce4ec" },
        ].map((s) => (
          <Box key={s.label} sx={{ bgcolor: s.bg, borderRadius: "12px", p: 2, border: "1px solid rgba(2,56,97,0.08)" }}>
            <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color: s.color, textTransform: "uppercase", letterSpacing: 0.6 }}>{s.label}</Typography>
            <Typography sx={{ fontSize: "1.8rem", fontWeight: 800, color: s.color, lineHeight: 1.2 }}>{s.value}</Typography>
          </Box>
        ))}
      </Box> */}

      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 2,
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
        {/* <TextField
          size="small"
          placeholder="Search name, email, location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            minWidth: 240,
            "& .MuiOutlinedInput-root": { borderRadius: "8px" },
          }}
        /> */}

        <FormControl size="small" sx={{ minWidth: 240 }}>
          <InputLabel>Location</InputLabel>
          <Select
            value={search}
            label="Location"
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              borderRadius: "8px",
            }}
          >
            <MenuItem value="">All Locations</MenuItem>

            {[...new Set(USER_ROWS.map((user) => user.location))].map(
              (location) => (
                <MenuItem key={location} value={location}>
                  {location}
                </MenuItem>
              ),
            )}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 240 }}>
          <InputLabel>Status</InputLabel>
          <Select
            label="Status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            sx={{ borderRadius: "8px" }}
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
            <MenuItem value="Suspended">Suspended</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 240 }}>
          <InputLabel>Department</InputLabel>
          <Select
            label="Department"
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            sx={{ borderRadius: "8px" }}
          >
            <MenuItem value="">All Departments</MenuItem>
            {allDepts.map((d) => (
              <MenuItem key={d} value={d}>
                {d}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Card
        sx={{
          borderRadius: "14px",
          border: "1px solid rgba(2,56,97,0.08)",
          boxShadow: "0 4px 24px rgba(2,56,97,0.08)",
          overflow: "hidden",
        }}
      >
        <Box sx={{ overflowX: "auto" }}>
          <table
            style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}
          >
            <thead>
              <tr
                style={{
                  background: "linear-gradient(90deg, #023861, #035a96)",
                }}
              >
                {[
                  "#",
                  "User",
                  "Location",
                  "Department",
                  "Position",
                  "Contact",
                  "Created",
                  "Status",
                ].map((col) => (
                  <th
                    key={col}
                    style={{
                      padding: "13px 14px",
                      textAlign:
                        col === "#" || col === "Action" || col === "Status"
                          ? "center"
                          : "left",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.9)",
                      textTransform: "uppercase",
                      letterSpacing: 0.7,
                      whiteSpace: "nowrap",
                      width:
                        col === "#" ? 44 : col === "Action" ? 90 : undefined,
                    }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    style={{
                      textAlign: "center",
                      padding: "36px",
                      fontSize: "0.85rem",
                      color: "#94a3b8",
                    }}
                  >
                    No users found
                  </td>
                </tr>
              ) : (
                filtered.map((row, i) => {
                  const sc = STATUS_CONFIG[row.status];
                  return (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedUser(row)}
                      style={{
                        borderBottom: "1px solid #f0f4f8",
                        background: i % 2 === 0 ? "#fff" : "#fafcff",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#f0f7ff")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background =
                          i % 2 === 0 ? "#fff" : "#fafcff")
                      }
                    >
                      <td
                        style={{
                          padding: "12px 14px",
                          textAlign: "center",
                          fontSize: "0.78rem",
                          color: "#94a3b8",
                          fontWeight: 600,
                        }}
                      >
                        {i + 1}
                      </td>

                      <td style={{ padding: "12px 14px" }}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                          }}
                        >
                          <Box
                            sx={{
                              width: 38,
                              height: 38,
                              borderRadius: "50%",
                              bgcolor: row.avatarColor,
                              color: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              flexShrink: 0,
                              boxShadow: `0 2px 8px ${row.avatarColor}55`,
                              border: "2.5px solid #fff",
                              outline: `2px solid ${row.avatarColor}33`,
                            }}
                          >
                            {row.avatar}
                          </Box>
                          <Box>
                            <Typography
                              sx={{
                                fontSize: "0.85rem",
                                fontWeight: 700,
                                color: "#1e293b",
                                lineHeight: 1.2,
                              }}
                            >
                              {row.name}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "0.72rem", color: "#94a3b8" }}
                            >
                              ID-{String(row.id).padStart(4, "0")}
                            </Typography>
                          </Box>
                        </Box>
                      </td>

                      <td style={{ padding: "12px 14px" }}>
                        <Typography
                          sx={{ fontSize: "0.82rem", color: "#475569" }}
                        >
                          {row.location}
                        </Typography>
                      </td>

                      <td style={{ padding: "12px 14px" }}>
                        <Typography
                          sx={{
                            fontSize: "0.82rem",
                            color: "#475569",
                            maxWidth: 160,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {row.department}
                        </Typography>
                      </td>

                      <td style={{ padding: "12px 14px" }}>
                        <Box
                          sx={{
                            display: "inline-block",
                            bgcolor: "rgba(2,56,97,0.07)",
                            color: "#023861",
                            borderRadius: "6px",
                            px: 1,
                            py: 0.3,
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {row.position}
                        </Box>
                      </td>

                      <td style={{ padding: "12px 14px" }}>
                        <Typography
                          sx={{ fontSize: "0.78rem", color: "#475569" }}
                        >
                          {row.email}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.75rem",
                            color: "#94a3b8",
                            mt: 0.3,
                          }}
                        >
                          {row.mobile}
                        </Typography>
                      </td>

                      <td style={{ padding: "12px 14px" }}>
                        <Typography
                          sx={{
                            fontSize: "0.78rem",
                            color: "#64748b",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {row.createdAt}
                        </Typography>
                      </td>

                      <td style={{ padding: "12px 14px", textAlign: "center" }}>
                        <Box
                          sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 0.6,
                            bgcolor: sc.bg,
                            color: sc.color,
                            borderRadius: "20px",
                            px: 1.2,
                            py: 0.4,
                            fontSize: "0.72rem",
                            fontWeight: 700,
                          }}
                        >
                          <Box
                            sx={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              bgcolor: sc.dot,
                              flexShrink: 0,
                            }}
                          />
                          {row.status}
                        </Box>
                      </td>

                      {/* <td style={{ padding: "12px 14px" }}>
                        <Typography
                          sx={{
                            fontSize: "0.78rem",
                            color: "#64748b",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {row.createdAt}
                        </Typography>
                      </td> */}

                      {/* <td style={{ padding: "12px 14px", textAlign: "center" }}>
                        <Box sx={{ display: "flex", gap: 0.5, justifyContent: "center" }}>
                          <Tooltip title="Edit">
                            <IconButton size="small" sx={{ p: "6px", color: "#1976d2", "&:hover": { bgcolor: "#e3f2fd" }, borderRadius: "7px" }}>
                              <EditRoundedIcon sx={{ fontSize: "1.1rem" }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton size="small" sx={{ p: "6px", color: "#d32f2f", "&:hover": { bgcolor: "#ffebee" }, borderRadius: "7px" }}>
                              <DeleteOutlineRoundedIcon sx={{ fontSize: "1.1rem" }} />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </td> */}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </Box>
        <Box
          sx={{
            px: 2.5,
            py: 1.5,
            borderTop: "1px solid #f0f4f8",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>
            Showing {filtered.length} of {USER_ROWS.length} users
          </Typography>
          <Typography sx={{ fontSize: "0.72rem", color: "#cbd5e1" }}>
            RTMS User Management
          </Typography>
        </Box>
      </Card>

      <UserDetailModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
        onStatusChange={handleStatusChange}
      />
    </>
  );
}

import React, { useState, useRef } from "react";
import {Box,Card,CardContent,Typography,Button,Divider,TextField,Select,MenuItem,FormControl,InputLabel,Switch,IconButton,Avatar,Tooltip,} from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import CorporateFareRoundedIcon from "@mui/icons-material/CorporateFareRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import DevicesOtherRoundedIcon from "@mui/icons-material/DevicesOtherRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import MailRoundedIcon from "@mui/icons-material/MailRounded";
import AltRouteRoundedIcon from "@mui/icons-material/AltRouteRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import LocationCityRoundedIcon from "@mui/icons-material/LocationCityRounded";
import ManageAccountsRoundedIcon from "@mui/icons-material/ManageAccountsRounded";
import SettingsApplicationsRoundedIcon from "@mui/icons-material/SettingsApplicationsRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded";
import ApprovalRoundedIcon from "@mui/icons-material/ApprovalRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import ForwardToInboxRoundedIcon from "@mui/icons-material/ForwardToInboxRounded";

import PageContainer from "../../components/HOC/PageContainer";
import ManageServer from "./ManageServer";
import LookAndFeels from "./LookAndFeels";
import { center } from "@antv/g2plot/lib/plots/sankey/sankey";
import UserDetailModal from "./UserDetailModal";

function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [mobileSidebar, setMobileSidebar] = useState(false);

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <DashboardRoundedIcon />,
    },
    {
      id: "organization",
      label: "Add Head Office",
      icon: <BusinessRoundedIcon />,
    },
    {
      id: "Zone",
      label: "Add Zone Office",
      icon: <LocationCityRoundedIcon />,
    },
    {
      id: "company",
      label: "Add Company",
      icon: <ApartmentRoundedIcon />,
    },
    {
      id: "department",
      label: "Add Department",
      icon: <AccountTreeRoundedIcon />,
    },
    {
      id: "position",
      label: "Add Positions",
      icon: <BadgeRoundedIcon />,
    },
    {
      id: "e",
      label: "Manager Users ",
      icon: <ManageAccountsRoundedIcon />,
    },
    {
      id: "approval",
      label: "Approval Chain",
      icon: <ApprovalRoundedIcon />,
    },
    {
      id: "forwarding",
      label: "Alarm Routing",
      icon: <AltRouteRoundedIcon />,
    },
    {
      id: "f",
      label: "Manage Server",
      icon: <SettingsApplicationsRoundedIcon />,
    },
    {
      id: "g",
      label: "Look & Feels",
      icon: <AutoAwesomeRoundedIcon />,
    },
    {
      id: "n",
      label: "Node Manager",
      icon: <AccountTreeRoundedIcon />,
    },
    {
      id: "a",
      label: "Device Manager",
      icon: <DevicesOtherRoundedIcon />,
    },
    {
      id: "s",
      label: "TAG Database",
      icon: <StorageRoundedIcon />,
    },
  ];

  const renderContent = () => {  
    switch (activeMenu) {
      case "organization":
        return <OrganizationSetup />;

      case "company":
        return <CompanySetup />;

      case "Zone":
        return <ZoneOffice />;

      case "department":
        return <DepartmentSetup />;

      case "position":
        return <PositionSetup />;

      case "approval":
        return <ApprovalChain />;

      case "forwarding":
        return <MessageForwarding />;

      case "e":
        return <ManageUsers />;

      case "f":
        return <ManageServer />;

      case "g":
        return <LookAndFeels />;

      case "a":
        return <DeviceManager />;

      case "n":
        return <NodeManager />;

      default:
        return <DashboardHome />;
    }
  };

  return (
    <PageContainer showheader="true" showfooter="true">
      <Box
        sx={{
          minHeight: "100%",
          display: "flex",
          position: "relative",
          bgcolor: "#f5f8fb",
        }}
      >
        {/* Mobile Menu Button */}
        <IconButton
          onClick={() => setMobileSidebar(!mobileSidebar)}
          sx={{
            display: {
              xs: "flex",
              md: "none",
            },
            position: "absolute",
            top: 12,
            left: 12,
            zIndex: 20,
            bgcolor: "#fff",
            color: "#023861",
            boxShadow: "0 3px 12px rgba(2,56,97,0.15)",
          }}
        >
          <MenuRoundedIcon />
        </IconButton>

        {/* ================= SIDEBAR ================= */}

        <Box
          sx={{
            width: 260,
            flexShrink: 0,
            bgcolor: "#fff",
            borderRight: "1px solid rgba(2,56,97,0.08)",
            boxShadow: "3px 0 18px rgba(2,56,97,0.06)",

            display: {
              xs: mobileSidebar ? "block" : "none",
              md: "block",
            },

            position: {
              xs: "absolute",
              md: "relative",
            },

            zIndex: 10,

            height: {
              xs: "100%",
              md: "auto",
            },
          }}
        >
          {/* Sidebar Header */}
          <Box
            sx={{
              px: 2.2,
              py: 2.2,
              background: "linear-gradient(135deg, #023861, #035a96)",
              color: "#fff",
            }}
          >
            <Typography
              sx={{ fontSize: "1.15rem", fontWeight: 700, letterSpacing: 0.4 }}
            >
              Admin Dashboard
            </Typography>
            <Typography sx={{ fontSize: "0.72rem", opacity: 0.8, mt: 0.4 }}>
              RTMS Administration
            </Typography>
          </Box>
          {/* Sidebar Menu */}
          <Box sx={{ p: 1.2 }}>
            {menuItems.map((item) => {
              const active = activeMenu === item.id;

              return (
                <Box
                  key={item.id}
                  onClick={() => {
                    setActiveMenu(item.id);
                    setMobileSidebar(false);
                  }}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.3,
                    px: 1.5,
                    py: 1.15,
                    mb: 0.5,
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: active ? "#fff" : "#38546b",
                    background: active   
                      ? "linear-gradient(90deg, #023861, #035a96)"
                      : "transparent",
                    boxShadow: active ? "0 4px 12px rgba(2,56,97,0.2)" : "none",
                    transition: "0.2s",
                    "&:hover": {
                      bgcolor: active ? undefined : "rgba(2,56,97,0.06)",
                    },
                  }}
                >
                  {React.cloneElement(item.icon, {
                    sx: { fontSize: "1.25rem" },
                  })}
                  <Typography
                    sx={{ fontSize: "1rem", fontWeight: active ? 600 : 500 }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
        {/* MAIN CONTENT  */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            overflow: "auto",
            // ✅ Mobile fix
            pt: {
              xs: 8,
              md: 4,
            },

            px: {
              xs: 2,
              sm: 3,
              md: 4,
            },

            pb: {
              xs: 2,
              sm: 3,
              md: 4,
            },
          }}
        >
          {renderContent()}
        </Box>
      </Box>
    </PageContainer>
  );
}
//  DASHBOARD HOME
function DashboardHome() {
  return (
    <>
      <PageTitle
        title="Admin Dashboard"
        subtitle="Manage RTMS configuration and administrative settings."
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          gap: 2,
        }}
      >
        <SummaryCard
          icon={<BusinessRoundedIcon />}
          title="Organizations"
          value="1"
        />

        <SummaryCard
          icon={<ApartmentRoundedIcon />}
          title="Companies"
          value="28"
        />

        <SummaryCard
          icon={<AccountTreeRoundedIcon />}
          title="Departments"
          value="64"
        />

        <SummaryCard
        icon={<BadgeRoundedIcon />} 
        title="Positions" 
        value="96" />

        <SummaryCard
          icon={<ApprovalRoundedIcon />}
          title="Approval Chains"
          value="11"
        />

        {/* <SummaryCard
          icon={<ForwardToInboxRoundedIcon />}
          title="Forwarding Rules"
          value="24"
        /> */}
      </Box>
    </>
  );
}

/* ============================================================
   ORGANIZATION SETUP
============================================================ */

const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Singapore",
  "UAE",
  "Saudi Arabia",
  "Japan",
  "China",
  "Russia",
  "Brazil",
  "South Africa",
];

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const DISTRICTS_BY_STATE = {
  "Uttar Pradesh": [
    "Lucknow",
    "Kanpur",
    "Agra",
    "Varanasi",
    "Prayagraj",
    "Meerut",
    "Noida",
    "Ghaziabad",
    "Bareilly",
    "Aligarh",
  ],
  Maharashtra: [
    "Mumbai",
    "Pune",
    "Nagpur",
    "Nashik",
    "Aurangabad",
    "Solapur",
    "Thane",
    "Kolhapur",
  ],
  Delhi: [
    "Central Delhi",
    "East Delhi",
    "New Delhi",
    "North Delhi",
    "North East Delhi",
    "North West Delhi",
    "South Delhi",
    "South East Delhi",
    "South West Delhi",
    "West Delhi",
  ],
  Karnataka: [
    "Bengaluru Urban",
    "Mysuru",
    "Mangaluru",
    "Hubballi",
    "Belagavi",
    "Kalaburagi",
  ],
  Gujarat: [
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Bhavnagar",
    "Jamnagar",
  ],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Bikaner"],
  "Tamil Nadu": [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Tiruchirappalli",
    "Salem",
    "Tirunelveli",
  ],
  "West Bengal": [
    "Kolkata",
    "Howrah",
    "Darjeeling",
    "Siliguri",
    "Asansol",
    "Durgapur",
  ],
};

const TIMEZONES = [
  { value: "Asia/Kolkata", label: "(UTC+05:30) India Standard Time" },
  { value: "Asia/Dubai", label: "(UTC+04:00) Gulf Standard Time" },
  { value: "Asia/Singapore", label: "(UTC+08:00) Singapore Time" },
  { value: "Europe/London", label: "(UTC+00:00) Greenwich Mean Time" },
  { value: "America/New_York", label: "(UTC-05:00) Eastern Time" },
  { value: "America/Los_Angeles", label: "(UTC-08:00) Pacific Time" },
  { value: "UTC", label: "(UTC+00:00) Coordinated Universal Time" },
];

function SectionLabel({ icon, label }) {
  return (
    <Box
      sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5, mt: 0.5 }}
    >
      <Box sx={{ color: "#035a96", display: "flex" }}>{icon}</Box>
      <Typography
        sx={{
          fontSize: "0.82rem",
          fontWeight: 700,
          color: "#035a96",
          textTransform: "uppercase",
          letterSpacing: 0.8,
        }}
      >
        {label}
      </Typography>
      <Box
        sx={{ flex: 1, height: "1px", bgcolor: "rgba(2,56,97,0.1)", ml: 1 }}
      />
    </Box>
  );
}

function OrganizationSetup() {
  const [logoPreview, setLogoPreview] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const fileRef = useRef();

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (file) setLogoPreview(URL.createObjectURL(file));
  };

  const districts = DISTRICTS_BY_STATE[selectedState] || [];

  return (
    <>
      <PageTitle
        title="Organization Setup"
        subtitle="Configure your organization profile, address, and contact details."
      />

      <SetupCard title="Organization Information" lockIcon>    
        <Box sx= {{ display: "flex", flexdirection: "column",gap: 2, mt: 1 }}> 
            
        </Box>
        {/* Logo Upload */}
        <SectionLabel
          icon={<CorporateFareRoundedIcon sx={{ fontSize: "1rem" }} />}
          label="Branding"
        /> 
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2.5,
            mb: 3,
            p: 2,
            bgcolor: "#f8fbfd",
            borderRadius: "10px",
            border: "1px dashed rgba(2,56,97,0.2)",
          }}
        >
          <Avatar
            src={logoPreview}
            variant="rounded"
            sx={{
              width: 80,
              height: 80,
              bgcolor: "#e8f0f7",
              border: "2px solid rgba(2,56,97,0.15)",
              fontSize: "2rem",
            }}
          >
            {!logoPreview && (
              <CorporateFareRoundedIcon
                sx={{ fontSize: "2.2rem", color: "#035a96" }}
              />
            )}
          </Avatar>
          <Box>
            <Typography
              sx={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#023861",
                mb: 0.4,
              }}
            >
              Organization Logo
            </Typography>
            <Typography sx={{ fontSize: "0.75rem", color: "#718096", mb: 1 }}>
              PNG, JPG up to 2MB. Recommended 200×200px
            </Typography>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleLogo}
            />
            <Button
              size="small"
              variant="outlined"
              startIcon={<CloudUploadOutlinedIcon />}
              onClick={() => fileRef.current.click()}
              sx={{
                borderColor: "#035a96",
                color: "#035a96",
                textTransform: "none",
                fontWeight: 600,
                borderRadius: "7px",
                fontSize: "0.78rem",
              }}
            >
              Upload Logo
            </Button>
          </Box>
        </Box>

        {/* Basic Info */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2,
            mb: 2,
          }}
        >
          <TextField fullWidth label="Organization Name" size="small" required />
          <TextField fullWidth label="Application Name" size="small" required />
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2,
            mb: 2,
          }}
        >
          <TextField fullWidth label="Tax ID" size="small" />
          <TextField fullWidth label="CIN / PAN" size="small" />
        </Box>

        {/* Address + Contact */}
        <SectionLabel
          icon={<LocationOnOutlinedIcon sx={{ fontSize: "1rem" }} />}
          label="Address & Contact"
        />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
            mb: 2,
          }}
        >
          <TextField fullWidth label="Address Line 1" size="small" required />
          <TextField fullWidth label="Address Line 2" size="small" />
          <TextField fullWidth label="Landmark" size="small" />
          <TextField
            fullWidth
            label="Contact Number"
            size="small"
            required
            inputProps={{ maxLength: 10 }}
            InputProps={{
              startAdornment: (
                <Typography
                  sx={{ mr: 0.5, color: "#555", fontSize: "0.85rem" }}
                >
                  +91
                </Typography>
              ), 
            }}
          />
          <TextField
            fullWidth
            label="Email ID"
            size="small"
            type="email"
            required
          />
          <FormControl fullWidth size="small" required>
            <InputLabel>Timezone</InputLabel>
            <Select label="Timezone" defaultValue="Asia/Kolkata">
              {TIMEZONES.map((tz) => (
                <MenuItem key={tz.value} value={tz.value}>
                  {tz.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr 1fr 1fr",
            },
            gap: 2,
            mb: 2,
          }}
        >
          <FormControl fullWidth size="small" required>
            <InputLabel>Country</InputLabel>
            <Select
              label="Country"
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setSelectedState("");
              }}
            >
              {COUNTRIES.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small" required>
            <InputLabel>State</InputLabel>
            <Select
              label="State"
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
              }}
            >
              {INDIAN_STATES.map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small" disabled={!selectedState}>
            <InputLabel>District</InputLabel>
            <Select label="District" defaultValue="">
              {districts.map((d) => (
                <MenuItem key={d} value={d}>
                  {d}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Pincode"
            size="small"
            inputProps={{ maxLength: 6, pattern: "[0-9]*" }}
          />
        </Box>

        <Box mt={3} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            sx={primaryButton}
          >
            Save Organization
          </Button>
        </Box>
      </SetupCard>

      <DataTableCard
        title="Existing Organizations"
        columns={[
          "#",
          "Organization Name",
          "Address",
          "Email Address",
          "Mobile",
          "Tax ID",
          "Action",
        ]}
        editOnly
        lockAction
        rows={[
          {
            "#": 1,
            "Organization Name": "RTMS Global Pvt Ltd",
            Address: "123 Main Street, New York, NY 10001",
            "Email Address": "admin@rtmsglobal.com",
            Mobile: "+91 9876543210",
            "Tax ID": "AABCT1234C",
            Country: "India",
            State: "Uttar Pradesh",
          },
        ]}
      />
    </>
  );
}

/* ===========================================================
  Zone OFFICE
============================================================ */
function ZoneOffice() {
  const [logoPreview, setLogoPreview] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");

  const fileRef = useRef();

  const handleLogo = (e) => {
    const file = e.target.files[0];

    if (file) {
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const districts = DISTRICTS_BY_STATE[selectedState] || [];

  return (
    <>
      <PageTitle
        title="Zonal Office Setup"
        subtitle="Create and manage zone offices under your organization."
      />

      <SetupCard title="Zone Office Information" lockIcon>
        {/* Office Branding */}
        <SectionLabel
          icon={<BusinessRoundedIcon sx={{ fontSize: "1rem" }} />}
          label="Office Branding"
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2.5,
            mb: 3,
            p: 2,
            bgcolor: "#f8fbfd",
            borderRadius: "10px",
            border: "1px dashed rgba(2,56,97,0.2)",
          }}
        >
          <Avatar
            src={logoPreview}
            variant="rounded"
            sx={{
              width: 80,
              height: 80,
              bgcolor: "#e8f0f7",
              border: "2px solid rgba(2,56,97,0.15)",
              fontSize: "2rem",
            }}
          >
            {!logoPreview && (
              <BusinessRoundedIcon
                sx={{
                  fontSize: "2.2rem",
                  color: "#035a96",
                }}
              />
            )}
          </Avatar>
        </Box>

        {/* Basic Information */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 2,
            mb: 2,
          }}
        >
          <FormControl fullWidth size="small" required>
            <InputLabel>Organization</InputLabel>

            <Select
              label="Oraganization"
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
            >
              <MenuItem value="company1">RTMS Global Pvt Ltd</MenuItem>
            </Select>
          </FormControl>

          <TextField fullWidth label="Zone Office Name" size="small" required />
          <TextField fullWidth label="Tax ID" size="small" />
          <TextField fullWidth label="CIN / PAN" size="small" />
        </Box>

        {/* Address & Contact */}
        <SectionLabel
          icon={<LocationOnOutlinedIcon sx={{ fontSize: "1rem" }} />}
          label="Address & Contact"
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
            },
            gap: 2,
            mb: 2,
          }}
        >
          <TextField fullWidth label="Address Line 1" size="small" required />

          <TextField fullWidth label="Address Line 2" size="small" />

          <TextField fullWidth label="Landmark" size="small" />

          <TextField
            fullWidth
            label="Contact Number"
            size="small"
            required
            inputProps={{
              maxLength: 10,
            }}
            InputProps={{
              startAdornment: (
                <Typography
                  sx={{
                    mr: 0.5,
                    color: "#555",
                    fontSize: "0.85rem",
                  }}
                >
                  +91
                </Typography>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Email ID"
            size="small"
            type="email"
            required
          />

          <FormControl fullWidth size="small" required>
            <InputLabel>Timezone</InputLabel>

            <Select label="Timezone" defaultValue="Asia/Kolkata">
              {TIMEZONES.map((tz) => (
                <MenuItem key={tz.value} value={tz.value}>
                  {tz.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Location */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr 1fr 1fr",
            },
            gap: 2,
            mb: 2,
          }}
        >
          <FormControl fullWidth size="small" required>
            <InputLabel>Country</InputLabel>

            <Select
              label="Country"
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setSelectedState("");
                setSelectedDistrict("");
              }}
            >
              {COUNTRIES.map((country) => (
                <MenuItem key={country} value={country}>
                  {country}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small" required>
            <InputLabel>State</InputLabel>

            <Select
              label="State"
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedDistrict("");
              }}
            >
              {INDIAN_STATES.map((state) => (
                <MenuItem key={state} value={state}>
                  {state}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small" disabled={!selectedState}>
            <InputLabel>District</InputLabel>

            <Select
              label="District"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
            >
              {districts.map((district) => (
                <MenuItem key={district} value={district}>
                  {district}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Pincode"
            size="small"
            inputProps={{
              maxLength: 6,
              pattern: "[0-9]*",
            }}
          />
        </Box>

        {/* Add Button */}
        <Box mt={3} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            sx={primaryButton}
          >
            Add Zone Office
          </Button>
        </Box>
      </SetupCard>

      <DataTableCard
        title="Existing Zone Offices"
        lockAction
        columns={[
          "#",
          "Zonal Office",
          "Address",
          "Email Address",
          "Mobile",
          "Tax ID",
          "Action",
        ]}
        rows={[
          {
            "#": 1,
            "Zonal Office": "North Zone Office",
            Address: "12, Civil Lines, Lucknow",
            "Email Address": "north@rtmsglobal.com",
            Mobile: "+91 9871234560",
            "Tax ID": "AABCN1234A",
          },
          {
            "#": 2,
            "Zonal Office": "West Zone Office",
            Address: "45, Nariman Point, Mumbai",
            "Email Address": "west@techvision.in",
            Mobile: "+91 9823456701",
            "Tax ID": "AABCW5678B",
          },
          {
            "#": 3,
            "Zonal Office": "South Zone Office",
            Address: "78, MG Road, Bengaluru",
            "Email Address": "south@adroid.com",
            Mobile: "+91 9934567812",
            "Tax ID": "AABCS9012C",
          },
          {
            "#": 4,
            "Zonal Office": "East Zone Office",
            Address: "33, Park Street, Kolkata",
            "Email Address": "east@rtmsglobal.com",
            Mobile: "+91 9845678923",
            "Tax ID": "AABCE3456D",
          },
        ]}
      />
    </>
  );
}
/* ============================================================
   COMPANY SETUP
============================================================ */

const COMPANY_ROWS = [
  {
    "#": 1,
    "Zonal Office": "North Zone Office",
    "Company Name": "TATA Steel Pvt Ltd",
    Address: "Plot 5, Industrial Area, Kanpur",
    "Email Address": "hr@tatasteel.com",
    Mobile: "+91 9811223344",
    "Tax ID": "AABCT1234A",
  },
  {
    "#": 2,
    "Zonal Office": "West Zone Office",
    "Company Name": "Reliance Industries",
    Address: "Maker Chambers, Nariman Point, Mumbai",
    "Email Address": "info@reliance.com",
    Mobile: "+91 9822334455",
    "Tax ID": "AABCR5678B",
  },
  {
    "#": 3,
    "Zonal Office": "South Zone Office",
    "Company Name": "Infosys Ltd",
    Address: "Electronics City, Phase 1, Bengaluru",
    "Email Address": "contact@infosys.com",
    Mobile: "+91 9833445566",
    "Tax ID": "AABCI9012C",
  },
  {
    "#": 4,
    "Zonal Office": "South Zone Office",
    "Company Name": "Wipro Technologies",
    Address: "Sarjapur Road, Bengaluru",
    "Email Address": "hr@wipro.com",
    Mobile: "+91 9844556677",
    "Tax ID": "AABCW3456D",
  },
  {
    "#": 5,
    "Zonal Office": "East Zone Office",
    "Company Name": "Coal India Ltd",
    Address: "Coal Bhawan, New Town, Kolkata",
    "Email Address": "admin@coalindia.in",
    Mobile: "+91 9855667788",
    "Tax ID": "AABCC7890E",
  },
];

const ZONE_OPTIONS = [
  "Head Office",
  "North Zone Office",
  "West Zone Office",
  "South Zone Office",
  "East Zone Office",
];

function CompanySetup() {
  const [logoPreview, setLogoPreview] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [filterZone, setFilterZone] = useState("");
  const [searchCompany, setSearchCompany] = useState("");
  const fileRef = useRef();

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (file) setLogoPreview(URL.createObjectURL(file));
  };

  const districts = DISTRICTS_BY_STATE[selectedState] || [];

  const filteredCompanyRows = COMPANY_ROWS.filter((r) => {
    const zoneMatch = !filterZone || r["Zonal Office"] === filterZone;
    const nameMatch = r["Company Name"]
      .toLowerCase()
      .includes(searchCompany.toLowerCase());
    return zoneMatch && nameMatch;
  }).map((r, i) => ({ ...r, "#": i + 1 }));

  return (
    <>
      <PageTitle
        title="Company Setup"
        subtitle="Configure companies under your organization."
      />

      <SetupCard title="Company Information" lockIcon>
        {/* Logo Upload */}
        <SectionLabel
          icon={<CorporateFareRoundedIcon sx={{ fontSize: "1rem" }} />}
          label="Branding"
        />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2.5,
            mb: 3,
            p: 2,
            bgcolor: "#f8fbfd",
            borderRadius: "10px",
            border: "1px dashed rgba(2,56,97,0.2)",
          }}
        >
          <Avatar
            src={logoPreview}
            variant="rounded"
            sx={{
              width: 80,
              height: 80,
              bgcolor: "#e8f0f7",
              border: "2px solid rgba(2,56,97,0.15)",
              fontSize: "2rem",
            }}
          >
            {!logoPreview && (
              <CorporateFareRoundedIcon
                sx={{ fontSize: "2.2rem", color: "#035a96" }}
              />
            )}
          </Avatar>
        </Box>

        {/* Basic Info */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2,
            mb: 2,
          }}
        >
          <FormControl fullWidth size="small" required>
            <InputLabel>zonal Office</InputLabel>

            <Select
              label="zonal office"
              value={""}
              onChange={(e) => setSelectedCompany(e.target.value)}
            >
              <MenuItem value="company1">zone 1</MenuItem>
              <MenuItem value="company2">zone 2</MenuItem>
              <MenuItem value="company3">zone 3</MenuItem>
            </Select>
          </FormControl>
          <TextField fullWidth label="Company Name" size="small" required />
          <TextField fullWidth label="Tax ID" size="small" />
          <TextField fullWidth label="CIN / PAN" size="small" />
        </Box>

        {/* Address + Contact */}
        <SectionLabel
          icon={<LocationOnOutlinedIcon sx={{ fontSize: "1rem" }} />}
          label="Address & Contact"
        />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
            mb: 2,
          }}
        >
          <TextField fullWidth label="Address Line 1" size="small" required />
          <TextField fullWidth label="Address Line 2" size="small" />
          <TextField fullWidth label="Landmark" size="small" />
          <TextField
            fullWidth
            label="Contact Number"
            size="small"
            required
            inputProps={{ maxLength: 10 }}
            InputProps={{
              startAdornment: (
                <Typography
                  sx={{ mr: 0.5, color: "#555", fontSize: "0.85rem" }}
                >
                  +91
                </Typography>
              ),
            }}
          />
          <TextField
            fullWidth
            label="Email ID"
            size="small"
            type="email"
            required
          />
          <FormControl fullWidth size="small" required>
            <InputLabel>Timezone</InputLabel>
            <Select label="Timezone" defaultValue="Asia/Kolkata">
              {TIMEZONES.map((tz) => (
                <MenuItem key={tz.value} value={tz.value}>
                  {tz.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr 1fr 1fr",
            },
            gap: 2,
            mb: 2,
          }}
        >
          <FormControl fullWidth size="small" required>
            <InputLabel>Country</InputLabel>
            <Select
              label="Country"
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setSelectedState("");
              }}
            >
              {COUNTRIES.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small" required>
            <InputLabel>State</InputLabel>
            <Select
              label="State"
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
              }}
            >
              {INDIAN_STATES.map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small" disabled={!selectedState}>
            <InputLabel>District</InputLabel>
            <Select label="District" defaultValue="">
              {districts.map((d) => (
                <MenuItem key={d} value={d}>
                  {d}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Pincode"
            size="small"
            inputProps={{ maxLength: 6, pattern: "[0-9]*" }}
          />
        </Box>

        <Box mt={3} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            sx={primaryButton}
          >
            Add company
          </Button>
        </Box>
      </SetupCard>

      <Card
        sx={{
          borderRadius: "12px",
          border: "1px solid rgba(2,56,97,0.08)",
          boxShadow: "0 5px 20px rgba(2,56,97,0.07)",
          mb: 2.5,
        }}
      >
        <CardContent sx={{ p: { xs: 1.5, sm: 2.5 } }}>
          <Typography
            sx={{
              fontSize: "0.95rem",
              fontWeight: 700,
              color: "#023861",
              mb: 2,
            }}
          >
            Existing Companies
          </Typography>
          {/* Filter Bar */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2, mt: 2 }}>
           <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Zonal Office</InputLabel>
              <Select
                label="Zonal Office"
                value={filterZone}
                onChange={(e) => setFilterZone(e.target.value)}
              >
                <MenuItem value="">All</MenuItem>
                {ZONE_OPTIONS.map((z) => (
                  <MenuItem key={z} value={z}>
                    {z}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          {/* Table */}
          <Box sx={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: 600,
                tableLayout: "fixed",
              }}
            >
              <thead>
                <tr style={{ background: "linear-gradient(90deg,#023861,#035a96)" }}>
                  {[
                    "#",
                    "Zonal Office",
                    "Company Name",
                    "Address",
                    "Email Address",
                    "Mobile",
                    "Tax ID",
                    "Action",
                  ].map((col) => {
                    const cw = COL_WIDTHS[col];
                    return (
                      <th
                        key={col}
                        style={{
                          padding: "12px 14px",
                          textAlign: cw?.textAlign ?? "left",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          color: "rgba(255,255,255,0.9)",
                          textTransform: "uppercase",
                          letterSpacing: 0.7,
                          whiteSpace: "nowrap",
                          width: cw?.width ?? undefined,
                        }}
                      >
                        {col}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {filteredCompanyRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      style={{
                        textAlign: "center",
                        padding: "28px",
                        fontSize: "0.82rem",
                        color: "#8a99a8",
                      }}
                    >
                      No records found
                    </td>
                  </tr>
                ) : (
                  filteredCompanyRows.map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #f0f4f8" }}>
                      {[
                        "#",
                        "Zonal Office",
                        "Company Name",
                        "Address",
                        "Email Address",
                        "Mobile",
                        "Tax ID",
                        "Action",
                      ].map((col) => {
                        const cw = COL_WIDTHS[col];
                        return (
                          <td
                            key={col}
                            style={{
                              padding: "10px 14px",
                              fontSize: "0.83rem",
                              color: "#2d3748",
                              textAlign: cw?.textAlign ?? "left",
                              wordBreak: "break-word",
                              whiteSpace: "normal",
                              verticalAlign: "top",
                            }}
                          >
                            {col === "Action" ? (
                              <Box
                                sx={{
                                  display: "flex",
                                  gap: 0.5,
                                  justifyContent: "center",
                                }}
                              >
                                <Tooltip title="Edit">
                                  <IconButton
                                    size="small"
                                    sx={{
                                      p: "6px",
                                      color: "#1976d2",
                                      "&:hover": { bgcolor: "#e3f2fd" },
                                    }}
                                  >
                                    <EditRoundedIcon
                                      sx={{ fontSize: "1.2rem" }}
                                    />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Lock">
                                  <IconButton
                                    size="small"
                                    sx={{
                                      p: "6px",
                                      color: "#7c3aed",
                                      "&:hover": { bgcolor: "#ede9fe" },
                                    }}
                                  >
                                    <LockOutlinedIcon sx={{ fontSize: "1.2rem" }} />
                                  </IconButton>
                                </Tooltip>
                              </Box>
                            ) : (
                              row[col] ?? "-"
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </Box>
        </CardContent>
      </Card>
    </>
  );
}

/* ============================================================
   DEPARTMENT SETUP
============================================================ */

function DepartmentSetup() {
  const [filterOrg, setFilterOrg] = useState("");

  const departmentRows = [
    {
      "#": 1,
      Company: "TATA Steel Pvt Ltd",
      "Department Name": "Human Resources",
      "Head Office": "Delhi",
      "Zone Office": "North Zone",
    },
    {
      "#": 2,
      Company: "TATA Steel Pvt Ltd",
      "Department Name": "Information Technology",
      "Head Office": "Delhi",
      "Zone Office": "North Zone",
    },
    {
      "#": 3,
      Company: "Reliance Industries",
      "Department Name": "Operations",
      "Head Office": "Mumbai",
      "Zone Office": "West Zone",
    },
    {
      "#": 4,
      Company: "Reliance Industries",
      "Department Name": "Finance & Accounts",
      "Head Office": "Mumbai",
      "Zone Office": "West Zone",
    },
    {
      "#": 5,
      Company: "Infosys Ltd",
      "Department Name": "Software Development",
      "Head Office": "Bangalore",
      "Zone Office": "South Zone",
    },
    {
      "#": 6,
      Company: "Infosys Ltd",
      "Department Name": "Quality Assurance",
      "Head Office": "Bangalore",
      "Zone Office": "South Zone",
    },
    {
      "#": 7,
      Company: "Wipro Technologies",
      "Department Name": "Cloud Services",
      "Head Office": "Bangalore",
      "Zone Office": "South Zone",
    },
    {
      "#": 8,
      Company: "Coal India Ltd",
      "Department Name": "Safety & Compliance",
      "Head Office": "Kolkata",
      "Zone Office": "East Zone",
    },
  ];

  const ORG_FILTER_OPTIONS = [
    { label: "Head Office — Delhi", field: "Head Office", value: "Delhi" },
    { label: "Head Office — Mumbai", field: "Head Office", value: "Mumbai" },
    {
      label: "Head Office — Bangalore",
      field: "Head Office",
      value: "Bangalore",
    },
    { label: "Head Office — Kolkata", field: "Head Office", value: "Kolkata" },
    {
      label: "Zone Office — North Zone",
      field: "Zone Office",
      value: "North Zone",
    },
    {
      label: "Zone Office — South Zone",
      field: "Zone Office",
      value: "South Zone",
    },
    {
      label: "Zone Office — East Zone",
      field: "Zone Office",
      value: "East Zone",
    },
    {
      label: "Zone Office — West Zone",
      field: "Zone Office",
      value: "West Zone",
    },
    {
      label: "Company — TATA Steel Pvt Ltd",
      field: "Company",
      value: "TATA Steel Pvt Ltd",
    },
    {
      label: "Company — Reliance Industries",
      field: "Company",
      value: "Reliance Industries",
    },
    { label: "Company — Infosys Ltd", field: "Company", value: "Infosys Ltd" },
    {
      label: "Company — Wipro Technologies",
      field: "Company",
      value: "Wipro Technologies",
    },
    {
      label: "Company — Coal India Ltd",
      field: "Company",
      value: "Coal India Ltd",
    },
  ];

  const selectedOpt = ORG_FILTER_OPTIONS.find((o) => o.label === filterOrg);
  const filteredRows =
    filterOrg && selectedOpt
      ? departmentRows.filter(
          (row) => row[selectedOpt.field] === selectedOpt.value,
        )
      : departmentRows;

  return (
    <>
      {/* =========================================
          PAGE TITLE
      ========================================= */}
      <PageTitle
        title="Department Setup"
        subtitle="Create and manage departments."
      />

      {/* =========================================
          DEPARTMENT INFORMATION
      ========================================= */}
      <SetupCard title="Department Information" lockIcon>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 2,
          }}
        >
          {/* Company */}
          <FormControl fullWidth size="small">
            <InputLabel>Head Office / Zone Office / Company</InputLabel>

            <Select label="Head Office / Zone Office / Company" defaultValue="">
              <MenuItem value="1">TATA Steel Pvt Ltd</MenuItem>

              <MenuItem value="2">Reliance Industries</MenuItem>

              <MenuItem value="3">Infosys Ltd</MenuItem>

              <MenuItem value="4">Wipro Technologies</MenuItem>

              <MenuItem value="5">Coal India Ltd</MenuItem>
            </Select>
          </FormControl>

          {/* Department Name */}
          <TextField fullWidth label="Department Name" size="small" />
        </Box>

        {/* Add Button */}
        <Box mt={2} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            sx={primaryButton}
          >
            Add Department
          </Button>
        </Box>
      </SetupCard>

      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2, mt: 2 }}>
        <FormControl size="small" sx={{ minWidth: 260 }}>
          <InputLabel>Head Office / Zone / Company</InputLabel>
          <Select
            label="Head Office / Zone / Company"
            value={filterOrg}
            onChange={(e) => setFilterOrg(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {ORG_FILTER_OPTIONS.map((o) => (
              <MenuItem key={o.label} value={o.label}>
                {o.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* =========================================
          EXISTING DEPARTMENTS TABLE
      ========================================= */}
      <DataTableCard
        title="Existing Departments"
        lockAction
        columns={["#", "Company", "Department Name", "Action"]}
        rows={filteredRows}
      />
    </>
  );
}

/* ============================================================
   POSITION SETUP
============================================================ */

function PositionSetup() {
  const [filterOrg, setFilterOrg] = React.useState("");
  const [filterDept, setFilterDept] = React.useState("");

  const POSITION_ROWS = [
    {
      "#": 1,
      Company: "TATA Steel Pvt Ltd",
      "Head Office": "Delhi",
      "Zone Office": "North Zone",
      Department: "Human Resources",
      "Position Name": "HR Manager",
      Level: "Level 3",
    },
    {
      "#": 2,
      Company: "TATA Steel Pvt Ltd",
      "Head Office": "Delhi",
      "Zone Office": "North Zone",
      Department: "Human Resources",
      "Position Name": "HR Executive",
      Level: "Level 2",
    },
    {
      "#": 3,
      Company: "TATA Steel Pvt Ltd",
      "Head Office": "Delhi",
      "Zone Office": "North Zone",
      Department: "Information Technology",
      "Position Name": "IT Head",
      Level: "Level 4",
    },
    {
      "#": 4,
      Company: "Reliance Industries",
      "Head Office": "Mumbai",
      "Zone Office": "West Zone",
      Department: "Operations",
      "Position Name": "Operations Manager",
      Level: "Level 4",
    },
    {
      "#": 5,
      Company: "Reliance Industries",
      "Head Office": "Mumbai",
      "Zone Office": "West Zone",
      Department: "Finance & Accounts",
      "Position Name": "Finance Controller",
      Level: "Level 5",
    },
    {
      "#": 6,
      Company: "Infosys Ltd",
      "Head Office": "Bangalore",
      "Zone Office": "South Zone",
      Department: "Software Development",
      "Position Name": "Senior Developer",
      Level: "Level 3",
    },
    {
      "#": 7,
      Company: "Infosys Ltd",
      "Head Office": "Bangalore",
      "Zone Office": "South Zone",
      Department: "Quality Assurance",
      "Position Name": "QA Lead",
      Level: "Level 3",
    },
    {
      "#": 8,
      Company: "Wipro Technologies",
      "Head Office": "Bangalore",
      "Zone Office": "South Zone",
      Department: "Cloud Services",
      "Position Name": "Cloud Architect",
      Level: "Level 5",
    },
    {
      "#": 9,
      Company: "Coal India Ltd",
      "Head Office": "Kolkata",
      "Zone Office": "East Zone",
      Department: "Safety & Compliance",
      "Position Name": "Safety Officer",
      Level: "Level 2",
    },
  ];

  const POS_ORG_OPTIONS = [
    { label: "Head Office - Delhi", field: "Head Office", value: "Delhi" },
    { label: "Head Office - Mumbai", field: "Head Office", value: "Mumbai" },
    {
      label: "Head Office - Bangalore",
      field: "Head Office",
      value: "Bangalore",
    },
    { label: "Head Office - Kolkata", field: "Head Office", value: "Kolkata" },
    {
      label: "Zone Office - North Zone",
      field: "Zone Office",
      value: "North Zone",
    },
    {
      label: "Zone Office - South Zone",
      field: "Zone Office",
      value: "South Zone",
    },
    {
      label: "Zone Office - East Zone",
      field: "Zone Office",
      value: "East Zone",
    },
    {
      label: "Zone Office - West Zone",
      field: "Zone Office",
      value: "West Zone",
    },
    {
      label: "Company - TATA Steel Pvt Ltd",
      field: "Company",
      value: "TATA Steel Pvt Ltd",
    },
    {
      label: "Company - Reliance Industries",
      field: "Company",
      value: "Reliance Industries",
    },
    { label: "Company - Infosys Ltd", field: "Company", value: "Infosys Ltd" },
    {
      label: "Company - Wipro Technologies",
      field: "Company",
      value: "Wipro Technologies",
    },
    {
      label: "Company - Coal India Ltd",
      field: "Company",
      value: "Coal India Ltd",
    },
  ];

  const selectedOpt = POS_ORG_OPTIONS.find((o) => o.label === filterOrg);
  const orgFiltered =
    filterOrg && selectedOpt
      ? POSITION_ROWS.filter((r) => r[selectedOpt.field] === selectedOpt.value)
      : POSITION_ROWS;
  const allDepts = [...new Set(orgFiltered.map((r) => r.Department))];
  const filteredPositionRows = filterDept
    ? orgFiltered.filter((r) => r.Department === filterDept)
    : orgFiltered;

  return (
    <>
      <PageTitle
        title="Position Setup"
        subtitle="Create positions and map them to departments."
      />
      <SetupCard title="Position Information" lockIcon>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2,
          }}
        >
          <FormControl fullWidth size="small">
            <InputLabel>Head Office / Zone Office / Company</InputLabel>
            <Select label="Head Office / Zone Office / Company" defaultValue="">
              <MenuItem value="ho_delhi">Head Office - Delhi</MenuItem>
              <MenuItem value="ho_mumbai">Head Office - Mumbai</MenuItem>
              <MenuItem value="ho_blr">Head Office - Bangalore</MenuItem>
              <MenuItem value="zo_north">Zone Office - North Zone</MenuItem>
              <MenuItem value="zo_south">Zone Office - South Zone</MenuItem>
              <MenuItem value="c_tata">Company - TATA Steel Pvt Ltd</MenuItem>
              <MenuItem value="c_rel">Company - Reliance Industries</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth size="small">
            <InputLabel>Department</InputLabel>
            <Select label="Department" defaultValue="">
              <MenuItem value="hr">Human Resources</MenuItem>
              <MenuItem value="it">Information Technology</MenuItem>
              <MenuItem value="ops">Operations</MenuItem>
              <MenuItem value="fin">Finance &amp; Accounts</MenuItem>
              <MenuItem value="qa">Quality Assurance</MenuItem>
            </Select>
          </FormControl>
          <TextField fullWidth label="Position Name" size="small" />
          <FormControl fullWidth size="small">
            <InputLabel>Level</InputLabel>
            <Select label="Level" defaultValue="">
              <MenuItem value="L1">Level 1</MenuItem>
              <MenuItem value="L2">Level 2</MenuItem>
              <MenuItem value="L3">Level 3</MenuItem>
              <MenuItem value="L4">Level 4</MenuItem>
              <MenuItem value="L5">Level 5</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Box mt={2} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            sx={primaryButton}
          >
            Add Position
          </Button>
        </Box>
      </SetupCard>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          mb: 2,
          mt: 2,
          flexWrap: "wrap",
        }}
      >
        <FormControl size="small" sx={{ minWidth: 260 }}>
          <InputLabel>Head office / Zone / Company</InputLabel>
          <Select
            label="Head office / Zone / Company"
            value={filterOrg}
            onChange={(e) => {
              setFilterOrg(e.target.value);
              setFilterDept("");
            }}
          >
            <MenuItem value="">All</MenuItem>
            {POS_ORG_OPTIONS.map((o) => (
              <MenuItem key={o.label} value={o.label}>
                {o.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 220 }}>
          <InputLabel>Department</InputLabel>
          <Select
            label="Department"
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
          >
            <MenuItem value="">All Departments</MenuItem>
            {allDepts.map((d) => (
              <MenuItem key={d} value={d}>
                {d}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <DataTableCard
        title="Existing Positions"
        lockAction
        columns={[
          "#",
          "Company",
          "Department",
          "Position Name",
          "Level",
          "Action",
        ]}
        rows={filteredPositionRows}
      />
    </>
  );
}

/* ============================================================
   APPROVAL CHAIN SETUP
============================================================ */

const APPROVAL_MODULE_OPTIONS = [
  "User Registration",
  "Change User Profile",
  "Change Head Office",
  "Change Zonal Office",
  "Change Company Office",
  "Change Department",
  "Change Position",
  "Activate / Deactivate",
  "Change Approval Chain",
  "Change Alarm Routing",
  "ChangeDevice Manager",
  "Change TAG Database",
];

const APPROVAL_SCOPE_OPTIONS = [
  "Head Office",
  "Zonal Office",
  "Company",
  "Department",
];

const APPROVAL_LEVEL_OPTIONS = [
  "Level - 1", "Level - 2", "Level - 3", "Level - 4",
  "Level - 5", "Level - 6", "Level - 7", "Level - 8",
];

const APPROVAL_ANY_OPTIONS = ["Any-One", "Any-Two", "Any-Three", "Any-Four"];

const CHAIN_TABLE_COLS = ["#", "Module", "Scope", "Level", "Any", "Created", "Action"];

function ApprovalChain() {
  const [module, setModule] = React.useState("");
  const [scope, setScope] = React.useState("");
  const [level, setLevel] = React.useState("");
  const [any, setAny] = React.useState("");
  const [chains, setChains] = React.useState([
    { id: 1, module: "User Registration", scope: "Head Office", level: "Level - 2", any: "Any-One", created: "10 Jan 2025" },
    { id: 2, module: "Alarm Routing", scope: "Zonal Office", level: "Level - 3", any: "Any-Two", created: "15 Feb 2025" },
    { id: 3, module: "Device Manager", scope: "Company", level: "Level - 1", any: "Any-One", created: "22 Mar 2025" },
  ]);

  const handleSave = () => {
    if (!module || !scope || !level || !any) return;
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    setChains((prev) => [
      ...prev,
      { id: prev.length + 1, module, scope, level, any, created: dateStr },
    ]);
    setModule(""); setScope(""); setLevel(""); setAny("");
  };

  const handleDelete = (id) => setChains((prev) => prev.filter((c) => c.id !== id).map((c, i) => ({ ...c, id: i + 1 })));

  const dropdownSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "10px",
      background: "#fff",
      "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#035a96" },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#023861", borderWidth: 2 },
    },
  };

  return (
    <>
      <PageTitle
        title="Approval Chain"
        subtitle="Define module-level approval workflows with scope, level and quorum settings."
      />

      {/* CONFIG CARD */}
      <Card sx={{ mb: 3, borderRadius: "14px", border: "1px solid rgba(2,56,97,0.09)", boxShadow: "0 6px 28px rgba(2,56,97,0.08)", overflow: "visible", position: "relative" }}>
        <Box sx={{ position: "absolute", top: 14, right: 16, zIndex: 1 }}>
          <LockOutlinedIcon sx={{ fontSize: "2.3rem", color: "#277ee8" }} />
        </Box>
        {/* Card Header */}
        <Box sx={{ px: 3, pt: 2.5, pb: 1.5, borderBottom: "1px solid rgba(2,56,97,0.07)", display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: "9px", background: "linear-gradient(135deg,#023861,#035a96)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ApprovalRoundedIcon sx={{ fontSize: "1.15rem", color: "#fff" }} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: "0.95rem", fontWeight: 700, color: "#023861", lineHeight: 1.2 }}>Configure Approval Rule</Typography>
            <Typography sx={{ fontSize: "0.72rem", color: "#94a3b8" }}>Select module, scope, approval level and quorum</Typography>
          </Box>
        </Box>

        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "1fr 1fr 1fr 1fr" }, gap: 2.5 }}>

            {/* Box 1 — Module */}
            <Box>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#52677a", textTransform: "uppercase", letterSpacing: 0.7, mb: 0.8 }}>Approval Type</Typography>
              <FormControl fullWidth size="small" sx={dropdownSx}>
                <InputLabel>Select</InputLabel>
                <Select label="Select Module" value={module} onChange={(e) => setModule(e.target.value)}>
                  {APPROVAL_MODULE_OPTIONS.map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
                </Select>
              </FormControl>
            </Box>

            {/* Box 2 — Scope */}
            <Box>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#52677a", textTransform: "uppercase", letterSpacing: 0.7, mb: 0.8 }}>Approval Department</Typography>
              <FormControl fullWidth size="small" sx={dropdownSx}>
                <InputLabel>Select</InputLabel>
                <Select label="Select Scope" value={scope} onChange={(e) => setScope(e.target.value)}>
                  {APPROVAL_SCOPE_OPTIONS.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </Select>
              </FormControl>
            </Box>

            {/* Box 3 — Level */}
            <Box>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#52677a", textTransform: "uppercase", letterSpacing: 0.7, mb: 0.8 }}>Approval Level</Typography>
              <FormControl fullWidth size="small" sx={dropdownSx}>
                <InputLabel>Select Level</InputLabel>
                <Select label="Select Level" value={level} onChange={(e) => setLevel(e.target.value)}>
                  {APPROVAL_LEVEL_OPTIONS.map((l) => <MenuItem key={l} value={l}>{l}</MenuItem>)}
                </Select>
              </FormControl>
            </Box>

            {/* Box 4 — Any */}
            <Box>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#52677a", textTransform: "uppercase", letterSpacing: 0.7, mb: 0.8 }}>Compulsory</Typography>
              <FormControl fullWidth size="small" sx={dropdownSx}>
                <InputLabel>Select </InputLabel>
                <Select label="Select Quorum" value={any} onChange={(e) => setAny(e.target.value)}>
                  {APPROVAL_ANY_OPTIONS.map((a) => <MenuItem key={a} value={a}>{a}</MenuItem>)}
                </Select>
              </FormControl>
            </Box>
          </Box>

          {/* Save Button */}
          {/*  */}
           <Box mt={3} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            onClick={handleSave}
            startIcon={<AddRoundedIcon />}
            sx={primaryButton}
          >
            Save Approval Rule
          </Button>
        </Box>
        </CardContent>
      </Card>

      {/* TABLE CARD */}
      <Card sx={{ borderRadius: "14px", border: "1px solid rgba(2,56,97,0.09)", boxShadow: "0 6px 28px rgba(2,56,97,0.08)", overflow: "hidden" }}>
        <Box sx={{ px: 3, py: 2, borderBottom: "1px solid rgba(2,56,97,0.07)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography sx={{ fontSize: "0.95rem", fontWeight: 700, color: "#023861" }}>Configured Approval Rules</Typography>
          <Box sx={{ bgcolor: "rgba(2,56,97,0.07)", color: "#023861", borderRadius: "20px", px: 1.5, py: 0.3, fontSize: "0.75rem", fontWeight: 700 }}>
            {chains.length} {chains.length === 1 ? "Rule" : "Rules"}
          </Box>  
        </Box>
        <Box sx={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
            <thead>
              <tr style={{ background: "linear-gradient(90deg,#023861,#035a96)" }}>
                {CHAIN_TABLE_COLS.map((col) => (
                  <th key={col} style={{ padding: "12px 16px", textAlign: col === "#" || col === "Action" ? "center" : "left", fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.88)", textTransform: "uppercase", letterSpacing: 0.7, whiteSpace: "nowrap", width: col === "#" ? 48 : col === "Action" ? 90 : undefined }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chains.length === 0 ? (
                <tr>
                  <td colSpan={CHAIN_TABLE_COLS.length} style={{ textAlign: "center", padding: "40px", fontSize: "0.85rem", color: "#94a3b8" }}>
                    No approval rules configured yet
                  </td>
                </tr>
              ) : (
                chains.map((row, i) => (
                  <tr key={row.id} style={{ borderBottom: "1px solid #f0f4f8", background: i % 2 === 0 ? "#fff" : "#fafcff" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f7ff")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#fafcff")}
                  >
                    <td style={{ padding: "12px 16px", textAlign: "center", fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600 }}>{row.id}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.8, bgcolor: "rgba(2,56,97,0.06)", borderRadius: "7px", px: 1.2, py: 0.4 }}>
                        <ApprovalRoundedIcon sx={{ fontSize: "0.9rem", color: "#035a96" }} />
                        <Typography sx={{ fontSize: "0.82rem", fontWeight: 600, color: "#023861" }}>{row.module}</Typography>
                      </Box>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <Box sx={{ display: "inline-block", bgcolor: "#e8f4fd", color: "#0369a1", borderRadius: "6px", px: 1, py: 0.3, fontSize: "0.75rem", fontWeight: 600 }}>{row.scope}</Box>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <Box sx={{ display: "inline-block", bgcolor: "#f0fdf4", color: "#15803d", borderRadius: "6px", px: 1, py: 0.3, fontSize: "0.75rem", fontWeight: 600 }}>{row.level}</Box>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <Box sx={{ display: "inline-block", bgcolor: "#fef9ec", color: "#b45309", borderRadius: "6px", px: 1, py: 0.3, fontSize: "0.75rem", fontWeight: 600 }}>{row.any}</Box>
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: "0.78rem", color: "#64748b", whiteSpace: "nowrap" }}>{row.created}</td>
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <Box sx={{ display: "flex", gap: 0.5, justifyContent: "center" }}>
                        <Tooltip title="Edit">
                          <IconButton size="small" sx={{ p: "6px", color: "#1976d2", "&:hover": { bgcolor: "#e3f2fd" }, borderRadius: "7px" }}>
                            <EditRoundedIcon sx={{ fontSize: "1.1rem" }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Lock">
                          <IconButton size="small" sx={{ p: "6px", color: "#7c3aed", "&:hover": { bgcolor: "#ede9fe" }, borderRadius: "7px" }}>
                            <LockOutlinedIcon sx={{ fontSize: "1.1rem" }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Box>
        <Box sx={{ px: 3, py: 1.5, borderTop: "1px solid #f0f4f8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography sx={{ fontSize: "0.72rem", color: "#94a3b8" }}>Showing {chains.length} approval rule{chains.length !== 1 ? "s" : ""}</Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "#cbd5e1" }}>RTMS Approval Engine</Typography>
        </Box>
      </Card>
    </>
  );
}

/* ============================================================
   MESSAGE FORWARDING
============================================================ */

const ROUTING_TABLE_COLS = ["Alarm Type", "Department", "Dept Level", "Dept Hour", "Company", "Co. Level", "Co. Hour", "Zone", "Zone Level", "Zone Hour", "Head Office", "HO Level", "HO Hour", "Action"];

function MessageForwarding() {
  const [alarmType, setAlarmType] = React.useState("");
  const f = { dept: { value: "", level: "", hour: "" }, company: { value: "", level: "", hour: "" }, zone: { value: "", level: "", hour: "" }, head: { value: "", level: "", hour: "" } };
  const [form, setForm] = React.useState(f);
  const set = (scope, field, val) => setForm(p => ({ ...p, [scope]: { ...p[scope], [field]: val } }));
  const [routes, setRoutes] = React.useState([
    { alarmType: "Fire Alarm", dept: "Human Resources", deptLevel: "Level 2", deptHour: "1", company: "TATA Steel Pvt Ltd", coLevel: "Level 3", coHour: "2", zone: "North Zone Office", zoneLevel: "Level 4", zoneHour: "4", head: "Delhi", hoLevel: "Level 5", hoHour: "8" },
    { alarmType: "Gas Leak", dept: "Safety & Compliance", deptLevel: "Level 1", deptHour: "0", company: "Coal India Ltd", coLevel: "Level 2", coHour: "1", zone: "East Zone Office", zoneLevel: "Level 3", zoneHour: "2", head: "Kolkata", hoLevel: "Level 4", hoHour: "4" },
  ]);

  const ALARM_TYPES = ["Fire Alarm", "Gas Leak", "Intrusion", "Equipment Failure", "Power Failure", "Temperature Alert", "Flood Alert", "Medical Emergency"];
  const LEVELS = ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5", "Level 6", "Level 7", "Level 8"];

  const DEPT_OPTIONS = ["Human Resources", "Information Technology", "Operations", "Finance & Accounts", "Software Development", "Quality Assurance", "Cloud Services", "Safety & Compliance"];
  const COMPANY_OPTIONS = ["TATA Steel Pvt Ltd", "Reliance Industries", "Infosys Ltd", "Wipro Technologies", "Coal India Ltd"];
  const ZONE_OPTIONS_AR = ["North Zone Office", "West Zone Office", "South Zone Office", "East Zone Office"];
  const HEAD_OPTIONS = ["Delhi", "Mumbai", "Bangalore", "Kolkata"];

  const colSx = { p: 2, bgcolor: "#f8fbfd", borderRadius: "10px", border: "1px solid rgba(2,56,97,0.08)", display: "flex", flexDirection: "column", gap: 2 };
  const labelSx = { fontSize: "0.72rem", fontWeight: 700, color: "#023861", textTransform: "uppercase", letterSpacing: 0.7, mb: 0.5 };
  const inputSx = { "& .MuiOutlinedInput-root": { borderRadius: "9px", bgcolor: "#fff", "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#035a96" } } };

  const cols = [
    { key: "dept",    label: "Department",  options: DEPT_OPTIONS },
    { key: "company", label: "Company",     options: COMPANY_OPTIONS },
    { key: "zone",    label: "Zone office", options: ZONE_OPTIONS_AR },
    { key: "head",    label: "Head Office", options: HEAD_OPTIONS },
  ];

  const handleSave = () => {
    if (!alarmType) return;
    setRoutes(prev => [...prev, {
      id: prev.length + 1,
      alarmType,
      dept: form.dept.value, deptLevel: form.dept.level, deptHour: form.dept.hour,
      company: form.company.value, coLevel: form.company.level, coHour: form.company.hour,
      zone: form.zone.value, zoneLevel: form.zone.level, zoneHour: form.zone.hour,
      head: form.head.value, hoLevel: form.head.level, hoHour: form.head.hour,
    }]);
    setAlarmType("");
    setForm(f);
  };

  const badgeSx = (bg, color) => ({ display: "inline-block", bgcolor: bg, color, borderRadius: "6px", px: 1, py: 0.3, fontSize: "0.72rem", fontWeight: 600, whiteSpace: "nowrap" });

  return (
    <>
      <PageTitle title="Alarm Routing" subtitle="Configure alarm escalation routing by scope and level." />
      <SetupCard title="Alarm Routing Configuration" lockIcon>

        {/* Alarm Type - full width */}
        <Box sx={{ mb: 3 }}>
         
          <FormControl fullWidth size="small" sx={inputSx}>
            <Select displayEmpty value={alarmType} onChange={(e) => setAlarmType(e.target.value)}
              renderValue={(v) => v || <span style={{ color: "#aaa" }}>Select Alarm Type</span>}>
              {ALARM_TYPES.map((a) => <MenuItem key={a} value={a}>{a}</MenuItem>)}
            </Select>
          </FormControl>
        </Box>

        {/* 4 columns grid */}
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "1fr 1fr 1fr 1fr" }, gap: 2, mb: 3 }}>
          {cols.map(({ key, label, options }) => (
            <Box key={key} sx={colSx}>
              {/* <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#023861", borderBottom: "2px solid rgba(2,56,97,0.12)", pb: 1 }}>{label}</Typography> */}
              <Box>
                <Typography sx={labelSx}>{label}</Typography>
                <FormControl fullWidth size="small" sx={inputSx}>
                  <Select displayEmpty value={form[key].value} onChange={(e) => set(key, "value", e.target.value)}
                    renderValue={(v) => v || <span style={{ color: "#aaa" }}>Select {label}</span>}>
                    {options.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
                  </Select>
                </FormControl>
              </Box>
              <Box>
                <Typography sx={labelSx}>Level</Typography>
                <FormControl fullWidth size="small" sx={inputSx}>
                  <Select displayEmpty value={form[key].level} onChange={(e) => set(key, "level", e.target.value)}
                    renderValue={(v) => v || <span style={{ color: "#aaa" }}>Select Level</span>}>
                    {LEVELS.map((l) => <MenuItem key={l} value={l}>{l}</MenuItem>)}
                  </Select>
                </FormControl>
              </Box>
              <Box>
                <Typography sx={labelSx}>Hour</Typography>
                <TextField fullWidth size="small" placeholder="e.g. 2" type="number" value={form[key].hour} onChange={(e) => set(key, "hour", e.target.value)} sx={inputSx} inputProps={{ min: 0, max: 72 }} />
              </Box>
            </Box>
          ))}
        </Box>

        <Box display="flex" justifyContent="flex-end" >
          <Button variant="contained" startIcon={<AddRoundedIcon />} sx={primaryButton} onClick={handleSave}>Submit</Button>
        </Box>
      </SetupCard>

      {/* TABLE CARD */}
      <Card sx={{ borderRadius: "14px", border: "1px solid rgba(2,56,97,0.09)", boxShadow: "0 6px 28px rgba(2,56,97,0.08)", overflow: "hidden" }}>
        <Box sx={{ px: 3, py: 2, borderBottom: "1px solid rgba(2,56,97,0.07)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography sx={{ fontSize: "0.95rem", fontWeight: 700, color: "#023861" }}>Configured Alarm Routes</Typography>
          <Box sx={{ bgcolor: "rgba(2,56,97,0.07)", color: "#023861", borderRadius: "20px", px: 1.5, py: 0.3, fontSize: "0.75rem", fontWeight: 700 }}>
            {routes.length} {routes.length === 1 ? "Route" : "Routes"}
          </Box>
        </Box>
        <Box sx={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 800 }}>
            <thead>
              <tr style={{ background: "linear-gradient(90deg,#023861,#035a96)" }}>
                {[ "Alarm Type", "Department", "Dept Level [Time]", "Company", "Co. Level [Time]", "Zone", "Zone Level [Time]", "Head Office", "HO Level [Time]", "Action"].map((col) => (
                  <th key={col} style={{ padding: "12px 12px", textAlign: col === "#" || col === "Action" ? "center" : "left", fontSize: "0.68rem", fontWeight: 700, color: "rgba(255,255,255,0.88)", textTransform: "uppercase", letterSpacing: 0.6, whiteSpace: "nowrap" }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {routes.length === 0 ? (
                <tr>
                  <td colSpan={11} style={{ textAlign: "center", padding: "40px", fontSize: "0.85rem", color: "#94a3b8" }}>No alarm routes configured yet</td>
                </tr>
              ) : (
                routes.map((row, i) => (
                  <tr key={row.id} style={{ borderBottom: "1px solid #f0f4f8", background: i % 2 === 0 ? "#fff" : "#fafcff" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f7ff")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#fafcff")}
                  >
                    {/* <td style={{ padding: "10px 12px", textAlign: "center", fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600 }}>{row.id}</td> */}
                    <td style={{ padding: "10px 12px" }}>
                      <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.8, bgcolor: "rgba(2,56,97,0.06)", borderRadius: "7px", px: 1.2, py: 0.4 }}>
                        <AltRouteRoundedIcon sx={{ fontSize: "0.9rem", color: "#035a96" }} />
                        <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, color: "#023861", whiteSpace: "nowrap" }}>{row.alarmType || "-"}</Typography>
                      </Box>
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: "0.78rem", color: "#475569" }}>{row.dept || "-"}</td>
                    <td style={{ padding: "10px 12px" }}>
                      {row.deptLevel ? <Box sx={badgeSx("#f0fdf4", "#15803d")}>{row.deptLevel}{row.deptHour ? ` [${row.deptHour}H]` : ""}</Box> : "-"}
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: "0.78rem", color: "#475569" }}>{row.company || "-"}</td>
                    <td style={{ padding: "10px 12px" }}>
                      {row.coLevel ? <Box sx={badgeSx("#e8f4fd", "#0369a1")}>{row.coLevel}{row.coHour ? ` [${row.coHour}H]` : ""}</Box> : "-"}
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: "0.78rem", color: "#475569" }}>{row.zone || "-"}</td>
                    <td style={{ padding: "10px 12px" }}>
                      {row.zoneLevel ? <Box sx={badgeSx("#fef9ec", "#b45309")}>{row.zoneLevel}{row.zoneHour ? ` [${row.zoneHour}H]` : ""}</Box> : "-"}
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: "0.78rem", color: "#475569" }}>{row.head || "-"}</td>
                    <td style={{ padding: "10px 12px" }}>
                      {row.hoLevel ? <Box sx={badgeSx("#fce4ec", "#b71c1c")}>{row.hoLevel}{row.hoHour ? ` [${row.hoHour}H]` : ""}</Box> : "-"}
                    </td>
                    <td style={{ padding: "10px 12px", textAlign: "center" }}>
                      <Box sx={{ display: "flex", gap: 0.5, justifyContent: "center" }}>
                        <Tooltip title="Edit">
                          <IconButton size="small" sx={{ p: "6px", color: "#1976d2", "&:hover": { bgcolor: "#e3f2fd" }, borderRadius: "7px" }}>
                            <EditRoundedIcon sx={{ fontSize: "1.1rem" }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Lock">
                          <IconButton size="small" sx={{ p: "6px", color: "#7c3aed", "&:hover": { bgcolor: "#ede9fe" }, borderRadius: "7px" }}>
                            <LockOutlinedIcon sx={{ fontSize: "1.1rem" }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Box>
        <Box sx={{ px: 3, py: 1.5, borderTop: "1px solid #f0f4f8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography sx={{ fontSize: "0.72rem", color: "#94a3b8" }}>Showing {routes.length} alarm route{routes.length !== 1 ? "s" : ""}</Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "#cbd5e1" }}>RTMS Alarm Routing Engine</Typography>
        </Box>
      </Card>
    </>
  );
}

/* ============================================================
   REUSABLE COMPONENTS
============================================================ */

function PageTitle({ title, subtitle }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        sx={{
          fontSize: {
            xs: "1.3rem",
            sm: "1.6rem",
          },

          fontWeight: 700,

          color: "#023861",
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          fontSize: "0.82rem",
          color: "#718096",
          mt: 0.5,
        }}
      >
        {subtitle}
      </Typography>
    </Box>
  );
}

function SetupCard({ title, children, lockIcon = false }) {
  return (
    <Card
      sx={{
        mb: 2.5,
        borderRadius: "12px",
        border: "1px solid rgba(2,56,97,0.08)",
        boxShadow: "0 5px 20px rgba(2,56,97,0.07)",
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
          <Typography
            sx={{
              fontSize: "0.98rem",
              fontWeight: 700,
              color: "#023861",
            }}
          >
            {title}
          </Typography>
          {lockIcon && <LockOutlinedIcon sx={{ fontSize: "2.3rem", color: "#277ee8" }} />}
        </Box>
        {children}
      </CardContent>
    </Card>
  );
}

function SummaryCard({ icon, title, value }) {
  return (
    <Card
      sx={{
        borderRadius: "12px",

        border: "1px solid rgba(2,56,97,0.08)",

        boxShadow: "0 5px 20px rgba(2,56,97,0.07)",
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" gap={1.5}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "10px",

              background: "linear-gradient(135deg, #023861, #035a96)",

              color: "#fff",

              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {React.cloneElement(icon, {
              sx: {
                fontSize: "1.4rem",
              },
            })}
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: "0.75rem",
                color: "#718096",
              }}
            >
              {title}
            </Typography>

            <Typography
              sx={{
                fontSize: "1.35rem",
                fontWeight: 700,
                color: "#023861",
              }}
            >
              {value}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

const COL_WIDTHS = {
  "#": { width: 44, textAlign: "center" },
  Action: { width: 100, textAlign: "center" },
};

function DataTableCard({ title, columns, rows = [], editOnly = false, lockAction = false }) {
  const [filterZone, setFilterZone] = useState("");
  return (
    <Card
      sx={{
        borderRadius: "12px",
        border: "1px solid rgba(2,56,97,0.08)",
        boxShadow: "0 5px 20px rgba(2,56,97,0.07)",
      }}
    >
      <CardContent sx={{ p: { xs: 1.5, sm: 2.5 } }}>
        <Typography
          sx={{ fontSize: "0.95rem", fontWeight: 700, color: "#023861", mb: 2 }}
        >
          {title}
        </Typography>
        <Box sx={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: 600,
              tableLayout: "fixed",
            }}
          >
            <thead>
              <tr style={{ background: "linear-gradient(90deg,#023861,#035a96)" }}>
                {columns.map((col) => {
                  const cw = COL_WIDTHS[col];
                  return (
                    <th
                      key={col}
                      style={{
                        padding: "12px 14px",
                        textAlign: cw?.textAlign ?? "left",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "rgba(255,255,255,0.9)",
                        textTransform: "uppercase",
                        letterSpacing: 0.7,
                        whiteSpace: "nowrap",
                        width: cw?.width ?? undefined,
                      }}
                    >
                      {col}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    style={{
                      textAlign: "center",
                      padding: "28px",
                      fontSize: "0.82rem",
                      color: "#8a99a8",
                    }}
                  >
                    No records available
                  </td>
                </tr>
              ) : (
                rows.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f0f4f8" }}>
                    {columns.map((col) => {
                      const cw = COL_WIDTHS[col];
                      return (
                        <td
                          key={col}
                          style={{
                            padding: "10px 14px",
                            fontSize: "0.83rem",
                            color: "#2d3748",
                            textAlign: cw?.textAlign ?? "left",
                            wordBreak: "break-word",
                            whiteSpace: "normal",
                            verticalAlign: "top",
                          }}
                        >
                          {col === "Action" ? (
                            <Box
                              sx={{
                                display: "flex",
                                gap: 0.5,
                                justifyContent: "center",
                              }}
                            >
                              <Tooltip title="Edit">
                                <IconButton
                                  size="small"
                                  sx={{
                                    p: "7px",
                                    color: "#1976d2",
                                    "&:hover": { bgcolor: "#e3f2fd" },
                                  }}
                                >
                                  <EditRoundedIcon
                                    sx={{ fontSize: "1.2rem" }}
                                  />
                                </IconButton>
                              </Tooltip>
                              {lockAction && (
                                <Tooltip title="Lock">
                                  <IconButton
                                    size="small"
                                    sx={{
                                      p: "7px",
                                      color: "#7c3aed",
                                      "&:hover": { bgcolor: "#ede9fe" },
                                    }}
                                  >
                                    <LockOutlinedIcon sx={{ fontSize: "1.2rem" }} />
                                  </IconButton>
                                </Tooltip>
                              )}
                              {!editOnly && !lockAction && (
                                <Tooltip title="Delete">
                                  <IconButton
                                    size="small"
                                    sx={{
                                      p: "7px",
                                      color: "#d32f2f",
                                      "&:hover": { bgcolor: "#ffebee" },
                                    }}
                                  >
                                    <DeleteOutlineRoundedIcon
                                      sx={{ fontSize: "1.2rem" }}
                                    />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </Box>
                          ) : (
                            row[col] ?? "-"
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Box>
      </CardContent>
    </Card>
  );
}

function ApprovalLevel({ number, title }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,

        p: 1.3,

        mb: 1.2,

        border: "1px solid rgba(2,56,97,0.1)",

        borderRadius: "8px",

        bgcolor: "#f8fbfd",
      }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,

          borderRadius: "50%",

          background: "linear-gradient(135deg, #023861, #035a96)",

          color: "#fff",

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          fontWeight: 700,
          fontSize: "0.8rem",
        }}
      >
        {number}
      </Box>

      <FormControl size="small" fullWidth>
        <InputLabel>{title}</InputLabel>
        
        <Select label={title} defaultValue="">
          <MenuItem value="manager">Department Manager</MenuItem>

          <MenuItem value="admin">Administrator</MenuItem>

          <MenuItem value="hr">HR Manager</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}

/* ============================================================
   DEVICE MANAGER
============================================================ */

const DEVICE_TYPES = [
  "RTU (Remote Terminal Unit)",
  "PLC (Programmable Logic Controller)",
  "Flow Meter",
  "Pressure Transmitter",
  "Temperature Sensor",
  "Level Sensor",
  "Gas Detector",
  "SCADA Gateway",
  "IoT Edge Device",
  "Wireless Node",
];

function generateDeviceId() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

const DEVICE_ROWS_INIT = [
  { id: 1, company: "TATA Steel Pvt Ltd", country: "India", province: "Uttar Pradesh", district: "Kanpur", city: "Kanpur Nagar", landmark: "Industrial Area Gate 3", facility: "Steel Plant A", section: "Furnace Zone", deviceType: "RTU (Remote Terminal Unit)", deviceId: "RTU1A2B3C4D" },
  { id: 2, company: "Reliance Industries", country: "India", province: "Maharashtra", district: "Mumbai", city: "Andheri East", landmark: "Near MIDC", facility: "Refinery Block B", section: "Pump Station", deviceType: "Flow Meter", deviceId: "FM9X8Y7Z6W" },
  { id: 3, company: "Coal India Ltd", country: "India", province: "West Bengal", district: "Asansol", city: "Burnpur", landmark: "Mine Entrance", facility: "Underground Mine 2", section: "Ventilation", deviceType: "Gas Detector", deviceId: "GD5K4L3M2N" },
];

function DeviceManager() {
  const [form, setForm] = React.useState({
    company: "", country: "", province: "", district: "",
    city: "", landmark: "", facility: "", section: "",
    deviceType: "", deviceId: "",
  });
  const [devices, setDevices] = React.useState(DEVICE_ROWS_INIT);

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const handleGenerate = () => set("deviceId", generateDeviceId());

  const handleAdd = () => {
    if (!form.company || !form.deviceType || !form.deviceId) return;
    setDevices((prev) => [...prev, { ...form, id: prev.length + 1 }]);
    setForm({ company: "", country: "", province: "", district: "", city: "", landmark: "", facility: "", section: "", deviceType: "", deviceId: "" });
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "10px",
      bgcolor: "#fff",
      "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#035a96" },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#023861", borderWidth: 2 },
    },
  };

  const TABLE_COLS = ["#", "Company", "Country", "Province", "District", "City/Area", "Landmark", "Facility", "Section", "Device Type", "Device ID", "Action"];

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: "10px", background: "linear-gradient(135deg,#023861,#035a96)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DevicesOtherRoundedIcon sx={{ fontSize: "1.3rem", color: "#fff" }} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: { xs: "1.3rem", sm: "1.55rem" }, fontWeight: 800, color: "#023861", letterSpacing: -0.3 }}>Device Manager</Typography>
            <Typography sx={{ fontSize: "0.82rem", color: "#718096" }}>Register and manage field devices across facilities and sections.</Typography>
          </Box>
        </Box>
      </Box>

      {/* REGISTER DEVICE CARD */}
      <Card sx={{ mb: 3, borderRadius: "14px", border: "1px solid rgba(2,56,97,0.09)", boxShadow: "0 6px 28px rgba(2,56,97,0.08)", overflow: "visible", position: "relative" }}>
        <Box sx={{ position: "absolute", top: 14, right: 16 }}>
          <LockOutlinedIcon sx={{ fontSize: "2.3rem", color: "#277ee8" }} />
        </Box>
        <Box sx={{ px: 3, pt: 2.5, pb: 1.5, borderBottom: "1px solid rgba(2,56,97,0.07)", display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: "9px", background: "linear-gradient(135deg,#023861,#035a96)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DevicesOtherRoundedIcon sx={{ fontSize: "1.15rem", color: "#fff" }} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: "0.95rem", fontWeight: 700, color: "#023861", lineHeight: 1.2 }}>Register New Device</Typography>
            <Typography sx={{ fontSize: "0.72rem", color: "#94a3b8" }}>Fill in location and device details to register</Typography>
          </Box>
        </Box>

        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          {/* Section: Location Info */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2, mt: 0.5 }}>
            <Box sx={{ color: "#035a96", display: "flex" }}><LocationOnOutlinedIcon sx={{ fontSize: "1rem" }} /></Box>
            <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#035a96", textTransform: "uppercase", letterSpacing: 0.8 }}>Location Information</Typography>
            <Box sx={{ flex: 1, height: "1px", bgcolor: "rgba(2,56,97,0.1)", ml: 1 }} />
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr 1fr" }, gap: 2, mb: 3 }}>
            <TextField size="small" label="Company" value={form.company} onChange={(e) => set("company", e.target.value)} sx={inputSx} required />
            <TextField size="small" label="Country" value={form.country} onChange={(e) => set("country", e.target.value)} sx={inputSx} />
            <TextField size="small" label="Province / State" value={form.province} onChange={(e) => set("province", e.target.value)} sx={inputSx} />
            <TextField size="small" label="District" value={form.district} onChange={(e) => set("district", e.target.value)} sx={inputSx} />
            <TextField size="small" label="City / Area" value={form.city} onChange={(e) => set("city", e.target.value)} sx={inputSx} />
            <TextField size="small" label="Landmark" value={form.landmark} onChange={(e) => set("landmark", e.target.value)} sx={inputSx} />
            <TextField size="small" label="Facility" value={form.facility} onChange={(e) => set("facility", e.target.value)} sx={inputSx} />
            <TextField size="small" label="Section" value={form.section} onChange={(e) => set("section", e.target.value)} sx={inputSx} />
          </Box>

          {/* Section: Device Info */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <Box sx={{ color: "#035a96", display: "flex" }}><DevicesOtherRoundedIcon sx={{ fontSize: "1rem" }} /></Box>
            <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#035a96", textTransform: "uppercase", letterSpacing: 0.8 }}>Device Information</Typography>
            <Box sx={{ flex: 1, height: "1px", bgcolor: "rgba(2,56,97,0.1)", ml: 1 }} />
          </Box>
          
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, mb: 3 }}>
            {/* Device Type Dropdown */}
            <FormControl size="small" sx={inputSx} required>
              <InputLabel>Device Type</InputLabel>
              <Select label="Device Type" value={form.deviceType} onChange={(e) => set("deviceType", e.target.value)}>
                {DEVICE_TYPES.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
              </Select>
            </FormControl>
          
            {/* Device ID with Generate */}
            <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
              <TextField
                size="small"
                label="Device ID"
                value={form.deviceId}
                onChange={(e) => set("deviceId", e.target.value)}
                sx={{ ...inputSx, flex: 1 }}
                inputProps={{ maxLength: 10 }}
                required
                helperText={`${form.deviceId.length}/10 characters`}
              />
              <Tooltip title="Auto-generate a unique 10-character Device ID">
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleGenerate}
                  sx={{
                    mt: 0.1,
                    height: 40,
                    borderRadius: "10px",
                    borderColor: "#035a96",
                    color: "#035a96",
                    fontWeight: 700,
                    textTransform: "none",
                    whiteSpace: "nowrap",
                    px: 2,
                    "&:hover": { borderColor: "#023861", bgcolor: "rgba(2,56,97,0.05)" },
                  }}
                >
                  Generate
                </Button>
              </Tooltip>
            </Box>
          </Box>

          <Box display="flex" justifyContent="flex-end">
            <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={handleAdd} sx={primaryButton}>
              Register Device
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* TABLE CARD */}
      <Card sx={{ borderRadius: "14px", border: "1px solid rgba(2,56,97,0.09)", boxShadow: "0 6px 28px rgba(2,56,97,0.08)", overflow: "hidden" }}>
        <Box sx={{ px: 3, py: 2, borderBottom: "1px solid rgba(2,56,97,0.07)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography sx={{ fontSize: "0.95rem", fontWeight: 700, color: "#023861" }}>Registered Devices</Typography>
          <Box sx={{ bgcolor: "rgba(2,56,97,0.07)", color: "#023861", borderRadius: "20px", px: 1.5, py: 0.3, fontSize: "0.75rem", fontWeight: 700 }}>
            {devices.length} {devices.length === 1 ? "Device" : "Devices"}
          </Box>
        </Box>
        <Box sx={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 1100 }}>
            <thead>
              <tr style={{ background: "linear-gradient(90deg,#023861,#035a96)" }}>
                {TABLE_COLS.map((col) => (
                  <th key={col} style={{ padding: "12px 14px", textAlign: col === "#" || col === "Action" ? "center" : "left", fontSize: "0.68rem", fontWeight: 700, color: "rgba(255,255,255,0.9)", textTransform: "uppercase", letterSpacing: 0.7, whiteSpace: "nowrap", width: col === "#" ? 44 : col === "Action" ? 90 : undefined }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {devices.length === 0 ? (
                <tr>
                  <td colSpan={TABLE_COLS.length} style={{ textAlign: "center", padding: "40px", fontSize: "0.85rem", color: "#94a3b8" }}>No devices registered yet</td>
                </tr>
              ) : (
                devices.map((row, i) => (
                  <tr key={row.id}
                    style={{ borderBottom: "1px solid #f0f4f8", background: i % 2 === 0 ? "#fff" : "#fafcff" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f7ff")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#fafcff")}
                  >
                    <td style={{ padding: "11px 14px", textAlign: "center", fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600 }}>{row.id}</td>
                    <td style={{ padding: "11px 14px", fontSize: "0.82rem", color: "#1e293b", fontWeight: 600 }}>{row.company}</td>
                    <td style={{ padding: "11px 14px", fontSize: "0.82rem", color: "#475569" }}>{row.country || "-"}</td>
                    <td style={{ padding: "11px 14px", fontSize: "0.82rem", color: "#475569" }}>{row.province || "-"}</td>
                    <td style={{ padding: "11px 14px", fontSize: "0.82rem", color: "#475569" }}>{row.district || "-"}</td>
                    <td style={{ padding: "11px 14px", fontSize: "0.82rem", color: "#475569" }}>{row.city || "-"}</td>
                    <td style={{ padding: "11px 14px", fontSize: "0.82rem", color: "#475569" }}>{row.landmark || "-"}</td>
                    <td style={{ padding: "11px 14px", fontSize: "0.82rem", color: "#475569" }}>{row.facility || "-"}</td>
                    <td style={{ padding: "11px 14px", fontSize: "0.82rem", color: "#475569" }}>{row.section || "-"}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.7, bgcolor: "rgba(2,56,97,0.06)", borderRadius: "7px", px: 1.2, py: 0.4 }}>
                        <DevicesOtherRoundedIcon sx={{ fontSize: "0.85rem", color: "#035a96" }} />
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "#023861", whiteSpace: "nowrap" }}>{row.deviceType}</Typography>
                      </Box>
                    </td>
                    <td style={{ padding: "11px 14px" }}>
                      <Box sx={{ display: "inline-block", bgcolor: "#f0fdf4", color: "#15803d", borderRadius: "7px", px: 1.2, py: 0.4, fontSize: "0.78rem", fontWeight: 700, letterSpacing: 1, fontFamily: "monospace" }}>
                        {row.deviceId}
                      </Box>
                    </td>
                    <td style={{ padding: "11px 14px", textAlign: "center" }}>
                      <Box sx={{ display: "flex", gap: 0.5, justifyContent: "center" }}>
                        <Tooltip title="Edit">
                          <IconButton size="small" sx={{ p: "6px", color: "#1976d2", "&:hover": { bgcolor: "#e3f2fd" }, borderRadius: "7px" }}>
                            <EditRoundedIcon sx={{ fontSize: "1.1rem" }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Lock">
                          <IconButton size="small" sx={{ p: "6px", color: "#7c3aed", "&:hover": { bgcolor: "#ede9fe" }, borderRadius: "7px" }}>
                            <LockOutlinedIcon sx={{ fontSize: "1.1rem" }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Box>
        <Box sx={{ px: 3, py: 1.5, borderTop: "1px solid #f0f4f8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography sx={{ fontSize: "0.72rem", color: "#94a3b8" }}>Showing {devices.length} registered device{devices.length !== 1 ? "s" : ""}</Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "#cbd5e1" }}>RTMS Device Registry</Typography>
        </Box>
      </Card>
    </>
  );
}

/* ============================================================
   NODE MANAGER
============================================================ */

const NODE_INIT_ROWS = [
  { id: 1, country: "India", province: "Uttar Pradesh", district: "Kanpur", city: "Kanpur Nagar", landmark: "Industrial Area Gate 3", factory: "Steel Plant A", section: "Furnace Zone", deviceType: "RTU (Remote Terminal Unit)", deviceId: "RTU1A2B3C4D" },
  { id: 2, country: "India", province: "Maharashtra", district: "Mumbai", city: "Andheri East", landmark: "Near MIDC", factory: "Refinery Block B", section: "Pump Station", deviceType: "Flow Meter", deviceId: "FM9X8Y7Z6W" },
  { id: 3, country: "India", province: "West Bengal", district: "Asansol", city: "Burnpur", landmark: "Mine Entrance", factory: "Underground Mine 2", section: "Ventilation", deviceType: "Gas Detector", deviceId: "GD5K4L3M2N" },
];

function NodeManager() {
  const [nodes, setNodes] = React.useState(NODE_INIT_ROWS);
  const [form, setForm] = React.useState({ country: "", province: "", district: "", city: "", landmark: "", factory: "", section: "", deviceType: "", deviceId: "" });
  const sf = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleAdd = () => {
    if (!form.deviceType || !form.deviceId) return;
    setNodes(p => [...p, { ...form, id: p.length + 1 }]);
    setForm({ country: "", province: "", district: "", city: "", landmark: "", factory: "", section: "", deviceType: "", deviceId: "" });
  };

  const handleDelete = (id) => setNodes(p => p.filter(n => n.id !== id).map((n, i) => ({ ...n, id: i + 1 })));

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "10px", bgcolor: "#fff",
      "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#035a96" },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#023861", borderWidth: 2 },
    },
  };
  const labelSx = { fontSize: "0.72rem", fontWeight: 700, color: "#52677a", textTransform: "uppercase", letterSpacing: 0.7, mb: 0.6 };

  const TABLE_COLS = ["#", "Country", "Province", "District", "City/Area", "Landmark", "Factory", "Section", "Device Type", "Device ID", "Action"];

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: "10px", background: "linear-gradient(135deg,#023861,#035a96)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <AccountTreeRoundedIcon sx={{ fontSize: "1.3rem", color: "#fff" }} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: { xs: "1.3rem", sm: "1.55rem" }, fontWeight: 800, color: "#023861", letterSpacing: -0.3 }}>Node Manager</Typography>
            <Typography sx={{ fontSize: "0.82rem", color: "#718096" }}>Configure and manage data nodes mapped to registered devices.</Typography>
          </Box>
        </Box>
      </Box>

      {/* ADD NODE CARD */}
      <Card sx={{ mb: 3, borderRadius: "14px", border: "1px solid rgba(2,56,97,0.09)", boxShadow: "0 6px 28px rgba(2,56,97,0.08)", overflow: "visible", position: "relative" }}>
        <Box sx={{ position: "absolute", top: 14, right: 16 }}>
          <LockOutlinedIcon sx={{ fontSize: "2.3rem", color: "#277ee8" }} />
        </Box>
        <Box sx={{ px: 3, pt: 2.5, pb: 1.5, borderBottom: "1px solid rgba(2,56,97,0.07)", display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: "9px", background: "linear-gradient(135deg,#023861,#035a96)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <AccountTreeRoundedIcon sx={{ fontSize: "1.15rem", color: "#fff" }} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: "0.95rem", fontWeight: 700, color: "#023861", lineHeight: 1.2 }}>Add New Node</Typography>
            <Typography sx={{ fontSize: "0.72rem", color: "#94a3b8" }}>Select a device and configure the node details</Typography>
          </Box>
        </Box>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1fr" }, gap: 2, mb: 3 }}>
            <Box>
              <Typography sx={labelSx}>Country</Typography>
              <TextField fullWidth size="small" placeholder="e.g. India" value={form.country} onChange={e => sf("country", e.target.value)} sx={inputSx} />
            </Box>
            <Box>
              <Typography sx={labelSx}>Province</Typography>
              <TextField fullWidth size="small" placeholder="e.g. Uttar Pradesh" value={form.province} onChange={e => sf("province", e.target.value)} sx={inputSx} />
            </Box>
            <Box>
              <Typography sx={labelSx}>District</Typography>
              <TextField fullWidth size="small" placeholder="e.g. Kanpur" value={form.district} onChange={e => sf("district", e.target.value)} sx={inputSx} />
            </Box>
            <Box>
              <Typography sx={labelSx}>City / Area</Typography>
              <TextField fullWidth size="small" placeholder="e.g. Andheri East" value={form.city} onChange={e => sf("city", e.target.value)} sx={inputSx} />
            </Box>
            <Box>
              <Typography sx={labelSx}>Landmark</Typography>
              <TextField fullWidth size="small" placeholder="e.g. Near MIDC" value={form.landmark} onChange={e => sf("landmark", e.target.value)} sx={inputSx} />
            </Box>
            <Box>
              <Typography sx={labelSx}>Factory</Typography>
              <TextField fullWidth size="small" placeholder="e.g. Steel Plant A" value={form.factory} onChange={e => sf("factory", e.target.value)} sx={inputSx} />
            </Box>
            <Box>
              <Typography sx={labelSx}>Section</Typography>
              <TextField fullWidth size="small" placeholder="e.g. Furnace Zone" value={form.section} onChange={e => sf("section", e.target.value)} sx={inputSx} />
            </Box>
            <Box>
              <Typography sx={labelSx}>Device Type</Typography>
              <FormControl fullWidth size="small" sx={inputSx}>
                <Select displayEmpty value={form.deviceType} onChange={e => sf("deviceType", e.target.value)}
                  renderValue={v => v || <span style={{ color: "#aaa" }}>Select Type</span>}>
                  {DEVICE_TYPES.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                </Select>
              </FormControl>
            </Box>
            <Box>
              <Typography sx={labelSx}>Device ID</Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <TextField fullWidth size="small" placeholder="10 characters" value={form.deviceId} onChange={e => sf("deviceId", e.target.value)} sx={{ ...inputSx, flex: 1 }} inputProps={{ maxLength: 10 }} helperText={`${(form.deviceId||'').length}/10`} />
                <Button variant="outlined" size="small" onClick={() => sf("deviceId", Array.from({length:10},()=>"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*36)]).join(""))}
                  sx={{ height: 35, mt: 0.1, borderRadius: "10px", borderColor: "#035a96", color: "#035a96", fontWeight: 900, textTransform: "none", whiteSpace: "nowrap", px: 2, "&:hover": { borderColor: "#023861", bgcolor: "rgba(2,56,97,0.05)" } }}>
                  Generate
                </Button>
              </Box>
            </Box>
          </Box>
          <Box display="flex" justifyContent="flex-end">
            <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={handleAdd} sx={primaryButton}>Add Node</Button>
          </Box>
        </CardContent>
      </Card>

      {/* <Card sx={{ borderRadius: "14px", border: "1px solid rgba(2,56,97,0.09)", boxShadow: "0 6px 28px rgba(2,56,97,0.08)", overflow: "hidden" }}>
        <Box sx={{ px: 3, py: 2, borderBottom: "1px solid rgba(2,56,97,0.07)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "linear-gradient(90deg,#023861,#035a96)" }}>
          <Typography sx={{ fontSize: "0.95rem", fontWeight: 700, color: "#fff" }}>Configured Nodes</Typography>
          <Box sx={{ bgcolor: "rgba(255,255,255,0.18)", color: "#fff", borderRadius: "20px", px: 1.5, py: 0.3, fontSize: "0.75rem", fontWeight: 700 }}>
            {nodes.length} {nodes.length === 1 ? "Node" : "Nodes"}
          </Box>
        </Box>
        <Box sx={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
            <thead>
              <tr style={{ background: "linear-gradient(90deg,#023861,#035a96)" }}>
                {TABLE_COLS.map(col => (
                  <th key={col} style={{ padding: "12px 14px", textAlign: col === "#" || col === "Action" || col === "Min" || col === "Max" ? "center" : "left", fontSize: "0.68rem", fontWeight: 700, color: "rgba(255,255,255,0.9)", textTransform: "uppercase", letterSpacing: 0.7, whiteSpace: "nowrap", width: col === "#" ? 44 : col === "Action" ? 90 : undefined }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {nodes.length === 0 ? (
                <tr><td colSpan={TABLE_COLS.length} style={{ textAlign: "center", padding: "40px", fontSize: "0.85rem", color: "#94a3b8" }}>No nodes configured yet</td></tr>
              ) : (
                nodes.map((row, i) => (
                  <tr key={row.id} style={{ borderBottom: "1px solid #f0f4f8", background: i % 2 === 0 ? "#fff" : "#fafcff" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#f0f7ff")}
                    onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#fafcff")}>
                    <td style={{ padding: "10px 14px", textAlign: "center", fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600 }}>{row.id}</td>
                    <td style={{ padding: "10px 14px", fontSize: "0.78rem", color: "#1e293b", fontWeight: 600 }}>{row.organization || "-"}</td>
                    <td style={{ padding: "10px 14px", fontSize: "0.78rem", color: "#475569" }}>{row.country || "-"}</td>
                    <td style={{ padding: "10px 14px", fontSize: "0.78rem", color: "#475569" }}>{row.province || "-"}</td>
                    <td style={{ padding: "10px 14px", fontSize: "0.78rem", color: "#475569" }}>{row.district || "-"}</td>
                    <td style={{ padding: "10px 14px", fontSize: "0.78rem", color: "#475569" }}>{row.city || "-"}</td>
                    <td style={{ padding: "10px 14px", fontSize: "0.78rem", color: "#475569" }}>{row.landmark || "-"}</td>
                    <td style={{ padding: "10px 14px", fontSize: "0.78rem", color: "#475569" }}>{row.factory || "-"}</td>
                    <td style={{ padding: "10px 14px", fontSize: "0.78rem", color: "#475569" }}>{row.section || "-"}</td>
                    <td style={{ padding: "10px 14px" }}>
                      <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.7, bgcolor: "rgba(2,56,97,0.06)", borderRadius: "7px", px: 1.2, py: 0.4 }}>
                        <DevicesOtherRoundedIcon sx={{ fontSize: "0.85rem", color: "#035a96" }} />
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "#023861", whiteSpace: "nowrap" }}>{row.deviceType || "-"}</Typography>
                      </Box>
                    </td>
                    <td style={{ padding: "10px 14px" }}>
                      <Box sx={{ display: "inline-block", bgcolor: "#f0fdf4", color: "#15803d", borderRadius: "7px", px: 1.2, py: 0.4, fontSize: "0.78rem", fontWeight: 700, letterSpacing: 1, fontFamily: "monospace" }}>{row.deviceId || "-"}</Box>
                    </td>
                    <td style={{ padding: "10px 14px", textAlign: "center" }}>
                      <Box sx={{ display: "flex", gap: 0.5, justifyContent: "center" }}>
                        <Tooltip title="Edit">
                          <IconButton size="small" sx={{ p: "6px", color: "#1976d2", "&:hover": { bgcolor: "#e3f2fd" }, borderRadius: "7px" }}>
                            <EditRoundedIcon sx={{ fontSize: "1.1rem" }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton size="small" onClick={() => handleDelete(row.id)} sx={{ p: "6px", color: "#d32f2f", "&:hover": { bgcolor: "#ffebee" }, borderRadius: "7px" }}>
                            <DeleteOutlineRoundedIcon sx={{ fontSize: "1.1rem" }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Box>
        <Box sx={{ px: 3, py: 1.5, borderTop: "1px solid #f0f4f8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography sx={{ fontSize: "0.72rem", color: "#94a3b8" }}>Showing {nodes.length} node{nodes.length !== 1 ? "s" : ""}</Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "#cbd5e1" }}>RTMS Node Registry</Typography>
        </Box>
      </Card> */}
    </>
  );
}

const primaryButton = {
  background: "linear-gradient(90deg, #023861, #035a96)",

  borderRadius: "8px",

  fontWeight: 700,

  textTransform: "none",

  px: 2.5,

  boxShadow: "0 4px 12px rgba(2,56,97,0.25)",

  "&:hover": {
    background: "linear-gradient(90deg, #011f3d, #023861)",
  },
};

export default AdminDashboard;
