import dns from "node:dns";
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import app from "./app.js";
import {env} from "./config/env.js"
import { connectDatabase } from "./config/database.js";

const startServer = async () => {
  await connectDatabase();

  app.listen(env.port, () => {
    console.log(`app is running on port ${env.port}`)
  })
}

startServer();