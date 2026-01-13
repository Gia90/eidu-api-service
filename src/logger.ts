import winston from "winston";
import env from "./env";
import { id as getCorrelationId } from "cls-rtracer";

const addCorrelationId = winston.format((info) => {
  info.correlationId = getCorrelationId();
  return info;
});

const loggerFormatsByEnv = {
  production: winston.format.combine(
    addCorrelationId(),
    winston.format.timestamp(),
    winston.format.json(),
  ),
  development: winston.format.combine(
    addCorrelationId(),
    winston.format.timestamp(),
    //winston.format.splat(),
    winston.format.printf(
      ({ timestamp, level, message, correlationId, stack, ...rest }) => {
        const meta =
          Object.keys(rest).length !== 0
            ? "\n" + JSON.stringify(rest, null, 2)
            : "";
        const stackTrace = stack || "" + "\n";
        return (
          `[${timestamp}][${correlationId}] ${level.toUpperCase()}: ${message} ` +
          meta +
          stackTrace
        );
      },
    ),
  ),
};

const logger = winston.createLogger({
  level: "info", // minimum level to log
  format: loggerFormatsByEnv[env.LOGGER],
  transports: [
    new winston.transports.Console(), // log to console
  ],
});

export default logger;
