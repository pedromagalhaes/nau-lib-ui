<script setup lang="ts">
import { ref } from 'vue'
import { useScrollReveal } from '@pedromagalhaes/nau-lib-core'

const el = ref<HTMLElement | null>(null)
const { visible } = useScrollReveal(el)
</script>

<template>
  <div ref="el" class="reveal" :class="{ 'is-visible': visible }">
    <slot />
  </div>
</template>
