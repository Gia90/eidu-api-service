import app from "./app";
import env from "./env";
import logger from "./logger";

const PORT = env.PORT || 5000;
app.listen(PORT, () => logger.info(`Server listening on port ${PORT}`));
