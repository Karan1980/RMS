import React, { useState } from "react";
import PageContainer from "../components/HOC/PageContainer";
import { Typography, TextField, Button, Box, Card, CardContent, InputAdornment, CircularProgress } from "@mui/material";
import BadgeIcon from "@mui/icons-material/Badge";
import SearchIcon from "@mui/icons-material/Search";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import { checkStatus } from "../apis/Service";
import { setCheckAuthenticated, setCheckDetails } from "../apis/authSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

function PopUp() {
  const [employeeId, setEmployeeId] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // const response = await checkStatus({ employeeID: employeeId });
      const response = { success: true, data: {} };
      if (response?.success) {
        dispatch(setCheckDetails(response.data));
        dispatch(setCheckAuthenticated(true));
        toast.success("Registration details fetched successfully!");
        navigate("/CheckStatus");
      } else {
        toast.error("Employee ID does not match.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Employee ID verification failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer showheader showfooter className="bgImg">
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        px={{ xs: 2, sm: 4 }}
        sx={{ minHeight: "100%" }}
      >
        <Card
          sx={{
            width: { xs: "100%", sm: 420 },
            background: "linear-gradient(160deg, #ffffff 0%, #eaf4fb 100%)",
            boxShadow: "0 8px 32px rgba(2,56,97,0.18)",
            borderRadius: { xs: "12px", sm: "16px" },
            border: "1px solid rgba(2,56,97,0.1)",
          }}
        >
          <CardContent sx={{ px: { xs: 3, sm: 4 }, py: { xs: 3, sm: 4 } }}>

            {/* Icon Badge */}
            <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
              <Box sx={{
                width: { xs: 52, sm: 60 },
                height: { xs: 52, sm: 60 },
                borderRadius: "50%",
                background: "linear-gradient(135deg, #023861, #035a96)",
                display: "flex", alignItems: "center", justifyContent: "center",
                mb: 1.5,
                boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
              }}>
                <AssignmentIndIcon sx={{ color: "#fff", fontSize: { xs: "1.6rem", sm: "1.9rem" } }} />
              </Box>
              <Typography sx={{ fontSize: { xs: "1.2rem", sm: "1.5rem" }, fontWeight: 700, color: "#023861" }}>
                Check Status
              </Typography>
              <Typography sx={{ fontSize: { xs: "0.68rem", sm: "0.78rem" }, color: "#2e7d32", mt: 0.4, letterSpacing: 0.5, textTransform: "uppercase", fontWeight: 500 }}>
                Track Your Registration
              </Typography>
            </Box>

            {/* Divider line */}
            <Box sx={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(2,56,97,0.15), transparent)", mb: 3 }} />

            <form onSubmit={handleSubmit}>
              <Box display="flex" flexDirection="column" gap={2.5}>

                <TextField
                  label="Employee ID"
                  name="employeeId"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  variant="outlined"
                  fullWidth
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BadgeIcon sx={{ color: "#023861", fontSize: "1.1rem" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontSize: "0.85rem",
                      borderRadius: "8px",
                      "&:hover fieldset": { borderColor: "#035a96" },
                      "&.Mui-focused fieldset": { borderColor: "#023861" },
                    },
                    "& .MuiInputLabel-root.Mui-focused": { color: "#023861" },
                    "& .MuiInputLabel-root": { fontSize: "0.85rem" },
                  }}
                />

                <Button
                  variant="contained"
                  fullWidth
                  type="submit"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SearchIcon />}
                  sx={{
                    py: 1,
                    background: "linear-gradient(90deg, #023861, #035a96)",
                    borderRadius: "8px",
                    fontWeight: 700,
                    letterSpacing: 0.8,
                    fontSize: { xs: "0.82rem", sm: "0.9rem" },
                    boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
                    textTransform: "none",
                    "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)", boxShadow: "0 6px 18px rgba(2,56,97,0.45)" },
                    "&:disabled": { background: "rgba(2,56,97,0.4)", color: "#fff" },
                  }}
                >
                  {loading ? "Checking..." : "Check Status"}
                </Button>

                <Box textAlign="center">
                  <Typography sx={{ fontSize: { xs: "0.72rem", sm: "0.82rem" }, color: "#555" }}>
                    New here?{" "}
                    <Link to="/signup" style={{ textDecoration: "none", color: "#023861", fontWeight: 600 }}>Register Now</Link>
                  </Typography>
                  <Typography sx={{ fontSize: { xs: "0.72rem", sm: "0.82rem" }, color: "#555", mt: 0.5 }}>
                    Already have an account?{" "}
                    <Link to="/" style={{ textDecoration: "none", color: "#023861", fontWeight: 600 }}>Login</Link>
                  </Typography>
                </Box>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </PageContainer>
  );
}

export default PopUp;
