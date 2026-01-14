import app from "./app";
import env from "./utils/env";
import logger from "./utils/logger";

const PORT = env.PORT || 5000;
app.listen(PORT, () => logger.info(`Server listening on port ${PORT}`));
