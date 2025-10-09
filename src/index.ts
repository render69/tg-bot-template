import { buildBot } from "./bot";

const bot = buildBot();

async function launchWithRetry() {
    const retryDelayMs = 5000;
    while (true) {
        try {
            await bot.launch();
            console.log("🚀 Бот запущен");
            break;
        } catch (err: any) {
            const isConflict = Boolean(err?.description?.includes("409"));
            const isTimeout = err?.code === "ETIMEDOUT";
            if (isConflict || isTimeout) {
                console.warn(
                    `⚠️ Ошибка запуска (${isConflict ? "409" : "timeout"}). Повтор через ${retryDelayMs / 1000}s...`
                );
                await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
                continue;
            }
            console.error("❌ Критическая ошибка при запуске:", err);
            process.exitCode = 1;
            return;
        }
    }
}

function setupGracefulShutdown() {
    const stop = async (signal: string) => {
        try {
            console.log(`\n⏹️  Получен сигнал ${signal}. Останавливаем бота...`);
            await bot.stop("graceful-stop");
            console.log("✅ Бот остановлен корректно");
            process.exit(0);
        } catch (e) {
            console.error("⚠️ Ошибка при остановке бота:", e);
            process.exit(1);
        }
    };
    process.once("SIGINT", () => stop("SIGINT"));
    process.once("SIGTERM", () => stop("SIGTERM"));
}

setupGracefulShutdown();
launchWithRetry();
