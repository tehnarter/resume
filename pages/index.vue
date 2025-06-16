<script setup>
import { ref } from "vue"
const isTelegramApp = ref(false)
const { locale } = useI18n()
const lang = locale.value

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

const activeComponent = ref("Головна")
const changeComponent = (component) => {
  activeComponent.value = component
}
const { t: translate } = useI18n()
const statusSend = {
  ok: translate("contacts.ok"),
  error: translate("contacts.error"),
  field: translate("contacts.field"),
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
const route = useRoute()
const config = useRuntimeConfig()
const ogUrl = `${config.public.siteUrl}${route.fullPath}`
useHead({
  link: [{ rel: "canonical", href: ogUrl }],
  htmlAttrs: {
    lang,
  },
})
</script>

<template>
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
<style lang="scss">
@use "@/assets/styles/utils/mixins" as *;
@use "@/assets/styles/utils/functions" as *;

.main {
  align-items: center;
}
.main__container {
  height: 100%;
}
.home {
  display: flex;
  flex-direction: column;
  column-gap: 50px;
  row-gap: 20px;
  opacity: 0;
  transition: opacity 1s ease-in-out;

  margin-top: adap(10, 10, 200);

  @media (min-width: 768px) {
    flex-direction: row;
  }
  @media (min-width: 480px) {
    row-gap: 50px;
  }
}
.home.loaded {
  opacity: 1;
}
.home__name {
  padding: 0px 10px 0px 10px;
  display: flex;
  flex-direction: column;
  row-gap: 20px;
  flex: 0 1 50%;
  align-items: center;
  justify-content: center;
}
.home__title {
  font-family: BlackOpsOne;
  font-size: 45px;
  color: rgba(164, 167, 165, 0.856);
  // @include adaptiveValue("font-size", 45, 25);
}
.home__text {
  padding: 0px 10px 0px 10px;
  font-size: 20px;
  font-family: Shantell;
  line-height: 25px;
  text-align: start;
  // @include adaptiveMax(xxs) {
  //   text-align: justify;
  // }
}
.home__steak {
  display: flex;
  flex-wrap: wrap;
  flex: 0 1 50%;
  gap: 50px;
  font-size: 20px;
  align-content: center;
  justify-content: center;
}
.home__steak img {
  align-self: center;
  width: 40px;
}
.long__item {
  display: none;
}
.column {
  position: absolute;
  display: block;
}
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
  transition:
    opacity 2s ease,
    transform 2s ease;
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
