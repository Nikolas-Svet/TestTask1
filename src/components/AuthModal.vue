<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { authLogin } from '@/api/mockAuth'
import BaseButton from '@/components/base/BaseButton.vue'
import router from '@/router'
import { ROUTES } from '@/utils/consts.routes.ts'

const auth = useAuthStore()

const login = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref<string | null>(null)

const valid = computed(() => login.value.trim().length > 0 && password.value.length >= 8)

async function submit() {
  if (!valid.value) return
  error.value = null
  try {
    const raw = await authLogin(login.value.trim(), password.value)
    auth.setUser({
      id: raw.id,
      login: raw.login,
      name: raw.name,
      email: raw.email,
      role: raw.role,
    })
    auth.closeLogin()
    router.push(ROUTES.PROFILE)
  } catch {
    error.value = 'Ошибка авторизации'
  }
}

function close() {
  auth.closeLogin()
}
</script>

<template>
  <div class="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
    <div class="auth-modal__overlay" @click="close" />
    <div class="auth-modal__dialog">
      <h2 id="auth-title" class="auth-modal__title text text--700 text--lg">Вход</h2>

      <form class="auth-modal__form" @submit.prevent="submit" novalidate>
        <label class="auth-modal__field">
          <span class="auth-modal__label text text--600 text--sm">Логин</span>
          <input
            v-model="login"
            class="auth-modal__input"
            type="text"
            name="login"
            autocomplete="username"
            placeholder="Введите логин"
            required
          />
        </label>

        <label class="auth-modal__field">
          <span class="auth-modal__label text text--600 text--sm">Пароль</span>
          <div class="auth-modal__password">
            <input
              v-model="password"
              class="auth-modal__input"
              :type="showPassword ? 'text' : 'password'"
              name="password"
              autocomplete="current-password"
              placeholder="Минимум 8 символов"
              minlength="8"
              required
            />
            <button
              type="button"
              class="auth-modal__toggle text text--sm"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? 'Скрыть' : 'Показать' }}
            </button>
          </div>
          <p v-if="password && password.length < 8" class="auth-modal__error text text--sm">
            Пароль должен быть не короче 8 символов
          </p>
        </label>

        <p v-if="error" class="auth-modal__error text text--sm">{{ error }}</p>

        <div class="auth-modal__actions">
          <BaseButton :disabled="!valid" :radius="7" size="md" variant="primary">
            Войти
          </BaseButton>
          <BaseButton :radius="7" size="md" variant="primary-invert" type="button" @click="close">
            Отмена
          </BaseButton>
        </div>
      </form>
    </div>
  </div>
</template>

<style lang="scss">
.auth-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;

  &__overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(2px);
  }

  &__dialog {
    position: relative;
    z-index: 1;
    width: min(480px, 92vw);
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    padding: 24px 24px 20px;
    border-radius: 12px;
    background: $color-bg;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.18);
  }

  &__title {
    margin: 0 0 16px;
    color: $color-text;
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  &__field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__label {
    color: $color-text;
  }

  &__password {
    position: relative;
  }

  &__toggle {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    border: none;
    background: transparent;
    cursor: pointer;
    color: $color-primary;
  }

  &__input {
    width: 100%;
    height: 44px;
    padding: 0 12px;
    border-radius: 8px;
    border: 1px solid $color-border;
    background: $color-bg;
    color: $color-text;
    outline: none;

    &:focus {
      border-color: $color-primary;
      box-shadow: 0 0 0 3px rgba(255, 104, 91, 0.15);
    }
  }

  &__error {
    margin: 4px 0 0;
    color: $color-primary-600;
  }

  &__actions {
    margin-top: 6px;
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }
}
</style>
