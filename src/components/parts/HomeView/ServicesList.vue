<script lang="ts" setup>
import IconHeart from '@/assets/icons/heart.svg'
import IconPhonend from '@/assets/icons/phonendoscope.svg'
import IconDocument from '@/assets/icons/document.svg'
import type { Component } from 'vue'
import ServiceCard from '@/components/parts/HomeView/ServiceCard.vue'

interface IServicesItem {
  icon: Component
  title: string
  description: string
}

const items: IServicesItem[] = [
  {
    icon: IconHeart,
    title: 'Онлайн-прием',
    description: 'Рыба текст',
  },
  {
    icon: IconPhonend,
    title: 'Экстренный Случай',
    description: 'Рыба текст',
  },
  {
    icon: IconDocument,
    title: 'Лечение рака',
    description: 'Рыба текст',
  },
]
</script>

<template>
  <section class="services">
    <ul class="services__list">
      <li v-for="(i, index) in items" :key="index" class="services__item">
        <ServiceCard :desc="i.description" :icon="i.icon" :title="i.title" />
      </li>
    </ul>
  </section>
</template>

<style lang="scss" scoped>
.services {
  width: 100%;
  margin-top: 96px;

  &__list {
    display: flex;
    gap: 30px;
    flex-wrap: wrap;
    list-style-type: none;
    justify-content: center;
  }

  &__item {
    background-color: $color-bg;
    box-shadow: 0 13px 19px 0 #00000012;
    width: calc(33.3% - 20px);
    padding: 35px 40px;
  }
}

@media (width < 1024px) {
  .services {
    margin-top: 66px;

    &__item {
      width: calc(50% - 15px);
    }
  }
}

@media (width < 768px) {
  .services {
    margin-top: 30px;

    &__item {
      width: 100%;

      &:last-child {
        order: -1;
      }
    }
  }
}
</style>
