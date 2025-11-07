<script lang="ts" setup>
import BaseButton from '@/components/base/BaseButton.vue'
import router from '@/router'
import { ROUTES } from '@/utils/consts.routes.ts'

import { useAuthStore } from '@/stores/auth'
import { computed } from 'vue'
const auth = useAuthStore()

const is_auth = computed(() => {
  return auth.isAuthenticated
})

const toggleLoginPopup = () => {
  auth.openLogin()
}

const routeToContact = () => {
  router.push(ROUTES.CONTACT)
}
</script>

<template>
  <section class="home-view__main">
    <h1 class="home-view__title text text--font-mont text--700 text--xl">
      Место для получения медицинской помощи
    </h1>
    <div class="home-view__actions">
      <BaseButton
        v-if="!is_auth"
        :radius="5"
        class="text--font-mont text--700 text--s"
        size="xs"
        variant="primary"
        @click="toggleLoginPopup"
      >
        Войти
      </BaseButton>
      <BaseButton
        :radius="5"
        class="text--font-mont text--700 text--s"
        size="sm"
        variant="primary-invert"
        @click="routeToContact"
      >
        Контакты
      </BaseButton>
    </div>
  </section>
</template>

<style lang="scss">
.home-view {
  &__main {
    margin-top: 96px;
  }

  &__title {
    line-height: 1.38;
    max-width: 727px;
  }

  &__actions {
    margin-top: 35px;
    display: flex;
    gap: 10px;
  }
}

@media (width < 1024px) {
  .home-view {
    &__main {
      margin-top: 76px;
    }
  }
}

@media (width < 768px) {
  .home-view {
    &__main {
      margin-top: 56px;
    }

    &__title {
      max-width: 400px;
    }
  }
}
</style>
