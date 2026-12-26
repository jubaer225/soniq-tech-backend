import "dotenv/config";

const port = Number(process.env.Port)

if (!port) {
  throw new Error("port is not define in .env file");
}

const mongodbUri = process.env.Mongodb_Uri

if (!mongodbUri) {
  throw new Error("mongodbUri is not define in .env file");
}

export const env = {
  port,
  mongodbUri
} as const;