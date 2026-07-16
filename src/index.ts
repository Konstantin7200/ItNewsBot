import express from "express";
import { TelegramBot } from "node-telegram-bot-api";
import "dotenv/config";
import { articleService } from "./services/articleService";

const app = express();
const port = process.env.PORT || 3000;
const telegramToken = process.env.TELEGRAM_TOKEN;
if (telegramToken === undefined) {
  throw Error("No telegram token provided");
}
const telegramBot = new TelegramBot(telegramToken, { polling: true });

telegramBot.onText(/.*/, (msg) => {
  //msg.from?.id
  console.log(msg.text);
  telegramBot.sendMessage(msg.chat.id, msg.text!);
});

app.use(express.json());

app.listen(port);

export default app;
