import dotenv from "dotenv"
import path from "path"

const envFile = process.env.NODE_ENV === "development" ? ".env.development" : ".env.production";

dotenv.config({
    path: path.resolve(process.cwd(), envFile)
})

interface AppConfig {
  mongoUri: string,
  nodeEnv: string,
  port: string,
  jwtSecret: string,
}

export const dotEnvConfig:AppConfig = {
    mongoUri: process.env.MONGO_URI!,
    nodeEnv: process.env.NODE_ENV!,
    port: process.env.PORT!,
    jwtSecret: process.env.JWT_SECRET!
}
