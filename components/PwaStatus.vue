<!-- components/PwaToast.vue -->
<script setup>
import { ref, onMounted } from "vue"
const showReload = ref(false)
const showOfflineReady = ref(false)
const { $pwa } = useNuxtApp()

onMounted(() => {
  if (!$pwa) return

  // Коли доступна нова версія
  if ($pwa.needRefresh?.value) showReload.value = true

  // Коли всі файли закешовані
  if ($pwa.offlineReady?.value) showOfflineReady.value = true
})

const reload = () => {
  $pwa?.updateServiceWorker()
}
</script>

<template>
  <ClientOnly>
    <div class="pwa-status">
      <transition name="fade">
        <div v-if="showOfflineReady" class="toast success">
          📦 Програма готова до роботи офлайн
          <button @click="showOfflineReady = false">✖</button>
        </div>
      </transition>

      <transition name="fade">
        <div v-if="showReload" class="toast update">
          🔄 Доступна нова версія
          <button @click="reload">Оновити</button>
          <button @click="showReload = false">✖</button>
        </div>
      </transition>
    </div>
  </ClientOnly>
</template>

<style scoped>
.pwa-status {
  position: fixed;
  bottom: 20px;
  left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 9999;
}

.toast {
  background: #fff;
  padding: 1em 1.5em;
  border-radius: 10px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 250px;
}

.toast.success {
  border-left: 5px solid #4caf50;
}
.toast.update {
  border-left: 5px solid #2196f3;
}

button {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
