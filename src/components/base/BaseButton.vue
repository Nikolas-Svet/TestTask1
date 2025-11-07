<template>
  <button
    :class="[
      `btn--${variant}`,
      `btn--${size}`,
      `btn--r${radius}`,
      { 'btn--block': block, 'is-disabled': disabled },
    ]"
    :disabled="disabled"
    class="btn"
    v-bind="attrs"
  >
    <slot />
  </button>
</template>

<script lang="ts" setup>
import { useAttrs } from 'vue'

type Variant = 'primary' | 'primary-invert'
type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type Radius = 5 | 7

interface Props {
  variant?: Variant
  size?: Size
  radius?: Radius
  block?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  radius: 7,
  block: false,
  disabled: false,
})

const attrs = useAttrs()
</script>

<style lang="scss">
.btn {
  --btn-w: auto;
  --btn-h: 40px;

  --btn-bg: #{$color-primary};
  --btn-fg: #{$color-bg};
  --btn-radius: 7px;
  --btn-br: none;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--btn-w);
  height: var(--btn-h);
  padding: 0 16px;

  border: var(--btn-br);
  border-radius: var(--btn-radius);
  background: var(--btn-bg);
  color: var(--btn-fg);
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  transition:
    transform 0.06s ease,
    opacity 0.2s ease;

  &:active {
    transform: translateY(1px);
  }

  &.is-disabled {
    opacity: 0.6;
    pointer-events: none;
  }

  &--block {
    width: 100%;
  }
}

.btn--primary {
  --btn-bg: #{$color-primary};
  --btn-fg: #{$color-bg};
  --btn-br: none;
}

.btn--primary-invert {
  --btn-bg: #{$color-bg};
  --btn-fg: #{$color-primary};
  --btn-br: 1px solid #{$color-primary};
  transition: all 0.3s ease;

  &:hover {
    background: var(--btn-fg);
    color: var(--btn-bg);
  }
}

.btn--r5 {
  --btn-radius: 5px;
}

.btn--r7 {
  --btn-radius: 7px;
}

.btn--xs {
  --btn-w: 128px;
  --btn-h: 52px;
}

.btn--sm {
  --btn-w: 155px;
  --btn-h: 52px;
}

.btn--md {
  --btn-w: 186px;
  --btn-h: 40px;
}

.btn--lg {
  --btn-w: 228px;
  --btn-h: 52px;
}

.btn--xl {
  --btn-w: 239px;
  --btn-h: 52px;
}

@media (max-width: 768px) {
  .btn--md {
    --btn-w: 106px;
    --btn-h: 36px;
  }
}
</style>
