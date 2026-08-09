import server from "@/app.js";
import { env } from "@/config/env.config.js";

const PORT = env.PORT || 5000;

server.listen(PORT, () => {
  console.log(
    `Server is running on port ${PORT} in ${process.env.NODE_ENV} mode`
  );
});

export default server;
