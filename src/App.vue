<script lang="ts" setup>
import { RouterView } from 'vue-router'
import BaseHeader from '@/components/base/BaseHeader.vue'
import AuthModal from '@/components/AuthModal.vue'
import { useAuthStore } from '@/stores/auth'
import { computed, onBeforeMount } from 'vue'
const auth = useAuthStore()
const loginModalOpen = computed(() => {
  return auth.loginModalOpen
})

onBeforeMount(() => {
  auth.hydrate()
})
</script>

<template>
  <BaseHeader />
  <AuthModal v-if="loginModalOpen" />
  <main class="container-main">
    <RouterView />
  </main>
</template>

<style scoped></style>
