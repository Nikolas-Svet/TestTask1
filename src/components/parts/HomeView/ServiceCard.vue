<script lang="ts" setup>
import type { Component } from 'vue'

const props = defineProps<{
  title: string
  desc: string
  icon: Component
}>()
</script>

<template>
  <div class="service-card__icon">
    <component :is="props.icon" />
  </div>

  <h3 class="service-card__title text text--700 text--base">{{ props.title }}</h3>

  <div aria-hidden="true" class="service-card__divider"></div>

  <p class="service-card__desc text text--muted text--s">
    {{ props.desc }}
  </p>
</template>

<style lang="scss">
.service-card {
  &__icon {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: $color-primary-600;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
  }

  &__title {
    margin-bottom: 20px;
    line-height: 1.5;
  }

  &__divider {
    width: 50px;
    height: 2px;
    margin-bottom: 20px;
    background: $color-primary-600;
  }

  &__desc {
    margin: 0;
    color: $color-text-muted;
  }
}
</style>
