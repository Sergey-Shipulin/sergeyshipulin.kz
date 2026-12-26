<script setup>
defineProps({ status: { type: String, required: true } })
</script>

<template>
  <span class="tool-status" :class="status"><slot /></span>
</template>
