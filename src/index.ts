import express from "express";
import routes from "./routes";

import cors from "cors";

import chalk from "chalk";

const app = express();

app.use(cors());

app.use(routes);

app.listen(8080, () => {
  console.log(
    chalk.green.bold(`✅ Server started successfully on port 8080 🚀`)
  );
});
