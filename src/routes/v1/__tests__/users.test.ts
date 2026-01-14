import request, { Response } from "supertest";
import express, { Express } from "express";
import usersRouter from "@/routes/v1/users";

// Mock the database services
jest.mock("@/services/database/users", () => ({
  userExists: jest.fn(),
  createUser: jest.fn(),
  getUser: jest.fn(),
}));

jest.mock("@/services/database/progress", () => ({
  fetchUserProgress: jest.fn(),
  updateUserProgress: jest.fn(),
}));

const {
  userExists,
  createUser,
  getUser,
  // eslint-disable-next-line @typescript-eslint/no-require-imports
} = require("@/services/database/users");

const {
  fetchUserProgress,
  updateUserProgress,
  // eslint-disable-next-line @typescript-eslint/no-require-imports
} = require("@/services/database/progress");

let app: Express;

beforeAll(() => {
  app = express();
  app.use(express.json());
  app.use("/", usersRouter);
});

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Users Router", () => {
  describe("POST /users/register", () => {
    it("should register new user successfully (201)", async () => {
      userExists.mockReturnValue(false);
      createUser.mockReturnValue({ id: 1, email: "test@example.com" });

      const res: Response = await request(app)
        .post("/users/register")
        .send({ email: "test@example.com", password: "Pa$$word123" });

      expect(res.status).toBe(201);
      expect(res.body.message).toBe("User registered");
      expect(res.body.user).toEqual({ id: 1, email: "test@example.com" });
      expect(createUser).toHaveBeenCalledWith(
        "test@example.com",
        "Pa$$word123",
      );
    });

    it("should return 400 for missing email", async () => {
      const res: Response = await request(app)
        .post("/users/register")
        .send({ password: "Pa$$word123" });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Invalid request body");
      expect(res.body.details).toMatchInlineSnapshot(`
       [
         {
           "message": "email is required and must be valid.",
         },
       ]
      `);
    });

    it("should return 400 for missing password", async () => {
      const res: Response = await request(app)
        .post("/users/register")
        .send({ email: "test@example.com" });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Invalid request body");
    });

    it("should return 409 if user already exists", async () => {
      userExists.mockReturnValue(true);

      const res: Response = await request(app)
        .post("/users/register")
        .send({ email: "test@example.com", password: "Pa$$word123" });

      expect(res.status).toBe(409);
      expect(res.body.error).toBe("User already exists");
      expect(createUser).not.toHaveBeenCalled();
    });
  });

  describe("POST /users/login", () => {
    it("should login successfully and return token", async () => {
      getUser.mockReturnValue({ id: 1, email: "test@example.com" });

      const res: Response = await request(app)
        .post("/users/login")
        .send({ email: "test@example.com", password: "password123" });

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Login successful");
      expect(res.body.token).toBe("mock-valid-token");
      expect(res.body.user).toEqual({ id: 1, email: "test@example.com" });
    });

    it("should return 401 for invalid credentials", async () => {
      getUser.mockReturnValue(null);

      const res: Response = await request(app)
        .post("/users/login")
        .send({ email: "wrong@example.com", password: "wrong" });

      expect(res.status).toBe(401);
      expect(res.body.error).toBe("Invalid credentials");
    });
  });

  describe("GET /users/:id/progress", () => {
    it("should return user progress successfully (200)", async () => {
      fetchUserProgress.mockReturnValue([{ course_id: 12345, score: 85 }]);

      const res: Response = await request(app)
        .get("/users/1/progress")
        .set("Authorization", "Bearer mock-valid-token");

      expect(res.status).toBe(200);
      expect(res.body).toEqual([{ course_id: 12345, score: 85 }]);
      expect(fetchUserProgress).toHaveBeenCalledWith(1, []);
    });

    it("should filter progress by courseIds query param", async () => {
      const res: Response = await request(app)
        .get("/users/1/progress?courseIds=12345,67890")
        .set("Authorization", "Bearer mock-valid-token");

      expect(res.status).toBe(200);
      expect(fetchUserProgress).toHaveBeenCalledWith(1, [12345, 67890]);
    });

    it("should return 401 without auth header", async () => {
      const res: Response = await request(app).get("/users/1/progress");

      expect(res.status).toBe(401);
      expect(res.body.error).toBe("Unauthorized - missing token");
    });

    it("should return 401 with invalid token", async () => {
      const res: Response = await request(app)
        .get("/users/1/progress")
        .set("Authorization", "Bearer invalid-token");

      expect(res.status).toBe(401);
      expect(res.body.error).toBe("Unauthorized - Invalid token");
    });

    it("should return 403 if user ID mismatch", async () => {
      // Mock user.id = 1, but requesting user 2
      const res: Response = await request(app)
        .get("/users/2/progress")
        .set("Authorization", "Bearer mock-valid-token");

      expect(res.status).toBe(403);
      expect(res.body.error).toBe("Access denied");
    });

    it("should return 404 if no progress found", async () => {
      fetchUserProgress.mockReturnValue([]);

      const res: Response = await request(app)
        .get("/users/1/progress")
        .set("Authorization", "Bearer mock-valid-token");

      expect(res.status).toBe(404);
      expect(res.body.message).toBe("No progress found");
    });

    it("should return 400 for non-numeric user ID", async () => {
      fetchUserProgress.mockReturnValue([]);

      const res: Response = await request(app)
        .get("/users/abc/progress")
        .set("Authorization", "Bearer mock-valid-token");

      expect(res.status).toBe(400);
    });
  });

  describe("POST /users/:id/progress", () => {
    it("should update user progress successfully", async () => {
      updateUserProgress.mockReturnValue([
        {
          user_id: 1,
          course_id: 12345,
          score: 95,
          completed_at: "2026-01-14T20:00:00Z",
        },
      ]);

      const res: Response = await request(app)
        .post("/users/1/progress")
        .set("Authorization", "Bearer mock-valid-token")
        .send([
          {
            user_id: 1,
            course_id: 12345,
            score: 95,
            completed_at: "2026-01-14T20:00:00Z",
          },
        ]);

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Progress updated");
      expect(updateUserProgress).toHaveBeenCalledWith(1, [
        {
          user_id: 1,
          course_id: 12345,
          score: 95,
          completed_at: "2026-01-14T20:00:00Z",
        },
      ]);
    });

    it("should return 403 for unauthorized user ID", async () => {
      const res: Response = await request(app)
        .post("/users/2/progress")
        .set("Authorization", "Bearer mock-valid-token")
        .send([
          {
            user_id: 1,
            course_id: 12345,
            score: 95,
            completed_at: "2026-01-14T20:00:00Z",
          },
        ]);

      expect(res.status).toBe(403);
      expect(res.body.error).toBe("Access denied");
    });

    it("should return 403 for unauthorized user ID in body", async () => {
      const res: Response = await request(app)
        .post("/users/1/progress")
        .set("Authorization", "Bearer mock-valid-token")
        .send([
          {
            user_id: 2,
            course_id: 12345,
            score: 95,
            completed_at: "2026-01-14T20:00:00Z",
          },
        ]);

      expect(res.status).toBe(403);
      expect(res.body.error).toBe("Access denied");
    });

    it("should return 401 without auth token", async () => {
      const res: Response = await request(app)
        .post("/users/1/progress")
        .send([{ course_id: 12345, score: 95 }]);

      expect(res.status).toBe(401);
      expect(res.body.error).toBe("Unauthorized - missing token");
    });

    it("should return 400 for non-numeric user ID", async () => {
      const res: Response = await request(app)
        .post("/users/abc/progress")
        .set("Authorization", "Bearer mock-valid-token");

      expect(res.status).toBe(400);
    });
  });
});
