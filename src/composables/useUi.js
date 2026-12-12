import { reactive, watch } from 'vue'
import { isBrowser } from '../utils/env'

// Общее состояние интерфейса: меню, чат, всплывающее сообщение.
export const ui = reactive({
  menuOpen: false,
  chatOpen: false,
  chatSeen: false,
  toastText: '',
  toastVisible: false
})

// Стили завязаны на классы body, поэтому держим их в соответствии с состоянием.
if (isBrowser) watch(
  () => [ui.menuOpen, ui.chatOpen, ui.chatSeen],
  ([menu, chat, seen]) => {
    document.body.classList.toggle('menu-open', menu)
    document.body.classList.toggle('chat-open', chat)
    document.body.classList.toggle('chat-seen', seen)
  },
  { immediate: true, flush: 'sync' }
)

let toastTimer
export function toast(text, ms = 3200) {
  ui.toastText = text
  ui.toastVisible = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { ui.toastVisible = false }, ms)
}
