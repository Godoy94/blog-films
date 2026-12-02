<script setup lang="ts">
withDefaults(defineProps<{
  message: string
  kind?: 'warning' | 'danger'
}>(), {
  kind: 'warning',
})

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <div
    class="alert alert-dismissible"
    :class="kind === 'danger' ? 'alert-danger' : 'alert-warning'"
    role="alert"
  >
    <strong>{{ kind === 'danger' ? 'Erro' : 'Atenção' }}:</strong> {{ message }}
    <button type="button" class="btn-close" aria-label="Fechar aviso" @click="emit('close')"></button>
  </div>
</template>
