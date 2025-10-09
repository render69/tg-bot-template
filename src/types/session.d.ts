import "telegraf";

declare module "telegraf" {
    interface SessionData {
        lastCommand?: string;
        lastInteractionAt?: number;
    }
}


