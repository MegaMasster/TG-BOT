const notify = async (ADMIN_ID , userName , bot , ctx) => {

    for(const adminId of ADMIN_ID){

        try{
            await bot.telegram.sendMessage(adminId ,  `Зарегистрирован новый пользователь с именем: ${userName}`)
            ctx.reply("Данные успешно отправлены!")
        }catch(error){
            console.log("Ошибка отправки данных: " , error)
            ctx.reply("Ошибка при отправке данных, попробуйте позже.")
        }

    }

}
export default notify