<script setup>
import { ref } from 'vue'
const isTelegramApp = ref(false)

onMounted(() => {
	if (
		window.Telegram.WebApp.initDataUnsafe &&
		window.Telegram.WebApp.initDataUnsafe.user
	) {
		// Це Telegram Web App
		isTelegramApp.value = true

		// Отримати дані користувача безпосередньо

		// Telegram повідомляє, що сайт готовий
		window.Telegram.WebApp.ready()
	}
})

const activeComponent = ref('Головна')
const changeComponent = component => {
	activeComponent.value = component
}
const { t: translate } = useI18n()
const statusSend = {
	ok: translate('contacts.ok'),
	error: translate('contacts.error'),
	field: translate('contacts.field'),
}

const isClickedPolicy = ref(false)
const addClassPolicy = () => {
	isClickedPolicy.value = true
}
const removeClassPolicy = () => {
	isClickedPolicy.value = false
}
const closeModTel = () => {
	isTelegramApp.value = false
}
</script>

<template>
	<NuxtPwaManifest />

	<div class="wrapper">
		<Transition name="modal">
			<TelegramMod v-if="isTelegramApp" @click="closeModTel" />
		</Transition>

		<Header @changeComponent="changeComponent" :statusSend="statusSend" />
		<main class="main">
			<Transition name="anime" mode="out-in">
				<div class="main__container" :key="activeComponent">
					<Home
						v-if="['Головна', 'Home', 'Główna'].includes(activeComponent)"
					/>
					<Portfolio
						v-if="
							['Проекти', 'Portfolio', 'Projekty'].includes(activeComponent)
						"
					/>
					<AboutMe
						v-if="['Про Мене', 'About Me', 'O mnie'].includes(activeComponent)"
					/>
				</div>
			</Transition>
		</main>
		<Policy
			:class="{ open: isClickedPolicy }"
			@closePolicyClick="removeClassPolicy"
		/>
		<Footer @openPolicyClick="addClassPolicy" />
	</div>
</template>
<style>
.anime-enter-active,
.anime-leave-active {
	transition: opacity 2s ease;
}

.anime-enter-from,
.anime-leave-to {
	opacity: 0;
}
.modal-enter-active,
.modal-leave-active {
	transition: opacity 2s ease, transform 2s ease;
}

.modal-enter-from {
	opacity: 0;
	transform: translateY(-20px);
}

.modal-leave-to {
	opacity: 0;
	transform: translateY(-20px);
}
</style>
