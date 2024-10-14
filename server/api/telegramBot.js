// server/bots/telegramBot.js
import TelegramBot from 'node-telegram-bot-api'

// Токен твого бота
const token = process.env.TELEGRAM_BOT_TOKEN
const bot = new TelegramBot(token, { polling: true })

// Обробник команди /start
bot.onText(/\/start/, msg => {
	const chatId = msg.chat.id
	const userName = msg.from.first_name // Отримуємо ім'я користувача
	console.log(
		`Команда /start отримана від користувача: ${
			msg.chat.username || msg.chat.id
		}`
	)

	// Налаштування інлайн-кнопок
	const options = {
		reply_markup: {
			inline_keyboard: [
				[
					{
						text: 'Запустити TMA',
						web_app: { url: 'https://ab5d-46-173-163-214.ngrok-free.app/' }, // Вказуємо URL вашого TMA
					},
					{
						text: 'Відкрити вебсайт',
						url: 'https://ab5d-46-173-163-214.ngrok-free.app/',
					},
				],
				[
					{ text: 'Написати мені', url: 'https://t.me/tehnarter' },
					{ text: 'Закрити бота', callback_data: 'close_bot' }, // Четверта кнопка
				],
			],
		},
	}

	// Відправка повідомлення з інлайн-кнопками
	bot.sendMessage(
		chatId,
		`Привіт, ${userName}! Оберіть одну з опцій нижче:`,
		options
	)
})

// Обробка callback data для кнопок
bot.on('callback_query', query => {
	const chatId = query.message.chat.id

	if (query.data === 'close_bot') {
		// Оновлюємо повідомлення, щоб видалити поточні кнопки і додати кнопку "Старт"
		bot.editMessageText(
			"Бот завершив роботу. Натисніть 'Старт', щоб знову почати.",
			{
				chat_id: chatId,
				message_id: query.message.message_id,
				reply_markup: {
					inline_keyboard: [
						[{ text: 'Start', callback_data: 'start_bot' }], // Кнопка для перезапуску бота
					],
				},
			}
		)
	} else if (query.data === 'start_bot') {
		// Якщо натиснуто кнопку "Старт", запускаємо бота знову
		bot.sendMessage(chatId, 'Бот знову активний! Оберіть опцію нижче:', {
			reply_markup: {
				inline_keyboard: [
					[
						{
							text: 'Запустити TMA',
							web_app: { url: 'https://ab5d-46-173-163-214.ngrok-free.app/' }, // URL вашого TMA
						},
						{
							text: 'Відкрити вебсайт',
							url: 'https://ab5d-46-173-163-214.ngrok-free.app/',
						},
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

// Виводимо лог, щоб підтвердити, що бот запущено
console.log('Бот запущено')
