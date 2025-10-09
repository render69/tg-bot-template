import { Telegraf, Context } from "telegraf";

export function registerMenuHandlers(bot: Telegraf<Context>) {
    bot.hears("🧾 Помощь", async (ctx) => {
        await ctx.reply("📖 Доступные команды:\n/start — приветствие\n/help — помощь");
    });

    bot.hears("ℹ️ О боте", async (ctx) => {
        await ctx.reply("Это универсальный шаблон Telegram-бота на TypeScript + Telegraf.");
    });

    bot.hears("🎲 Случайное число", async (ctx) => {
        const num = Math.floor(Math.random() * 100) + 1;
        await ctx.reply(`🎲 Ваше число: ${num}`);
    });
}


