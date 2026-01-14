import express from "express";

const coursesRouter = express.Router();

// @TODO: fetch data from S3
// @TODO: id as number or string?
const coursesData = [
  {
    id: 12345,
    subject: "math",
    title: "Learning Addition",
    content: {},
  },
  {
    id: 67890,
    subject: "science",
    title: "Introduction to Physics",
    content: {},
  },
  {
    id: 11111,
    subject: "english",
    title: "Grammar basics",
    content: {},
  },
];

coursesRouter.get("/courses", (_req, res) => {
  res.status(200).send(coursesData);
});

// @TODO: validate params with zod (https://stevekinney.com/courses/full-stack-typescript/using-zod-with-express)
// Get a single course by ID
coursesRouter.get("/courses/:id", (req, res) => {
  const courseId = parseInt(req.params.id, 10);
  const course = coursesData.find((c) => c.id === courseId);

  if (!course) {
    return res.status(404).send({ message: "Course not found" });
  }

  res.status(200).send(course);
});

export default coursesRouter;
