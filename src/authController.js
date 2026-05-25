import { 
  registerUserService, 
  loginUserService, 
  refreshAccessTokenService,
  logoutUserService
} from "./authService.js";

const cookieOptionsAccess = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 15 * 60 * 1000
};

const cookieOptionsRefresh = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

export const register = async (req, res) => {
  try {
    const user = await registerUserService(req.body);
    res.send({
      status: 1,
      message: "User registered successfully",
      user
    });
  } catch (err) {
    res.send({
      status: 0,
      message: err.message
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body; // Added role field lookup
    const result = await loginUserService(email, password, role); // Passed role to verification service

    res.cookie("accessToken", result.accessToken, cookieOptionsAccess);
    res.cookie("refreshToken", result.refreshToken, cookieOptionsRefresh);

    res.send({
      status: 1,
      message: result.message,
      user: result.user,
      accessToken: result.accessToken
    });
  } catch (err) {
    res.send({
      status: 0,
      message: err.message
    });
  }
};

export const refresh = async (req, res) => {
  try {
    const token = req.cookies?.refreshToken || req.body?.refreshToken;

    if (!token) {
      return res.send({
        status: 0,
        message: "Refresh token is missing"
      });
    }

    const { accessToken } = await refreshAccessTokenService(token);

    res.cookie("accessToken", accessToken, cookieOptionsAccess);

    res.send({
      status: 1,
      message: "Access token refreshed successfully",
      accessToken
    });
  } catch (err) {
    res.send({
      status: 0,
      message: err.message
    });
  }
};

export const logout = async (req, res) => {
  try {
    if (req.user?.id) {
      await logoutUserService(req.user.id);
    }

    res.clearCookie("accessToken", { httpOnly: true, secure: process.env.NODE_ENV === "production" });
    res.clearCookie("refreshToken", { httpOnly: true, secure: process.env.NODE_ENV === "production" });

    res.send({
      status: 1,
      message: "Logged out successfully"
    });
  } catch (err) {
    res.send({
      status: 0,
      message: err.message
    });
  }
};
