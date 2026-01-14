import express from "express";
import correlationIdMiddleware from "./middlewares/correlationId";

import errorHandler from "./middlewares/errorHanlder";
import errorLogger from "./middlewares/errorLogger";
import requestLoggerMiddleware from "./middlewares/requestLogger";

import coursesRouter from "./routes/v1/courses";
import heathCheckRouter from "./routes/v1/healthcheck";
import usersRouter from "./routes/v1/users";

const app = express();

// Middlewares
app.use(correlationIdMiddleware);
app.use(requestLoggerMiddleware);

// @TODO: add openapi spec generation

app.use(express.json());
app.use(express.urlencoded());

const routes = [heathCheckRouter, coursesRouter, usersRouter];

app.use("/api/v1", routes);
// Use v1 as default
app.use("/api", routes);

// Keep the errorHanlder and Logger middleware as last
app.use(errorLogger);
app.use(errorHandler);

export default app;
