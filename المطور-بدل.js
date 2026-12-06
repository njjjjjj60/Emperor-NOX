import fs from 'fs';
import path from 'path';

// قائمة الأرقام المسموح لها بالتنفيذ
const allowedNumbers = [
  '249994523196@s.whatsapp.net',
'201149396122@s.whatsapp.net',
];

const handler = async (m, { conn, text }) => {
  const emoji = '🩸';
  const signature = '𝑮𝑬𝑶 𝑩𝑶𝑻 🩸';

  if (!allowedNumbers.includes(m.sender)) {
    await conn.sendMessage(m.chat, { text: `${emoji} ❌ غير مسموح لك باستخدام هذا الأمر.\n\n${signature}` }, { quoted: m });
    return;
  }

  if (!text || !text.includes('|')) {
    await conn.sendMessage(m.chat, {
      text: `${emoji} ⚠️ يرجى كتابة الأمر بالشكل التالي:\n\n*.بدل الكلمة_القديمة|الكلمة_الجديدة*\n\n${signature}`
    }, { quoted: m });
    return;
  }

  const [oldWord, newWord] = text.split('|').map(s => s.trim());

  if (!oldWord || !newWord) {
    await conn.sendMessage(m.chat, {
      text: `${emoji} ⚠️ تأكد من أنك أدخلت الكلمتين بشكل صحيح (قديم|جديد).\n\n${signature}`
    }, { quoted: m });
    return;
  }

  if (oldWord.length < 2) {
    await conn.sendMessage(m.chat, {
      text: `${emoji} ⚠️ الكلمة القديمة قصيرة جدًا (أقل من حرفين)، هذا قد يكسر ملفات كثيرة بالخطأ. اختر كلمة أدق.\n\n${signature}`
    }, { quoted: m });
    return;
  }

  const basePath = 'plugins';
  const backupDir = path.join(basePath, '.بدل_backup_' + Date.now());
  const currentFile = path.basename(new URL(import.meta.url).pathname);
  const files = fs.readdirSync(basePath).filter(file => file.endsWith('.js') && file !== currentFile);
  let changedFiles = 0;
  let errors = [];

  fs.mkdirSync(backupDir, { recursive: true });

  for (let file of files) {
    const filePath = path.join(basePath, file);
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      if (content.includes(oldWord)) {
        fs.writeFileSync(path.join(backupDir, file), content, 'utf-8');
        const newContent = content.split(oldWord).join(newWord);
        fs.writeFileSync(filePath, newContent, 'utf-8');
        changedFiles++;
      }
    } catch (err) {
      errors.push({ file, error: err.message });
    }
  }

  let message = `${emoji} ✅ تم استبدال "${oldWord}" بـ "${newWord}" في ${changedFiles} ملف/ملفات.\n🗂️ نسخة احتياطية من الملفات المعدَّلة محفوظة في: ${backupDir}\n`;
  if (errors.length > 0) {
    message += `\n${emoji} ⚠️ حدثت أخطاء في بعض الملفات:\n`;
    errors.forEach(({ file, error }) => {
      message += `- الملف: ${file}\n  الخطأ: ${error}\n`;
    });
  }
  message += `\n${signature}`;

  await conn.sendMessage(m.chat, { text: message }, { quoted: m });
};

handler.help = ['بدل *<قديم>|<جديد>*'];
handler.tags = ['owner'];
handler.command = /^بدل$/i;
handler.owner = true;

export default handler;