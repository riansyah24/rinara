import { main } from "./utils/rinara.js"
import { postData } from "./controller/postData.js"
import { getData } from "./controller/getData.js"
import TelegramBot from 'node-telegram-bot-api'
import "dotenv/config"

const token = process.env.TOKEN

const bot = new TelegramBot(token, {polling: true});

let minuteIf = Math.round(Math.random()*9)
let secondsIf = Math.floor(Math.random()*59)
let id = process.env.ID_TELE

console.log(`AI tereksekusi di menit ke ${minuteIf}`)
setInterval(() => {
  let date = new Date()
  let hour = date.getHours()
  let minute = date.getMinutes()
  let day = date.getDay()
  // tidur 
  if(hour == 21 && minute == 52) {
    main("Buatkan sapaan kasual dalam bahasa Indonesia untuk Rian dengan menanyakan aktivitasnya saat ini, seperti 'Rian, lagi ngapain?'")
    .then(res => {
      let cleanedRes = res.replace(/\n/g, "");
      cleanedRes = res.replace(/\s+/g," ").trim()
      bot.sendMessage(id,cleanedRes)
      console.log("AI berhasil tereksekusi")
    })
    minuteIf = 45 + (Math.round(Math.random()*15))
    secondsIf = Math.round(Math.random()*60)
  }
  //malam minggu
  else if(day == 6 && hour == 15 && minute == (20+(Math.round(Math.random()*15)))) {
    main("Model bertanya lagi ngapain ke user ")
    .then(res => {
      let cleanedRes = res.replace(/\n/g, "");
      bot.sendMessage(id,cleanedRes)
      console.log("AI berhasil tereksekusi")
    })
    minuteIf = Math.round(Math.random()*9)
    secondsIf = Math.round(Math.random()*60)
    day = 7
  }
  //selamat pagi 
  else if(hour == 9 && minute == (minuteIf)) {
    main("Model memberikan ucapan selamat pagi ke user dan memberikan semangat kepada user serta bertanya kepada user lagi ngapain")  
    .then(res => {
      let cleanedRes = res.replace(/\n/g, "");
      bot.sendMessage(id,cleanedRes)
      console.log("AI berhasil tereksekusi")
    })
    minuteIf = 15 + (Math.round(Math.random()*9))
    secondsIf = Math.round(Math.random()*60)
  }
  //sholat jumat 
  else if(day == 5 && hour == 12 && minute == 9+minuteIf) {
    main("Model mengingatkan user agar tidak lupa sholat Jumat dan makan siang")  
    .then(res => {
      let cleanedRes = res.replace(/\n/g, "");
      //postData("model", cleanedRes);
      bot.sendMessage(id,cleanedRes)
      console.log("AI berhasil tereksekusi")
    })
    minuteIf = Math.round(Math.random()*9)
    secondsIf = Math.round(Math.random()*60)
  }
  //sholat zuhur
  else if(hour == 12 && minute == minuteIf) {
    main("Model mengingatkan user agar tidak lupa sholat Zuhur dan makan siang")  
    .then(res => {
      let cleanedRes = res.replace(/\n/g, "");
      bot.sendMessage(id,cleanedRes)  
      console.log("AI berhasil tereksekusi")
    })
    minuteIf = Math.round(Math.random()*9)
    secondsIf = Math.round(Math.random()*60)
    }
  //sholat magrib
  else if(hour == 18 && minute == minuteIf ) {
    main("Model mengingatkan user agar tidak lupa sholat magrib dan makan malam")  
    .then(res => {
      let cleanedRes = res.replace(/\n/g, "");
      bot.sendMessage(id,cleanedRes)
      console.log("AI berhasil tereksekusi")
    })
    minuteIf = Math.round(Math.random()*9)
    secondsIf = Math.round(Math.random()*60)
  }
},6000)


bot.on('message', async(msg) => {
  const dataLength = await getData().length
  const chatId = msg.chat.id;
  const botMsg = await main(msg.text)
  bot.sendMessage(chatId, botMsg);
  postData(dataLength+1,"user", msg.text);
  postData(dataLength+2,"model", botMsg);
});
