import { axiosProtected, axiosPublic } from "./axios";

// Login API
export const login = (credentials) =>
  axiosPublic.post("/accounts/login/", credentials).then((r) => r.data);

// Signup API
export const signup = (credentials) =>
  axiosPublic.post("/accounts/register/", credentials).then((r) => r.data);

// Verify OTP
export const verifyOtp = ({ email, otp }) =>
  axiosPublic.post("/accounts/otp/verify/", { email, otp }).then(r => r.data);

// Resend OTP
export const resendOtp = ({ email }) =>
  axiosPublic.post("/accounts/otp/resend/", { email }).then(r => r.data);

// Refresh token API
export const refreshAccess = () =>
  axiosPublic.post(
    "/accounts/token/refresh/",
    {}, // empty body
    { withCredentials: true } // send HttpOnly cookie
  ).then((r) => r.data);



// Logout API
export const logoutApi = (refresh) =>
  axiosProtected.post("/accounts/logout/", { refresh }).then((r) => r.data);
