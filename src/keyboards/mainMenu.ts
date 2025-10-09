import { Markup } from "telegraf";

export const mainMenu = Markup.keyboard([
    ["🧾 Помощь", "ℹ️ О боте"],
    ["🎲 Случайное число"]
]).resize();
