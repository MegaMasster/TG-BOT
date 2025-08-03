import notify from "../utils/notify.js"

const startComand = (bot) => {

    const ADMIN_ID = process.env.ADMIN_ID ? process.env.ADMIN_ID.split(',').map(Number) : []

    bot.command("start" , (ctx) =>{
        ctx.session.waitingFor = "userName" // сделали флаг
        ctx.reply("Введите ваше ФИО: " , {
            reply_markup:{
                force_reply: true, 
                selective: true
            }
        })
    })

    bot.on("message" , async (ctx) => {
        if(ctx.session.waitingFor == "userName"){ // пока флаг не сброшен
            const userName = ctx.message.text
            ctx.reply("Ваши данные отправлены, ожидайте ответа!")

            notify(ADMIN_ID , userName , bot , ctx)

            delete ctx.session.waitingFor // сбросили флаг
            return;
        }


        if (ctx.message.text.startsWith('/') || ctx.message.text !== '/start') {
            ctx.reply("Извините, я не знаю такой команды.\nПопробуйте  /start")
            return;
        }
    })

}
export default startComand