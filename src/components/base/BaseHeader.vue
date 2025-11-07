<script lang="ts" setup>
import IconLogo from '@/assets/icons/logo.svg'
import BaseButton from '@/components/base/BaseButton.vue'
import { ROUTES } from '@/utils/consts.routes.ts'
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

const is_auth = computed(() => {
  return auth.isAuthenticated
})

const auth = useAuthStore()

const toggleLoginPopup = () => {
  auth.openLogin()
}

const logout = () => {
  auth.clearUser()
}
</script>

<template>
  <header class="header">
    <RouterLink :to="ROUTES.HOME" aria-label="На главную" class="header__brand">
      <IconLogo class="header__logo" />
    </RouterLink>

    <div class="header__inner">
      <RouterLink
        :to="ROUTES.CONTACT"
        class="header__link text text--font-opensans text--600 text--m"
      >
        Контакты
      </RouterLink>

      <BaseButton
        v-if="!is_auth"
        :radius="7"
        class="text--font-mont text--500 text--md"
        size="md"
        variant="primary-invert"
        @click="toggleLoginPopup"
      >
        Войти
      </BaseButton>
      <BaseButton
        v-else
        :radius="7"
        class="text--font-mont text--500 text--md"
        size="md"
        variant="primary-invert"
        @click="logout"
      >
        Выйти
      </BaseButton>
    </div>
  </header>
</template>

<style lang="scss">
.header {
  padding: 20px 70px;
  border-bottom: 1px solid $color-border;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &__brand {
    display: flex;
    align-items: center;
    text-decoration: none;
  }

  &__logo {
    path: $color-text;
  }

  &__inner {
    max-width: 319px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;

    button {
      border-width: 2px;
    }
  }

  &__link {
    color: $color-text-muted;
    text-decoration: none;
  }
}

@media (width < 768px) {
  .header {
    padding: 20px 10px;

    &__inner {
      max-width: 190px;
    }
  }
}
</style>
