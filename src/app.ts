import express from "express";
import correlationIdMiddleware from "./middlewares/correlationId";

import heathCheckRouter from "./routes/v1/healthcheck";
import requestLoggerMiddleware from "./middlewares/requestLogger";

const app = express();

// Middlewares
app.use(correlationIdMiddleware);
app.use(requestLoggerMiddleware);

// @TODO: Add generic error handler
// @TODO: openapi

app.use(express.json());
app.use(express.urlencoded());

const routes = [heathCheckRouter];

app.use("/api/v1", routes);
// Use v1 as default
app.use("/api", routes);

export default app;
