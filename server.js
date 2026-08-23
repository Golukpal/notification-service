const app = require("./src/app");
const env = require("./src/config/env");

const startServer = () => {
  app.listen(env.port, () => {
    console.log(
      `Notification Service running on http://localhost:${env.port}`
    );
  });
};

startServer();