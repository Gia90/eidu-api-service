import app from "./app";
import env from "./env";

const PORT = env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
