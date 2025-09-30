/*

*/


require("./system/module.js")
const { version } = require("./package.json")

global.owner = ['','6287759808899']
global.versi = "2.5"
global.storename = "Jashub store"
global.namaOwner = "Jashub Store"
global.packname = 'Jashub Store'
global.botname = 'Jashub Store'
global.youtube = '_'
global.botnumber = '6287759808899@s.whatsapp.net' 
//☝🏻 ISI PAKE NO BOT KAMU

//=================================//
//STORE
//👇🏻 ISI INI BUAT FITUR STORE CONTOH NYA DI SINI TINGGAL UBAH UBAH AJA
global.waMe = "_" 
global.linkch = "_" 
global.chtesti = "_" 

global.dana = '081324919799'
global.qrisdana = '_'

global.ovo = '081324919799'
global.qrisovo = '_'

global.gopay = '081324919799'
global.qrisgopay = '_'

global.qrisallpayment = '_'
//===============================//
//DELAY PUSHKONTAK 
global.minDelayPushkontak = 3500;
global.maxDelayPushkontak = 5000;
//===================================//

// SERVER 1
global.domain = 'jashub.web.id';
// ☝🏻ISI DENGAN LINK DOMAIN PANEL KAMU
global.apikey = ''; 
//☝🏻ISI DENGAN PTLA
global.capikey = ''; 
//☝🏻ISI DENGAN PTLC
global.egg = "15"; 
global.nestid = "5"; 
global.loc = "1";
//================================//

//SERVER 2
global.domainv2 = '';
// ☝🏻ini domain panel kamu
global.apikeyv2 = ''; 
//☝🏻isi dengan ptla ini
global.capikeyv2 = ''; 
//☝🏻isi dengan ptlc
global.eggv2 = "15"; 
global.nestidv2 = "5"; 
global.locv2 = "1";

global.systemN = '*sʏsᴛᴇᴍ ɴᴏᴛɪᴄᴇ*'
global.makeMsg = (text) => {
  return {
    text: `${global.systemN}\n${text}`,
    contextInfo: {
        isForwarded: true,
        forwardedNewsletterMessageInfo: {
        newsletterJid: '120363400008288494@newsletter',
        newsletterName: `${global.botname} Jashub`,
        serverMessageId: 100
      },
      externalAdReply: { 
        title: 'jashub',
        body: 'jashub asisten',
        thumbnailUrl: 'https://jashub.web.id/logo.webp',
        mediaType: 1,
        renderLargerThumbnail: false,
        showAdAttribution: false
      }
    }
  }
}



global.mess = {
  wait: '⏳ Tunggu sebentar... sedang diproses.',
  success: '✅ Berhasil!',
  error: 'Ups! Terjadi kesalahan sistem.',
  errorF: 'Fitur ini sedang dalam perbaikan.',
  group: 'Perintah ini hanya dapat digunakan di grup.',
  private: 'Perintah ini hanya dapat digunakan di chat pribadi.',
  admin: 'Perintah ini hanya untuk admin grup.',
  ress: 'Perintah ini khusus untuk premium',
  owner: 'Perintah ini khusus untuk Owner.',
  botAdmin: 'Jadikan bot sebagai admin dulu ya.'
};

let file = require.resolve(__filename) 
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.cyan("File Update => "), chalk.cyan.bgBlue.bold(`${__filename}`))
delete require.cache[file]
require(file)
})