import { watchFile, unwatchFile } from "fs"
import chalk from "chalk"
import { fileURLToPath } from "url"
import fs from "fs"

// رقم البوت المربوط (+249 12 928 2918) بدون + أو مسافات للربط المباشر بكود الاقتران
global.botNumber = "249129282918"

// الصلاحية المطلقة للمطور الأعلى (بدون أي قيود أو شروط في كل الأوامر والمجموعات)
global.superDev = [
  ["201149396122", "❄✪✦الإمبراطور✦✪❄", true]
]

// المالك الأساسي أولاً يليه المطور مباشرة (يدعم الرقم و LID)
global.owner = [
  ["249994523196", "مالك البوت", true],
  ["201149396122", "❄✪✦الإمبراطور✦✪❄", true]
]

global.mods = ["249994523196", "201149396122"]
global.suittag = ["249994523196", "201149396122"]
global.prems = ["249994523196", "201149396122"]

global.libreria = "Baileys Multi Device"
global.vs = "2.0.0-Emperor"
global.nameqr = "𝑸𝑹"
global.sessions = "Sessions/Principal"
global.jadi = "Sessions/SubBot"
global.MichiJadibts = true

global.botname = "◜Ｎｏｘ┊👑┊Ｂｏｔ◞"
global.textbot = "Ｎｏｘ Ｂｏｔ — ❄✪✦الإمبراطور✦✪❄"
global.dev = "❄✪✦الإمبراطور✦✪❄ | +201149396122"
global.author = "❄✪✦الإمبراطور✦✪❄"
global.etiqueta = "❄✪✦الإمبراطور✦✪❄"
global.currency = "عمله"
global.michipg = "https://files.catbox.moe/xm4gan.jpg"
global.icono = "https://files.catbox.moe/bocvdr.jpg"

// إصلاح آمن لمنع Exit code 1 عند عدم وجود catalogo.jpg
global.catalogo = fs.existsSync('./lib/catalogo.jpg')
  ? fs.readFileSync('./lib/catalogo.jpg')
  : Buffer.alloc(0)

global.group = ""
global.community = ""
global.channel = ""
global.github = ""
global.gmail = ""
global.ch = {}

global.APIs = {
  vreden: { url: "https://api.vreden.web.id", key: null },
  delirius: { url: "https://api.delirius.store", key: null },
  zenzxz: { url: "https://api.zenzxz.my.id", key: null },
  siputzx: { url: "https://api.siputzx.my.id", key: null },
  adonix: { url: "https://api-adonix.ultraplus.click", key: null }
}

let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
  unwatchFile(file)
  console.log(chalk.cyanBright("♻️ تم تحديث settings.js تلقائياً بدون إيقاف البوت"))
  import(`${file}?update=${Date.now()}`).catch(console.error)
})
