import {
  validateRequestBody,
  validateRequestParams,
  validateRequestQuery,
} from "@/middlewares/validation";
import { userProgressBodySchema } from "@/schemas/progress";
import {
  userLoginBodySchema,
  userProgressParamsSchema,
  userProgressQuerySchema,
  userRegistrationBodySchema,
} from "@/schemas/users";
import {
  fetchUserProgress,
  updateUserProgress,
} from "@/services/database/progress";
import { createUser, getUser, userExists } from "@/services/database/users";
import express, { NextFunction, Request, Response } from "express";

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
usersRouter.post(
  "/users/register",
  validateRequestBody(userRegistrationBodySchema),
  async (req, res) => {
    const { email, password } = req.body;

    if (userExists(email)) {
      return res.status(409).json({ error: "User already exists" });
    }

    const newUser = createUser(email, password);

    res.status(201).json({
      message: "User registered",
      user: newUser,
    });
  },
);

// POST /users/login - Login user
usersRouter.post(
  "/users/login",
  validateRequestBody(userLoginBodySchema),
  (req, res) => {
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
  },
);

// GET /users/:id/progress - Get all user progress
// GET /users/:id/progress?courseIds=12345,67890 - Get progress for specific courses
usersRouter.get(
  "/users/:id/progress",
  authenticateUser,
  validateRequestParams(userProgressParamsSchema),
  validateRequestQuery(userProgressQuerySchema),
  (req, res) => {
    const userId = userProgressParamsSchema.parse(req.params).id;
    const courseIds = userProgressQuerySchema.parse(req.query).courseIds;
    // Authorization check
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Access denied" });
    }
    const userProgress = fetchUserProgress(userId, courseIds || []);

    if (userProgress.length === 0) {
      return res.status(404).json({ message: "No progress found" });
    }

    res.json(userProgress);
  },
);

// POST /users/:id/progress - Update user progress
usersRouter.post(
  "/users/:id/progress",
  authenticateUser,
  validateRequestParams(userProgressParamsSchema),
  validateRequestBody(userProgressBodySchema),
  authenticateUser,
  (req, res) => {
    const paramsUserId = userProgressParamsSchema.parse(req.params).id;
    const bodyUserIdArray = userProgressBodySchema
      .parse(req.body)
      .map((p) => p.user_id);
    const progressData = req.body;

    // Authorization check
    if (
      req.user?.id !== paramsUserId ||
      bodyUserIdArray.length !== 1 ||
      bodyUserIdArray[0] !== req.user?.id
    ) {
      return res.status(403).json({ error: "Access denied" });
    }

    const updatedProgessData = updateUserProgress(paramsUserId, progressData);
    res.json({ message: "Progress updated", updatedProgessData });
  },
);

export default usersRouter;
