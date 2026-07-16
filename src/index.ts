import express from "express";
import { Bot, Context } from "node-telegram-bot-api/node";
import { run } from "node-telegram-bot-api/node";
import "dotenv/config";
import { userRepository } from "./repositories/userRepository";

const app = express();
const port = process.env.PORT || 3000;
const telegramToken = process.env.TELEGRAM_TOKEN;
if (telegramToken === undefined) {
  throw Error("No telegram token provided");
}
const bot = new Bot(telegramToken);

bot.command("start",(ctx)=>{
  userRepository.addUser({telegramId:ctx.chatId!});
})
bot.hears(/.*/, (ctx) => {
  console.log(ctx.message?.text);
  ctx.reply(ctx.message?.text ?? "");
});

app.use(express.json());
app.listen(port);

run(bot);

export default app;
