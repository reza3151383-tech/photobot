import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const TOKEN = process.env.BOT_TOKEN;
const BASE_URL = `https://api.telegram.org/bot${TOKEN}`;

// تست ساده
app.get("/", (req, res) => {
  res.send("Bot is alive ✅");
});

// هندل پیام‌های تلگرام
app.post(`/bot${TOKEN}`, async (req, res) => {
  console.log("Update:", req.body);
  const chatId = req.body.message.chat.id;
  const text = req.body.message.text;

  if (text === "/start") {
    await sendMessage(chatId, "سلام 👋 خوش اومدی به ربات عکاسی!");
  } else {
    await sendMessage(chatId, `تو نوشتی: ${text}`);
  }

  res.sendStatus(200);
});

// تابع ارسال پیام
async function sendMessage(chatId, text) {
  await fetch(`${BASE_URL}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
}

app.listen(3000, () => console.log("Server started on port 3000"));
