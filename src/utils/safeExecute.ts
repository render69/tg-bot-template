export async function safeExecute<T>(
    fn: () => Promise<T>,
    errorMsg = "Ошибка выполнения"
): Promise<T | null> {
    try {
        return await fn();
    } catch (err) {
        console.error(`${errorMsg}:`, err);
        return null;
    }
}
