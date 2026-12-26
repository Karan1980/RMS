import React, { useState, useEffect } from "react";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useSelector, useDispatch } from "react-redux";
import PageContainer from "../../components/HOC/PageContainer";
import { useNavigate, Link } from "react-router-dom";
import OTPInput from "react-otp-input";
import {
  useLoginMutation,
  useSendLoginOtpMutation,
} from "../../features/auth/api/authMutations";
import {
  setOtp,
  setAuthenticated,
  setAuthToken,
  setRole,
  setOrganizationName,
} from "../../apis/authSlice";
import { toast } from "react-toastify";

export default function OtpLogin() {
  const [otpValue, setOtpValue] = useState("");
  const [timer, setTimer] = useState(200);
  const [isExpired, setIsExpired] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { username, password } = useSelector((state) => state.auth);
  const loginMutation = useLoginMutation();
  const resendOtpMutation = useSendLoginOtpMutation();

  useEffect(() => {
    if (timer > 0) {
      const countdown = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(countdown);
    } else {
      setIsExpired(true);
      toast.error("OTP has expired. Please request a new one.");
    }
  }, [timer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await loginMutation.mutateAsync({
        username,
        password,
        otp: otpValue,
      });
      // console.log(response);
      if (!response.success) {
        dispatch(setOtp(otpValue));
        dispatch(setAuthenticated(true));
        dispatch(setAuthToken(response.token));
        dispatch(setRole(response.data.role));
        dispatch(setOrganizationName(response.data.organization));
        toast.success("Login successful!");
        navigate(response.data.role === "admin" ? "/admin" : "/dashboard");
      } else {
        toast.error("OTP does not match.");
      }
    } catch (error) {
      console.error(error);

      navigate("/dashboard");
      toast.error("OTP verification failed.");
    }
  };

  const handleResendOtp = async () => {
    if (isExpired) {
      try {
        const response = await resendOtpMutation.mutateAsync({
          username,
          password,
        });
        if (response.success) {
          toast.success("OTP resent successfully!");
          setOtpValue("");
          setTimer(200);
          setIsExpired(false);
        } else {
          toast.error("Failed to resend OTP.");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error resending OTP.");
      }
    } else {
      toast.error("Please wait for the current OTP to expire.");
    }
  };

  const minutes = Math.floor(timer / 60);
  const seconds = String(timer % 60).padStart(2, "0");

  return (
    <PageContainer showheader showfooter className="bgImg">
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        px={2}
        sx={{ flex: 1 }}
      >
        <Card
          sx={{
            width: { xs: "100%", sm: 420 },
            background: "linear-gradient(160deg, #ffffff 0%, #eaf4fb 100%)",
            boxShadow: "0 8px 32px rgba(2,56,97,0.18)",
            borderRadius: "16px",
            border: "1px solid rgba(2,56,97,0.1)",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ px: { xs: 3, sm: 4 }, py: { xs: 3, sm: 4 } }}>
            {/* Icon + Title */}
            <Box textAlign="center" mb={3}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #023861, #035a96)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 1.5,
                  boxShadow: "0 4px 18px rgba(2,56,97,0.35)",
                }}
              >
                <MarkEmailReadIcon sx={{ color: "#fff", fontSize: "2rem" }} />
              </Box>
              <Typography
                sx={{
                  fontSize: { xs: "1.4rem", sm: "1.6rem" },
                  fontWeight: 700,
                  color: "#023861",
                  lineHeight: 1.2,
                }}
              >
                LOGIN ACCESS
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.78rem",
                  color: "#64748b",
                  mt: 0.8,
                  lineHeight: 1.5,
                }}
              >
                Enter the 6-digit OTP sent to your registered email address.
              </Typography>
            </Box>

            {/* Divider */}
            <Box
              sx={{
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, rgba(2,56,97,0.15), transparent)",
                mb: 3,
              }}
            />

            <form onSubmit={handleSubmit}>
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                gap={3}
              >
                {/* OTP Input */}
                <OTPInput
                  value={otpValue}
                  onChange={setOtpValue}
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
                      onBlur={(e) =>
                        (e.target.style.borderColor = "rgba(2,56,97,0.25)")
                      }
                    />
                  )}
                />

                {/* Timer */}
                <Box textAlign="center">
                  {isExpired ? (
                    <Typography
                      sx={{
                        fontSize: "0.82rem",
                        color: "#e53935",
                        fontWeight: 600,
                      }}
                    >
                      OTP expired. Please resend.
                    </Typography>
                  ) : (
                    <Typography sx={{ fontSize: "0.82rem", color: "#64748b" }}>
                      Time remaining:{" "}
                      <span
                        style={{
                          fontWeight: 700,
                          color: timer <= 30 ? "#e53935" : "#023861",
                        }}
                      >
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
                  disabled={
                    isExpired || otpValue.length < 6 || loginMutation.isPending
                  }
                  sx={{
                    py: 1.2,
                    background: "linear-gradient(90deg, #023861, #035a96)",
                    borderRadius: "8px",
                    fontWeight: 700,
                    letterSpacing: 0.8,
                    fontSize: "0.92rem",
                    textTransform: "none",
                    boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
                    "&:hover": {
                      background: "linear-gradient(90deg, #011f3d, #023861)",
                      boxShadow: "0 6px 18px rgba(2,56,97,0.45)",
                    },
                    "&.Mui-disabled": {
                      background: "rgba(2,56,97,0.2)",
                      color: "#fff",
                    },
                  }}
                >
                  {loginMutation.isPending ? "Verifying…" : "Verify OTP"}
                </Button>

                {/* Resend + Back */}
                <Box
                  textAlign="center"
                  display="flex"
                  flexDirection="column"
                  gap={0.8}
                >
                  <Typography
                    onClick={handleResendOtp}
                    sx={{
                      fontSize: "0.82rem",
                      color: "#035a96",
                      fontWeight: 600,
                      cursor: "pointer",
                      textDecoration: "underline",
                      opacity: isExpired ? 1 : 0.5,
                      "&:hover": { color: "#023861" },
                    }}
                  >
                    Resend OTP
                  </Typography>
                  <Link
                    to="/"
                    style={{
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "4px",
                      color: "#023861",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                    }}
                  >
                    <ArrowBackIcon sx={{ fontSize: "0.9rem" }} />
                    Back to Login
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
