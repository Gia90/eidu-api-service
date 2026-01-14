// __tests__/coursesRouter.test.ts
import request, { Response } from "supertest";
import express, { Express } from "express";
import coursesRouter from "@/routes/v1/courses";

let app: Express;

beforeAll(() => {
  app = express();
  app.use(express.json());
  app.use("/", coursesRouter);
});

describe("Courses Router", () => {
  describe("GET /courses", () => {
    it("should return all courses with status 200", async () => {
      const res: Response = await request(app).get("/courses");

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });

    it("should return well structured courses responses", async () => {
      const res: Response = await request(app).get("/courses");
      const sample = res.body[0];

      expect(sample).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          subject: expect.any(String),
          title: expect.any(String),
          downloadUrl: expect.any(String),
        }),
      );
    });
  });

  describe("GET /courses/:id", () => {
    it("should return a specific course for valid numeric ID", async () => {
      const validId = 12345;
      const res: Response = await request(app).get(`/courses/${validId}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("id", validId);
    });

    it("should return 404 for a valid but non-existent ID", async () => {
      const res: Response = await request(app).get("/courses/99999");

      expect(res.status).toBe(404);
      expect(res.body).toEqual({ message: "Course not found" });
    });

    it("should return 400 when ID is not numeric", async () => {
      const res: Response = await request(app).get("/courses/abc");
      expect(res.status).toBe(400);
      expect(res.body.error).toEqual("Invalid request parameters");
    });
  });

  /**
   * Placeholder group for future validation testing
   * using zod or express-validator once integrated.
   */
  describe("Validation logic (future use)", () => {
    it("should reject requests with invalid ID parameter format", async () => {
      // Simulating Zod behavior once implemented
      const res: Response = await request(app).get("/courses/%20");
      expect(res.status).toBe(400); // Currently "not found"; later expect 400 for "invalid id"
    });
  });
});
