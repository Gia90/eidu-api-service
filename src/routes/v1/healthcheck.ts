import express from "express";

const heathCheckRouter = express.Router();

heathCheckRouter.get("/health", (_req, res) => {
  const responseData = {
    message: "OK",
    uptime: process.uptime(),
    date: new Date(),
  };
  res.status(200).send(responseData);
});

export default heathCheckRouter;
