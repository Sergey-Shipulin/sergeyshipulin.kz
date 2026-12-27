<script setup>
import { nextTick, ref } from 'vue'
import { about, documentsPage } from '../../data/about'
import { certificates, letters, thanksTall, thanksWide } from '../../data/about/documents'
import { typo } from '../../utils/typography'
import { goal } from '../../utils/goal'
import ToolHero from '../tools/ToolHero.vue'
import ToolSection from '../tools/ToolSection.vue'
import DocCard from './DocCard.vue'

const accent = typo('что говорят те, с кем я работал')
const lead = typo('Рекомендации, сертификаты и благодарственные письма. Нажмите на документ, чтобы открыть его целиком.')
const jumps = [['#letters', 'Рекомендации'], ['#certificates', 'Сертификаты'], ['#thanks', 'Благодарности']]

const dialog = ref(null)
const shown = ref(null)

async function open(doc) {
  shown.value = doc
  goal('document_open', { document: doc.file })
  await nextTick()
  dialog.value.showModal()
}
// клик мимо скана закрывает окно
const onDialogClick = e => { if (e.target === dialog.value) dialog.value.close() }
</script>

<template>
  <ToolHero :crumb="documentsPage.name" :parents="[about]" title="Документы:" :accent="accent" :lead="lead">
    <template #actions>
      <nav class="about-tags" aria-label="Разделы страницы"><a v-for="[href, label] in jumps" :key="href" :href="href">{{ label }}</a></nav>
    </template>
  </ToolHero>

  <ToolSection id="letters" eyebrow="Рекомендации" title="Рекомендательные письма">
    <div class="about-grid two"><DocCard v-for="d in letters" :key="d.file" :doc="d" letter @open="open" /></div>
  </ToolSection>

  <ToolSection id="certificates" eyebrow="Сертификаты" title="Чему учился">
    <div class="about-grid"><DocCard v-for="d in certificates" :key="d.file" :doc="d" @open="open" /></div>
  </ToolSection>

  <ToolSection id="thanks" eyebrow="Благодарности" title="За что благодарили">
    <div class="about-grid"><DocCard v-for="d in thanksTall" :key="d.file" :doc="d" tall @open="open" /></div>
    <div class="about-grid four"><DocCard v-for="d in thanksWide" :key="d.file" :doc="d" @open="open" /></div>
  </ToolSection>

  <dialog ref="dialog" class="scan" :aria-label="shown ? shown.title : 'Документ'" @click="onDialogClick" @close="shown = null">
    <template v-if="shown">
      <div class="scan-head"><p><b>{{ shown.title }}</b> {{ shown.text }}</p><button type="button" class="chat-close" aria-label="Закрыть" @click="dialog.close()">✕</button></div>
      <div class="scan-body"><img :src="shown.full" :alt="`${shown.title}. ${shown.text}`"></div>
    </template>
  </dialog>
</template>
