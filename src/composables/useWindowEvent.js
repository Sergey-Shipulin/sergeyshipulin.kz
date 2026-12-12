import { onBeforeUnmount, onMounted } from 'vue'

// Слушатель на window, который сам снимается вместе с компонентом.
export function useWindowEvent(event, handler, options) {
  onMounted(() => window.addEventListener(event, handler, options))
  onBeforeUnmount(() => window.removeEventListener(event, handler, options))
}
