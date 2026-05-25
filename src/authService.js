import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "./prisma.js";

export const generateAccessToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username, email: user.email, role: user.role }, // Attached role to JWT payload
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "15m" }
  );
};

export const generateRefreshToken = (user) => {
  return jwt.sign(
    { id: user.id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "7d" }
  );
};

export const registerUserService = async (userData) => {
  const { username, email, password, role } = userData;

  if (!username || !email || !password || !role) {
    throw new Error("Username, email, password, and role are required");
  }

  const normalizedRole = role.toUpperCase();
  if (normalizedRole !== "TEACHER" && normalizedRole !== "STUDENT") {
    throw new Error("Role must be either TEACHER or STUDENT");
  }

  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [
        { email: email.toLowerCase() },
        { username: username.toLowerCase() }
      ]
    }
  });

  if (existingUser) {
    throw new Error("Username or Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await prisma.user.create({
    data: {
      username: username.toLowerCase(),
      email: email.toLowerCase(),
      password: hashedPassword,
      role: normalizedRole
    }
  });

  const { password: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

export const loginUserService = async (email, password, role) => {
  if (!email || !password || !role) {
    throw new Error("Email, password, and role are required");
  }

  const normalizedRole = role.toUpperCase();
  if (normalizedRole !== "TEACHER" && normalizedRole !== "STUDENT") {
    throw new Error("Role must be either TEACHER or STUDENT");
  }

  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() }
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // ✅ Strictly enforce that user logging in matches their registered role
  if (user.role !== normalizedRole) {
    throw new Error(`Unauthorized: This account is not registered as a ${normalizedRole}`);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  await prisma.user.update({
    where: { id: user.id },
    data: { refreshToken }
  });

  const { password: _, ...userWithoutPassword } = user;
  return { status: 1, message: "Login successful", user: userWithoutPassword, accessToken, refreshToken };
};

export const refreshAccessTokenService = async (token) => {
  if (!token) {
    throw new Error("Refresh Token is missing");
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
  } catch (err) {
    throw new Error("Invalid or expired Refresh Token");
  }

  const user = await prisma.user.findUnique({
    where: { id: decoded.id }
  });

  if (!user || user.refreshToken !== token) {
    throw new Error("Token is invalid or has been revoked");
  }

  const newAccessToken = generateAccessToken(user);
  return { accessToken: newAccessToken };
};

export const logoutUserService = async (userId) => {
  await prisma.user.update({
    where: { id: Number(userId) },
    data: { refreshToken: null }
  });
  return { success: true };
};
