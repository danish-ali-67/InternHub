import jwt from "jsonwebtoken";

const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check whether the token was provided
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Please log in.",
      });
    }

    // Extract the token from "Bearer <token>"
    const token = authHeader.split(" ")[1];
//     console.log("Backend token parts:", token?.split(".").length);
// console.log("Backend token length:", token?.length);
// console.log("Backend token has whitespace:", /\s/.test(token || ""));
//     console.log("Authorization header received:", !!authHeader);
//     console.log("Bearer format valid:", authHeader.startsWith("Bearer "));
//     console.log("Token received:", !!token);
//     console.log("JWT secret available:", !!process.env.JWT_SECRET);
    // Verify the token using the backend secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Make the verified user's data available to the next handler
    req.user = decoded;

    next();
    // router.get("/me", verifyToken, getMe);
  } catch (error) {
    console.log("JWT Error:", error.name, error.message);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};
// check if the user is a recruiter
export const recruiterOnly = (req, res, next) => {
    if (req.user.role !== "recruiter") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Recruiters only.",
        });
    }

    next();
};
// check if the user is a student
export const studentOnly = (req, res, next) => {
  if (req.user.role !== "student") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Students only.",
    });
  }

  next();
};

// export default authMiddleware;
export default protect;