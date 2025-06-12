<script setup>
import { ref } from "vue"

const user = ref(null)

// Отримати дані користувача безпосередньо
const userData = window.Telegram.WebApp.initDataUnsafe.user
user.value = {
  first_name: userData.first_name,
  id: userData.id,
}
</script>

<template>
  <section class="telmod">
    <div class="telmod__text">
      <p>{{ $t("modal-title") }}, {{ user?.first_name }}!</p>
      <p>
        {{ $t("modal-text-1") }} <br />
        {{ $t("modal-text-2") }}
      </p>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.telmod {
  display: block;
  position: fixed;
  z-index: 100;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-color: rgba(56, 62, 88, 0.92);
  &__text {
    margin: 70px auto;
    padding: 10px;
    width: 80%;

    display: flex;
    flex-direction: column;
    align-items: center;
    row-gap: 10px;
    border-radius: 10px;

    background: linear-gradient(
      to right,
      rgba(109, 125, 149, 1) 0%,
      rgba(55, 60, 80, 0.75) 100%
    );
  }
}
</style>
