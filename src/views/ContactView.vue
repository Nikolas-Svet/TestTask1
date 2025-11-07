<script setup lang="ts"></script>

<template>
  <section class="contact">
    <h2 class="contact__title text text--xl text--font-mont text--700">Контакты</h2>
  </section>
</template>

<style lang="scss">
.contact {
  &__title {
    margin-top: 140px;
  }
}

@media (width < 1024px) {
  .contact {
    &__title {
      margin-top: 90px;
    }
  }
}
@media (width < 768px) {
  .contact {
    &__title {
      margin-top: 45px;
    }
  }
}
</style>
