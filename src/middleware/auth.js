import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
  let token = req.cookies?.accessToken;

  if (!token && req.headers.authorization) {
    const authHeader = req.headers.authorization;
    if (authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }

  if (!token) {
    return res.status(401).send({
      status: 0,
      message: "Unauthorized: Access token is missing",
      code: "UNAUTHORIZED"
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    const isExpired = err.name === "TokenExpiredError";
    
    return res.status(403).send({
      status: 0,
      message: isExpired ? "Access Token has expired" : "Forbidden: Invalid Authentication Token",
      code: isExpired ? "TOKEN_EXPIRED" : "INVALID_TOKEN"
    });
  }
};
