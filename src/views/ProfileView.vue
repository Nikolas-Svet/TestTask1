<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import BaseButton from '@/components/base/BaseButton.vue'
import router from '@/router'
import { ROUTES } from '@/utils/consts.routes.ts'
const auth = useAuthStore()

const goContact = () => {
  router.push(ROUTES.CONTACT)
}

const logout = () => {
  auth.clearUser()
  router.push(ROUTES.HOME)
}
</script>

<template>
  <section class="profile">
    <h2 class="profile__title text text--xl text--font-mont text--700">
      Привет, {{ auth.user?.name ? auth.user?.name : '' }}
    </h2>
    <div class="profile__actions">
      <BaseButton
        @click="logout"
        :radius="5"
        class="text--font-mont text--700 text--m"
        size="lg"
        variant="primary"
        >Выйти из аккаунта</BaseButton
      >
      <BaseButton
        @click="goContact"
        :radius="5"
        class="text--font-mont text--700 text--m"
        size="xl"
        variant="primary-invert"
        >Перейти в контакты</BaseButton
      >
    </div>
  </section>
</template>

<style lang="scss">
.profile {
  &__title {
    margin-top: 140px;
  }
  &__actions {
    margin-top: 35px;
    display: flex;
    gap: 10px;

    button {
      border-width: 2px;
    }
  }
}

@media (width < 1024px) {
  .profile {
    &__title {
      margin-top: 90px;
    }
  }
}
@media (width < 768px) {
  .profile {
    &__title {
      margin-top: 45px;
    }
  }
}

@media (width < 504px) {
  .profile {
    &__actions {
      flex-direction: column;
    }
  }
}
</style>
