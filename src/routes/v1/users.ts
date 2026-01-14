import express, { NextFunction, Request, Response } from "express";

const usersRouter = express.Router();

// @TODO: fetch data from DB
const usersData = [
  { id: 1, email: "user1@example.com", password: "hashedpass1" },
  { id: 2, email: "user2@example.com", password: "hashedpass2" },
];

type Progress = {
  user_id: number;
  course_id: number;
  score: number;
  completed_at: string;
  ai_recommendations: number[];
};

const progressTable = new Map<string, Progress>([
  [
    "1-12345",
    {
      user_id: 1,
      course_id: 12345,
      score: 85,
      completed_at: "2026-01-13T20:00:00Z",
      ai_recommendations: [67890],
    },
  ],
  [
    "1-67890",
    {
      user_id: 1,
      course_id: 67890,
      score: 15,
      completed_at: "2026-01-12T20:00:00Z",
      ai_recommendations: [12345],
    },
  ],
]);

// @TODO: review code below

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
usersRouter.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }

  const existingUser = usersData.find((u) => u.email === email);
  if (existingUser) {
    return res.status(409).json({ error: "User already exists" });
  }

  const newUser = {
    id: usersData.length + 1,
    email,
    password: `hashed_${password}`, // Mock hashing
  };

  usersData.push(newUser);
  res.status(201).json({
    message: "User registered",
    user: { id: newUser.id, email: newUser.email },
  });
});

// POST /users/login - Login user
usersRouter.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = usersData.find(
    (u) => u.email === email && u.password === `hashed_${password}`,
  );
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

const fetchUserProgressFromDB = (userId: number, courseIds?: number[]) => {
  return [...progressTable.values()].filter(
    (p) => p.user_id === userId && courseIds?.includes(p.course_id),
  );
};

// GET /users/:id/progress - Get all user progress
// GET /users/:id/progress?courseIds=12345,67890 - Get progress for specific courses
usersRouter.get("/users/:id/progress", authenticateUser, (req, res) => {
  const userId = parseInt(req.params.id as string, 10);
  const courseIdsParam = req.query.courseIds as string | undefined;

  // Authorization check
  if (req.user?.id !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  const userProgress = fetchUserProgressFromDB(
    userId,
    courseIdsParam
      ? courseIdsParam.split(",").map((id) => parseInt(id.trim(), 10))
      : [],
  );

  if (userProgress.length === 0) {
    return res.status(404).json({ message: "No progress found" });
  }

  res.json(userProgress);
});

const updateUserProgressInDB = (userId: number, progress: Progress[]) => {
  const progressUpdateMap = new Map<string, Progress>(
    progress.map((p) => [`${p.user_id}-${p.course_id}`, p]),
  );
  progressUpdateMap.forEach((value, key) => progressTable.set(key, value));
  return progressTable;
};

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

  const updatedProgessData = updateUserProgressInDB(userId, progressData);

  res.json({ message: "Progress updated", updatedProgessData });
});

export default usersRouter;
