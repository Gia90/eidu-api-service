import winston from "winston";
import { id as getCorrelationId } from "cls-rtracer";

const addCorrelationId = winston.format((info) => {
  info.correlationId = getCorrelationId();
  return info;
});

const logger = winston.createLogger({
  level: "info", // minimum level to log
  format: winston.format.combine(
    addCorrelationId(),
    winston.format.timestamp(),
    winston.format.printf(
      ({ timestamp, level, message, correlationId }) =>
        `[${timestamp}][${correlationId}] ${level.toUpperCase()}: ${message}`, // @TODO:format log as json instead
    ),
  ),
  transports: [
    new winston.transports.Console(), // log to console
  ],
});

export default logger;
