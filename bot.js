
const TelegramBot=require('node-telegram-bot-api')
const botToken='8907587982:AAFgG0obh13GQ5ps6jFXGW24YBy8yepi1uY'
const bot = new TelegramBot(botToken, { polling: true });

const getBot=()=>{
    bot.on('message', async (msg) => {
    if (msg.text === '/start') {
        try {
            if(msg.chat.id===7533562447){
                await bot.sendMessage(
                msg.chat.id,
                "Admin panelga xush kelibsiz!!",
                {
                    reply_markup: {
                        keyboard: [
                            ["🧑‍💼 Bo'sh ish orinlari qo'shish"],
                            ["💻 Bo'sh ish o'rinlari"]
                        ],
                        resize_keyboard: true
                    }
                }
            );
            }
            else{
                 await bot.sendMessage(
                msg.chat.id,
                "Botimizga xush kelibsiz!!",
                {
                    reply_markup: {
                        keyboard: [
                            ["🧑‍💼 Biz haqimizda"],
                            ["💻 Bo'sh ish o'rinlari"]
                        ],
                        resize_keyboard: true
                    }
                }
            );
            }
              console.log(msg.chat.id);
              
            await User.create({
                id: msg.chat.id,
                firstname: msg.chat.first_name,
                username: msg.chat.username
            });

        } catch (error) {
            console.log(error);
        }
    }


    if (msg.text === '/about') {
        bot.sendMessage(
            msg.chat.id,
            "Botimizda har kuni qiziqarli testlar ishlanadi"
        );
    }


    if (msg.text === '/photo') {
        bot.sendPhoto(msg.chat.id, './rasm.jpg');
    }


    if (msg.text === '/salom') {
        bot.sendMessage(
            msg.chat.id,
            "Salom, sizga qanday yordam bera olaman?"
        );
    }
    if (msg.text === "👤 Profil") {
    bot.sendMessage(msg.chat.id, "Sizning profilingizga xush kelibsiz");
        }

        if (msg.text === "⚙️ Sozlamalar") {
            bot.sendMessage(msg.chat.id, "Sozlamalar");
        }

        if (msg.text === "📞 Kontakt") {
            bot.sendMessage(msg.chat.id, "Kontakt yuboring");
            
        }

});
console.log('bot ishladi');
}

module.exports=getBot