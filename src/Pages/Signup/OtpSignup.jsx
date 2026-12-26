import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageContainer from "../../components/HOC/PageContainer";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import OTPInput from "react-otp-input";
import { useDispatch, useSelector } from "react-redux";
import { useRegisterMutation, useSendRegisterOtpMutation } from "../../features/auth/api/authMutations";
import { toast } from "react-toastify";
import { clearRegisterAuth, setRegisterAuthenticated } from "../../apis/authSlice";

export default function Otpsign() {
  const [emailOtpValue, setEmailOtpValue] = useState("");
  const [timer, setTimers] = useState(200);
  const [isExpired, setIsExpired] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    username, email, contactNumber, employeeID,
    organizationName, department, roleInRTMS, idCardPhoto, passportPhoto,
  } = useSelector((state) => state.registerAuth);
  const registerMutation = useRegisterMutation();
  const resendOtpMutation = useSendRegisterOtpMutation();

  useEffect(() => {
    if (timer > 0) {
      const countdown = setInterval(() => setTimers((prev) => prev - 1), 1000);
      return () => clearInterval(countdown);
    } else {
      setIsExpired(true);
      toast.error("OTP has expired. Please request a new one.");
    }
  }, [timer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("username", username);
    formData.append("email", email);
    formData.append("contactNumber", contactNumber);
    formData.append("employeeID", employeeID);
    formData.append("organizationName", organizationName);
    formData.append("department", department);
    formData.append("roleInRTMS", roleInRTMS);
    formData.append("emailOtp", emailOtpValue);
    if (passportPhoto instanceof File) formData.append("passportPhoto", passportPhoto);
    if (idCardPhoto instanceof File) formData.append("idCardPhoto", idCardPhoto);

    try {
      const response = await registerMutation.mutateAsync(formData);
      if (response.success) {
        dispatch(setRegisterAuthenticated(true));
        toast.success("Signup successful! Please wait for approval and check your status here.");
        navigate("/popup");
        dispatch(clearRegisterAuth());
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Registration failed.");
    }
  };

  const handleResendOtp = async () => {
    if (isExpired) {
      try {
        const response = await resendOtpMutation.mutateAsync({ email, contactNumber });
        if (response.success) {
          toast.success("OTP Resent Successfully!");
          setEmailOtpValue("");
          setTimers(200);
          setIsExpired(false);
        } else {
          toast.error("Failed to Resend OTP");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error Resending OTP");
      }
    } else {
      toast.error("Please wait for the current OTP to expire.");
    }
  };

  const minutes = Math.floor(timer / 60);
  const seconds = String(timer % 60).padStart(2, "0");

  return (
    <PageContainer showheader showfooter className="bgImg">
      <Box display="flex" justifyContent="center" alignItems="center" px={2} sx={{ flex: 1 }}>
        <Card sx={{
          width: { xs: "100%", sm: 420 },
          background: "linear-gradient(160deg, #ffffff 0%, #eaf4fb 100%)",
          boxShadow: "0 8px 32px rgba(2,56,97,0.18)",
          borderRadius: "16px",
          border: "1px solid rgba(2,56,97,0.1)",
          overflow: "hidden",
        }}>
          <CardContent sx={{ px: { xs: 3, sm: 4 }, py: { xs: 3, sm: 4 } }}>

            {/* Icon + Title */}
            <Box textAlign="center" mb={3}>
              <Box sx={{
                width: 64, height: 64, borderRadius: "50%",
                background: "linear-gradient(135deg, #023861, #035a96)",
                display: "flex", alignItems: "center", justifyContent: "center",
                mx: "auto", mb: 1.5,
                boxShadow: "0 4px 18px rgba(2,56,97,0.35)",
              }}>
                <MarkEmailReadIcon sx={{ color: "#fff", fontSize: "2rem" }} />
              </Box>
              <Typography sx={{ fontSize: { xs: "1.4rem", sm: "1.6rem" }, fontWeight: 700, color: "#023861", lineHeight: 1.2 }}>
                SIGNUP ACCESS
              </Typography>
              <Typography sx={{ fontSize: "0.78rem", color: "#64748b", mt: 0.8, lineHeight: 1.5 }}>
                Enter the 6-digit OTP sent to your registered email address.
              </Typography>
            </Box>

            {/* Divider */}
            <Box sx={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(2,56,97,0.15), transparent)", mb: 3 }} />

            <form onSubmit={handleSubmit}>
              <Box display="flex" flexDirection="column" alignItems="center" gap={3}>

                {/* OTP Input */}
                <OTPInput
                  value={emailOtpValue}
                  onChange={setEmailOtpValue}
                  numInputs={6}
                  disabled={isExpired}
                  renderSeparator={<span style={{ width: "8px" }} />}
                  renderInput={(props) => (
                    <input
                      {...props}
                      style={{
                        width: "42px",
                        height: "48px",
                        fontSize: "1.2rem",
                        fontWeight: 700,
                        textAlign: "center",
                        border: "1.5px solid rgba(2,56,97,0.25)",
                        borderRadius: "8px",
                        outline: "none",
                        color: "#023861",
                        background: "#f0f7ff",
                        transition: "border-color 0.2s",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#023861")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(2,56,97,0.25)")}
                    />
                  )}
                />

                {/* Timer */}
                <Box textAlign="center">
                  {isExpired ? (
                    <Typography sx={{ fontSize: "0.82rem", color: "#e53935", fontWeight: 600 }}>
                      OTP expired. Please resend.
                    </Typography>
                  ) : (
                    <Typography sx={{ fontSize: "0.82rem", color: "#64748b" }}>
                      Time remaining:{" "}
                      <span style={{ fontWeight: 700, color: timer <= 30 ? "#e53935" : "#023861" }}>
                        {minutes}:{seconds}
                      </span>
                    </Typography>
                  )}
                </Box>

                {/* Submit Button */}
                <Button
                  variant="contained"
                  fullWidth
                  type="submit"
                  disabled={isExpired || emailOtpValue.length < 6 || registerMutation.isPending}
                  sx={{
                    py: 1.2,
                    background: "linear-gradient(90deg, #023861, #035a96)",
                    borderRadius: "8px", fontWeight: 700, letterSpacing: 0.8,
                    fontSize: "0.92rem", textTransform: "none",
                    boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
                    "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)", boxShadow: "0 6px 18px rgba(2,56,97,0.45)" },
                    "&.Mui-disabled": { background: "rgba(2,56,97,0.2)", color: "#fff" },
                  }}
                >
                  {registerMutation.isPending ? "Registering…" : "Verify & Register"}
                </Button>

                {/* Resend + Back */}
                <Box textAlign="center" display="flex" flexDirection="column" gap={0.8}>
                  <Typography
                    onClick={handleResendOtp}
                    sx={{
                      fontSize: "0.82rem", color: "#035a96", fontWeight: 600,
                      cursor: "pointer", textDecoration: "underline",
                      opacity: isExpired ? 1 : 0.5,
                      "&:hover": { color: "#023861" },
                    }}
                  >
                    Resend OTP
                  </Typography>
                  <Link to="/signup" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "4px", color: "#023861", fontSize: "0.82rem", fontWeight: 600 }}>
                    <ArrowBackIcon sx={{ fontSize: "0.9rem" }} />
                    Back to Signup
                  </Link>
                </Box>

              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </PageContainer>
  );
}
