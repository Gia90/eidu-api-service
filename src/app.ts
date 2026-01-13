import type { Request, Response } from "express";
import express from "express";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded());

// Routes
app.get("/", (req: Request, res: Response) => {
  res.send("Hello, from Express!!!");
});

export default app;
