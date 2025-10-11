// /server/plugins/telegramBot.server.ts
import TelegramBot from 'node-telegram-bot-api'

export default defineNitroPlugin(() => {
  const config = useRuntimeConfig()
  const token = config.telegramBotToken

  if (!token) {
    console.warn('❌ Telegram Bot Token not provided!')
    return
  }

  const bot = new TelegramBot(token, { polling: true })

  // Обробник команди /start
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id
    const userName = msg.from.first_name || 'користувач'

    console.log(`Команда /start отримана від користувача: ${msg.chat.username || msg.chat.id}`)

    const options = {
      reply_markup: {
        inline_keyboard: [
          [
            { text: 'Запустити TMA', web_app: { url: 'https://resume-cv.pp.ua' } },
            { text: 'Відкрити вебсайт', url: 'https://resume-cv.pp.ua' },
          ],
          [
            { text: 'Написати мені', url: 'https://t.me/tehnarter' },
            { text: 'Закрити бота', callback_data: 'close_bot' },
          ],
        ],
      },
    }

    bot.sendMessage(chatId, `Привіт, ${userName}! Оберіть одну з опцій нижче:`, options)
  })

  // Обробка callback data для кнопок
  bot.on('callback_query', (query) => {
    const chatId = query.message.chat.id

    if (query.data === 'close_bot') {
      bot.editMessageText("Бот завершив роботу. Натисніть 'Старт', щоб знову почати.", {
        chat_id: chatId,
        message_id: query.message.message_id,
        reply_markup: {
          inline_keyboard: [[{ text: 'Start', callback_data: 'start_bot' }]],
        },
      })
    } else if (query.data === 'start_bot') {
      bot.sendMessage(chatId, 'Бот знову активний! Оберіть опцію нижче:', {
        reply_markup: {
          inline_keyboard: [
            [
              { text: 'Запустити TMA', web_app: { url: 'https://resume-cv.pp.ua' } },
              { text: 'Відкрити вебсайт', url: 'https://resume-cv.pp.ua' },
            ],
            [
              { text: 'Написати мені', url: 'https://t.me/tehnarter' },
              { text: 'Закрити бота', callback_data: 'close_bot' },
            ],
          ],
        },
      })
    }
  })

  console.log('✅ Telegram бот запущено через Nitro plugin')
})
