import { useMutation } from "@tanstack/react-query";
import {
  forgotPassword,
  login,
  register,
  resetPassword,
  sendOtpLogin,
  sendOtpRegister,
} from "../../../apis/Service";

export const useSendLoginOtpMutation = () => useMutation({ mutationFn: sendOtpLogin });
export const useLoginMutation = () => useMutation({ mutationFn: login });
export const useSendRegisterOtpMutation = () => useMutation({ mutationFn: sendOtpRegister });
export const useRegisterMutation = () => useMutation({ mutationFn: register });
export const useForgotPasswordMutation = () => useMutation({ mutationFn: forgotPassword });
export const useResetPasswordMutation = () => useMutation({ mutationFn: resetPassword });
