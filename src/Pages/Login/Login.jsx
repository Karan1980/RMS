import React, { useState } from "react";
import {
  Button,
  Grid,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
  Card,
  CardContent,
  Box,
  Dialog,
  DialogContent,
  Backdrop,
} from "@mui/material";
import PageContainer from "../../components/HOC/PageContainer";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { setLoginDetails } from "../../apis/authSlice";
import HttpsIcon from "@mui/icons-material/Https";
import { toast } from "react-toastify";
import { AccountCircle, Visibility, VisibilityOff } from "@mui/icons-material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import SettingsApplicationsRoundedIcon from "@mui/icons-material/SettingsApplicationsRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const ADMIN_USERNAME = import.meta.env.VITE_ADMIN_USERNAME;
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;

function AdminPortalModal({ open, onClose, onSelect }) {
  const [hovered, setHovered] = useState(null);

  const options = [
    {
      id: "dashboard",
      icon: <DashboardRoundedIcon sx={{ fontSize: "2.2rem" }} />,
      title: "Dashboard",
      gradient: "linear-gradient(135deg, #023861 0%, #035a96 100%)",
      hoverGlow: "rgba(2,56,97,0.35)",
    },
    {
      id: "admin",
      icon: <SettingsApplicationsRoundedIcon sx={{ fontSize: "2.2rem" }} />,
      title: "Admin Settings",
      gradient: "linear-gradient(135deg, #1a237e 0%, #283593 100%)",
      hoverGlow: "rgba(26,35,126,0.35)",
    },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      BackdropProps={{
        sx: {
          backdropFilter: "blur(8px)",
          backgroundColor: "rgba(2,20,40,0.65)",
        },
      }}
      PaperProps={{
        sx: {
          borderRadius: "0px",
          overflow: "visible",
          background: "linear-gradient(160deg, #e8f4fd 0%, #dbeeff 100%)",
          boxShadow: "0 0 40px 8px rgba(2,56,97,0.3), 0 32px 80px rgba(2,56,97,0.2)",
          border: "1px solid rgba(3,90,150,0.2)",
          width: "800px",
          maxWidth: "800px",
        },
      }}
    >
      <DialogContent sx={{ p: 0, overflow: "visible" }}>
        <Box sx={{ p: 12, borderRadius: "16px" }}>
          {/* <Typography
            sx={{
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "#94a3b8",
              textTransform: "uppercase",
              letterSpacing: 1,
              mb: 2,
            }}
          >
            Choose Portal
          </Typography> */}

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 3,
              justifyContent: { xs: "center", sm: "space-between" },
              alignItems: "center",
            }}
          >
            {options.map((opt) => (
              <Box
                key={opt.id}
                onClick={() => onSelect(opt.id)}
                onMouseEnter={() => setHovered(opt.id)}
                onMouseLeave={() => setHovered(null)}
                sx={{
                  width: 220,
                  height: 180,
                  borderRadius: "12px",
                  border: hovered === opt.id ? "2px solid #035a96" : "2px solid rgba(3,90,150,0.2)",
                  background: hovered === opt.id ? "linear-gradient(160deg, #ffffff 0%, #cce6ff 100%)" : "linear-gradient(160deg, #f0f8ff 0%, #dbeeff 100%)",
                  boxShadow: hovered === opt.id ? `0 6px 24px ${opt.hoverGlow}` : "0 2px 12px rgba(2,56,97,0.1)",
                  cursor: "pointer",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s ease",
                }}
              >

                <Box sx={{ p: 3, textAlign: "center" }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: "14px",
                      background: opt.gradient,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      mb: 2,
                      mx: "auto",
                      boxShadow: `0 6px 20px ${opt.hoverGlow}`,
                    }}
                  >
                    {opt.icon}
                  </Box>

                  <Typography
                    sx={{
                      fontSize: "1rem",
                      fontWeight: 800,
                      color: "#1e293b",
                      mb: 0.5,
                    }}
                  >
                    {opt.title}
                  </Typography>

                  {/* <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 0.5,
                      mt: 1,
                    }}
                  > */}
                    {/* <Typography
                      sx={{
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        background: opt.gradient,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                    {opt.title}
                    </Typography> */}
                    {/* <ArrowForwardRoundedIcon
                      sx={{
                        fontSize: "0.9rem",
                        color: "#035a96",
                        transition: "transform 0.2s",
                        transform:
                          hovered === opt.id
                            ? "translateX(4px)"
                            : "translateX(0)",
                      }}
                    /> */}
                  {/* </Box> */}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

function Login() {
  const [formValues, setFormValues] = useState({ username: "", password: "" });
  const [visible, setVisible] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClickShowPassword = () => setVisible((prev) => !prev);
  const handleMouseDownPassword = (e) => e.preventDefault();
  const handleInputs = (e) =>
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formValues.username === ADMIN_USERNAME &&
      formValues.password === ADMIN_PASSWORD
    ) {
      dispatch(
        setLoginDetails({
          username: formValues.username,
          password: formValues.password,
        }),
      );
      setAdminModalOpen(true);
      return;
    }

    try {
      const response = { success: true, message: "OTP Sent (Mock)" };
      if (response.success) {
        dispatch(
          setLoginDetails({
            username: formValues.username,
            password: formValues.password,
          }),
        );
        toast.success("OTP sent successfully!");
        navigate("/otp");
      } else {
        toast.error("Invalid username or password.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Login failed.");
    }
  };

  const handlePortalSelect = (portal) => {
    setAdminModalOpen(false);
    if (portal === "admin") {
      navigate("/admin-dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <PageContainer
      className="login-form-bg-image"
      showfooter="true"
      showheader="true"
    >
      <Box
        display="flex"
        justifyContent={{ xs: "center", md: "flex-start" }}
        alignItems="center"
        pl={{ xs: 2, md: 8, lg: 12 }}
        px={2}
        sx={{ minHeight: "100%" }}
      >
        <Card
          sx={{
            width: { xs: "100%", sm: 420, md: 420 },
            background: "linear-gradient(160deg, #ffffff 0%, #eaf4fb 100%)",
            boxShadow: "0 8px 32px rgba(2,56,97,0.18)",
            borderRadius: "16px",
            border: "1px solid rgba(2,56,97,0.1)",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ px: { xs: 3, sm: 4 }, py: 3 }}>
            <Box textAlign="center" mb={3}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #023861, #035a96)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 1.5,
                  boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
                }}
              >
                <HttpsIcon sx={{ color: "#fff", fontSize: "1.6rem" }} />
              </Box>
              <Typography
                sx={{
                  fontSize: { xs: "1.4rem", sm: "1.6rem" },
                  fontWeight: 700,
                  color: "#023861",
                  lineHeight: 1.2,
                }}
              >
                Welcome Back
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.8rem",
                  color: "#2e7d32",
                  mt: 0.5,
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Real Time Well Monitoring System
              </Typography>
            </Box>

            <form onSubmit={handleSubmit}>
              <Box display="flex" flexDirection="column" gap={2.5}>
                <Box sx={{ display: "flex", alignItems: "flex-end" }}>
                  <AccountCircle
                    sx={{ color: "#023861", mr: 1.5, mb: 0.5 }}
                    fontSize="medium"
                  />
                  <TextField
                    label="Username"
                    name="username"
                    variant="standard"
                    value={formValues.username}
                    onChange={handleInputs}
                    required
                    fullWidth
                    inputProps={{ "aria-label": "Username" }}
                  />
                </Box>
                <Box sx={{ display: "flex", alignItems: "flex-end" }}>
                  <HttpsIcon
                    sx={{ color: "#023861", mr: 1.5, mb: 0.5 }}
                    fontSize="medium"
                  />
                  <TextField
                    variant="standard"
                    name="password"
                    type={visible ? "text" : "password"}
                    label="Password"
                    value={formValues.password}
                    onChange={handleInputs}
                    required
                    fullWidth
                    inputProps={{ "aria-label": "Password" }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={handleClickShowPassword}
                            onMouseDown={handleMouseDownPassword}
                            edge="end"
                            size="small"
                          >
                            {visible ? (
                              <VisibilityOff fontSize="small" />
                            ) : (
                              <Visibility fontSize="small" />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Box>
              </Box>

              <Box textAlign="right" mt={1.5}>
                <Link
                  to="/forgot"
                  style={{
                    textDecoration: "none",
                    fontSize: "0.8rem",
                    color: "#035a96",
                  }}
                >
                  Forgot Password?
                </Link>
              </Box>

              <Button
                variant="contained"
                fullWidth
                type="submit"
                sx={{
                  mt: 2.5,
                  py: 1.2,
                  background: "linear-gradient(90deg, #023861, #035a96)",
                  borderRadius: "8px",
                  fontWeight: 700,
                  letterSpacing: 1,
                  fontSize: "0.95rem",
                  boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
                  "&:hover": {
                    background: "linear-gradient(90deg, #011f3d, #023861)",
                    boxShadow: "0 6px 18px rgba(2,56,97,0.45)",
                  },
                }}
              >
                Login
              </Button>

              <Typography
                textAlign="center"
                sx={{ mt: 2, fontSize: "0.82rem", color: "#555" }}
              >
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  style={{
                    textDecoration: "none",
                    color: "#023861",
                    fontWeight: 600,
                  }}
                >
                  Sign Up
                </Link>
              </Typography>
            </form>
          </CardContent>
        </Card>
      </Box>

      <AdminPortalModal
        open={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        onSelect={handlePortalSelect}
      />
    </PageContainer>
  );
}
export default Login;
