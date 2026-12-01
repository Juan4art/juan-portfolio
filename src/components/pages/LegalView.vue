<template>
  <div class="min-h-screen bg-[#050505]">
    <LegalColophon :standalone="true" />
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import LegalColophon from '../LegalColophon.vue'

onMounted(() => {
  window.dispatchEvent(new Event('modal-open'))
})

onBeforeUnmount(() => {
  window.dispatchEvent(new Event('modal-close'))
})
</script>
