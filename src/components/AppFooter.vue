<script setup>
import { documents, sectionLinks } from '../data/navigation'
import { useBlogLinks, useTaplink } from '../utils/taplink'

const props = defineProps({ home: Boolean })
const links = useBlogLinks()(sectionLinks(props.home), 'footer')
const taplink = useTaplink()
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div>© Сергей Шипулин</div>
      <nav aria-label="Нижняя навигация">
        <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
        <a :href="taplink('footer')" target="_blank" rel="noopener">Все соцсети на Taplink</a>
      </nav>
      <nav aria-label="Документы">
        <a v-for="doc in documents" :key="doc.href" :href="doc.href" target="_blank" rel="noopener">{{ doc.label }}</a>
      </nav>
    </div>
  </footer>
</template>
