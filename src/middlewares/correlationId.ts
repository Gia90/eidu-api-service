import { expressMiddleware } from "cls-rtracer";
import { v4 as uuidv4 } from "uuid";

const correlationIdMiddleware = expressMiddleware({
  // Respect request header flag, use a value from
  // the specified header (if the value is present).
  useHeader: true,
  // Add request id to response header
  echoHeader: true,
  // Request/response header name
  headerName: "X-Correlation-ID",
  // A custom function to generate your request ids (default: UUID v1).
  requestIdFactory: uuidv4,
});

export default correlationIdMiddleware;
