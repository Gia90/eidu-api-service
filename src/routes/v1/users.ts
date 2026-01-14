import express, { NextFunction, Request, Response } from "express";
import {
  fetchUserProgress,
  updateUserProgress,
} from "@/services/database/progress";
import { createUser, getUser, userExists } from "@/services/database/users";

const usersRouter = express.Router();

// Auth middleware (simple mock - replace with JWT/bcrypt in production)
const authenticateUser = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized - missing token" });
  }
  // Mock token validation (replace with real JWT verification)
  const token = authHeader.split(" ")[1];
  if (token === "mock-valid-token") {
    req.user = { id: 1 }; // Mock user
    next();
  } else {
    res.status(401).json({ error: "Unauthorized - Invalid token" });
  }
};

// POST /users/register - Register new user
usersRouter.post("/users/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }

  if (userExists(email)) {
    return res.status(409).json({ error: "User already exists" });
  }

  const newUser = createUser(email, password);

  res.status(201).json({
    message: "User registered",
    user: newUser,
  });
});

// POST /users/login - Login user
usersRouter.post("/users/login", (req, res) => {
  const { email, password } = req.body;

  const user = getUser(email, password);
  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // Mock JWT token
  res.json({
    message: "Login successful",
    token: "mock-valid-token",
    user: { id: user.id, email: user.email },
  });
});

// GET /users/:id/progress - Get all user progress
// GET /users/:id/progress?courseIds=12345,67890 - Get progress for specific courses
usersRouter.get("/users/:id/progress", authenticateUser, (req, res) => {
  const userId = parseInt(req.params.id as string, 10);
  const courseIdsParam = req.query.courseIds as string | undefined;

  // Authorization check
  if (req.user?.id !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  const userProgress = fetchUserProgress(
    userId,
    courseIdsParam?.length
      ? courseIdsParam.split(",").map((id) => parseInt(id.trim(), 10))
      : [],
  );

  if (userProgress.length === 0) {
    return res.status(404).json({ message: "No progress found" });
  }

  res.json(userProgress);
});

// POST /users/:id/progress - Update user progress
usersRouter.post("/users/:id/progress", authenticateUser, (req, res) => {
  const userId = parseInt(req.params.id as string, 10);
  const progressData = req.body;

  // Authorization check
  if (req.user?.id !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  // @TODO: validate body
  /*
  if (!content_ids || typeof score !== "number") {
    return res.status(400).json({ error: "Invalid progress data" });
  }
  */

  const updatedProgessData = updateUserProgress(userId, progressData);

  res.json({ message: "Progress updated", updatedProgessData });
});

export default usersRouter;
