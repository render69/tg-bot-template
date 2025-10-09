import dotenv from "dotenv";
dotenv.config();

const token = process.env.BOT_TOKEN;
if (!token) {
    throw new Error("BOT_TOKEN не найден в .env");
}

export const config = {
    token,
    env: process.env.NODE_ENV ?? "development",
    isDev: (process.env.NODE_ENV ?? "development") !== "production",
    webhookUrl: process.env.WEBHOOK_URL ?? "",
};
