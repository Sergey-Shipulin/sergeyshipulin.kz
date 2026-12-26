import { nextTick, onMounted } from 'vue'

// При разработке страница рисуется после загрузки скрипта, поэтому переход
// по ссылке вида /#pricing браузер сам не выполнит.
export function useHashScroll() {
  onMounted(async () => {
    const id = window.location.hash.slice(1)
    if (!id) return
    await nextTick()
    document.getElementById(id)?.scrollIntoView()
  })
}
