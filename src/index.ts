import express, { Request, Response } from "express";
import { XMLParser } from "fast-xml-parser";
import { TelegramBot} from "node-telegram-bot-api";
const loadInitialData=async ()=>{
  const response=await fetch("https://www.freecodecamp.org/news/sitemap-posts.xml");
  const data=await response.text()
  const parser = new XMLParser();
let jObj = parser.parse(data);
console.log(jObj.urlset.url)
}
require('dotenv').config()
const app = express();
const port = process.env.PORT || 3000;
const telegramToken=process.env.TELEGRAM_TOKEN;
if(telegramToken===undefined)
{
  throw Error("No telegram token provided");
}
const telegramBot=new TelegramBot(telegramToken,{polling:true})



telegramBot.onText(/.*/,(msg)=>{
  //msg.from?.id
  console.log(msg.text)
  telegramBot.sendMessage(msg.chat.id,msg.text!)
})



app.use(express.json());

app.listen(port);

export default app;
