import express from "express";

const coursesRouter = express.Router();

// @TODO: fetch data from real DB
// @IDEA: allow incremental updates to save bandwith

// Mocked DB table
const coursesTable = [
  {
    id: 12345,
    version: 1,
    subject: "math",
    title: "Learning Addition",
    downloadUrl: "s3://courses/additions_v1.zip",
  },
  {
    id: 12346,
    version: 2,
    subject: "math",
    title: "Learning Addition",
    downloadUrl: "s3://courses/additions_v2.zip",
    incrementaDownloadUrl: "s3://courses/additions_v1-2_incr.zip",
  },
  {
    id: 67890,
    version: 2,
    subject: "science",
    title: "Introduction to Physics",
    downloadUrl: "s3://courses/intro-physics.zip",
  },
  {
    id: 11111,
    version: 1,
    subject: "english",
    title: "Grammar basics",
    downloadUrl: "s3://courses/eng-grammar_v1.zip",
  },
];

coursesRouter.get("/courses", (_req, res) => {
  res.status(200).send(coursesTable);
});

// @TODO: validate params with zod (https://stevekinney.com/courses/full-stack-typescript/using-zod-with-express)
// Get a single course by ID
coursesRouter.get("/courses/:id", (req, res) => {
  const courseId = parseInt(req.params.id, 10);
  const course = coursesTable.find((c) => c.id === courseId);

  if (!course) {
    return res.status(404).send({ message: "Course not found" });
  }

  res.status(200).send(course);
});

export default coursesRouter;
