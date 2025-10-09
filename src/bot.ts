import { Telegraf, Context } from "telegraf";
import { config } from "./config";
import { logger } from "./middlewares/logger";
import { registerStartCommand } from "./commands/start";
import { registerHelpCommand } from "./commands/help";
import { registerMenuHandlers } from "./commands/menu";

export function buildBot(): Telegraf<Context> {
    const bot = new Telegraf<Context>(config.token);

    bot.use(logger);

    registerStartCommand(bot);
    registerHelpCommand(bot);
    registerMenuHandlers(bot);

    bot.catch((err, ctx) => {
        console.error(`Ошибка в обработке ${ctx.updateType}:`, err);
    });

    return bot;
}