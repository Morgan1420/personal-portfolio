<script setup>
defineProps({ size: { type: [Number, String], default: 13 } })
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <circle cx="9" cy="12" r="6" /><circle cx="15" cy="12" r="6" />
  </svg>
</template>
