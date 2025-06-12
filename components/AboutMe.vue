<script setup>
const { t: translate } = useI18n()
const message = [
  {
    title: translate("messages[0]['title']"),
    content: translate("messages[0]['content']"),
  },
  {
    title: translate("messages[1]['title']"),
    content: translate("messages[1]['content']"),
  },
  {
    title: translate("messages[2]['title']"),
    content: translate("messages[2]['content']"),
  },
  {
    title: translate("messages[3]['title']"),
    content: translate("messages[3]['content']"),
  },
  {
    title: translate("messages[4]['title']"),
    content: translate("messages[4]['content']"),
  },
  {
    title: translate("messages[5]['title']"),
    content: translate("messages[5]['content']"),
  },
  {
    title: translate("messages[6]['title']"),
    content: translate("messages[6]['content']"),
  },
  {
    title: translate("messages[7]['title']"),
    content: translate("messages[7]['content']"),
  },
]
</script>

<template>
  <section class="about">
    <div class="about__border">
      <div class="about__message message">
        <h3>{{ message["title"] }}</h3>
        <div
          v-for="(block, index) in message"
          :key="index"
          :class="index % 2 === 0 ? 'message__you' : 'message__me'"
          :style="{ 'animation-delay': `${index * 5 + 2}s` }"
        >
          <h2 class="message__title">{{ block.title }}</h2>
          <p
            v-if="index % 2 === 0"
            ref="content"
            class="message__text animated-content"
          >
            {{ block.content }}
          </p>
          <p v-else class="message__text">{{ block.content }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
<style lang="scss">
@use "@/assets/styles/utils/mixins" as *;
.about {
  margin: 0px 30px 0px 30px;
  padding: 5px;
  background-color: #f3f3f3;
  border: solid 10px rgb(202, 203, 205);
  border-radius: 35px;

  @include small-mobile {
    margin: 0 auto;
  }
  &__border {
    position: relative;
    height: 75vh;
    border-radius: 20px;
    padding: 50px 20px 30px 20px;
    background-color: rgb(202, 203, 205);
    &:before {
      position: absolute;
      top: 18px;
      right: 42%;
      content: "";
      width: 12%;
      height: 15px;
      border-radius: 10px;
      background-color: #afb0b2;
    }
    &:after {
      position: absolute;
      top: 18px;
      right: 37%;
      content: "";
      width: 15px;
      height: 15px;
      border-radius: 50%;
      background-color: #afb0b2;
    }
  }
  &__message {
    padding: 10px 30px;
    height: 100%;
    width: 100%;
    background-color: #c3dbf7;
    border-radius: 10px;
    overflow: auto;
  }
}
.message {
  display: flex;
  flex-direction: column;
  row-gap: 20px;
  font-size: 18px;
  color: rgba(16, 17, 17, 0.815);
  line-height: 20px;

  &__you {
    max-width: 70%;
    display: flex;
    flex-direction: column;
    padding: 5px 10px;
    align-items: flex-start;
    align-self: flex-start;
    border-radius: 10px;
    background-color: #bcbdc1;
    animation: fadeIn 1s ease forwards;
    opacity: 0;
    @include mobile {
      max-width: 85%;
    }
  }
  &__me {
    max-width: 70%;
    display: flex;
    flex-direction: column;
    padding: 5px 10px;
    border-radius: 10px;
    background-color: #728aa4;
    align-items: flex-end;
    align-self: flex-end;
    animation: fadeIn 1s ease forwards;
    opacity: 0;
    @include mobile {
      max-width: 85%;
    }
    & > p {
      text-align: justify;
    }
  }
}

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}
</style>
