import { Telegraf, Context } from "telegraf";

export function registerHelpCommand(bot: Telegraf<Context>) {
    bot.command("help", async (ctx) => {
        await ctx.reply("📖 Доступные команды:\n/start — приветствие\n/help — помощь");
    });
}
