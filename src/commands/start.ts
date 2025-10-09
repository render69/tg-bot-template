import { Telegraf, Context } from "telegraf";
import { mainMenu } from "../keyboards/mainMenu";

export function registerStartCommand(bot: Telegraf<Context>) {
    bot.start(async (ctx) => {
        await ctx.reply("👋 Привет! Я универсальный бот-шаблон на TypeScript!", mainMenu);
    });
}
