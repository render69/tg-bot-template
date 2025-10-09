import { Context, MiddlewareFn } from "telegraf";

export const logger: MiddlewareFn<Context> = async (ctx, next) => {
    const user = ctx.from?.username || ctx.from?.first_name || "unknown";
    console.log(`[${new Date().toLocaleTimeString()}] ${user}: ${ctx.updateType}`);
    await next();
};
