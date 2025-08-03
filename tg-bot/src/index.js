import { Telegraf } from "telegraf";
import "dotenv/config";
import startComand  from "./comands/start.js";
import { session } from 'telegraf';

const index = async () => {
    try{

        if (!process.env.BOT_TOKEN) {
            console.error("BOT_TOKEN не найден в .env") 
            process.exit(1)
        }

        const bot = new Telegraf(process.env.BOT_TOKEN)

        bot.use(session({
            defaultSession: () => ({}) 
        }));

        startComand(bot)

        await bot.launch()
        
    }catch(error){
        console.error("Ошибка при запуске бота:", error.message)
        process.exit(1)
    }

}

index()