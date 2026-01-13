import express from "express";
import correlationIdMiddleware from "./middlewares/correlationId";

import heathCheckRouter from "./routes/v1/healthcheck";
import requestLoggerMiddleware from "./middlewares/requestLogger";
import errorLogger from "./middlewares/errorLogger";
import errorHandler from "./middlewares/errorHanlder";

const app = express();

// Middlewares
app.use(correlationIdMiddleware);
app.use(requestLoggerMiddleware);

// @TODO: openapi

app.use(express.json());
app.use(express.urlencoded());

const routes = [heathCheckRouter];

app.use("/api/v1", routes);
// Use v1 as default
app.use("/api", routes);

// Keep the errorHanlder and Logger middleware as last
app.use(errorLogger);
app.use(errorHandler);

export default app;
