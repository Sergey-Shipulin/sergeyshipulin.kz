<script setup>
import { hub, tools } from '../../data/tools'
import { goal } from '../../utils/goal'
import BaseIcon from '../ui/BaseIcon.vue'
import ToolBlock from './ToolBlock.vue'
import ToolGroups from './ToolGroups.vue'
import ToolHero from './ToolHero.vue'
import ToolSection from './ToolSection.vue'
import ToolVisual from './ToolVisual.vue'

const props = defineProps({ tool: { type: Object, required: true } })

const materials = [
  { kind: 'template', title: 'Шаблон', text: 'Google\u00a0Таблица, которую можно заполнить под свой бизнес', action: 'Скопировать шаблон' },
  { kind: 'article', title: 'Статья', text: 'Подробный разбор на\u00a0одном примере', action: 'Читать статью' },
  { kind: 'slides', title: 'Презентация', text: 'Главное на\u00a0слайдах, чтобы показать команде', action: 'Смотреть слайды' },
  { kind: 'checklist', title: 'Чек-лист', text: `${props.tool.checklistSize} пунктов для самопроверки`, action: 'Открыть PDF' }
]
const jumps = [['#materials', 'Материалы'], ['#example', 'Пример'], ['#checklist', 'Чек-лист'], ['#contact', 'Заявка']]
const others = tools.filter(t => t.key !== props.tool.key)

const track = kind => goal('tool_material', { tool: props.tool.key, kind })
</script>

<template>
  <ToolHero :crumb="tool.name" :parents="[hub]" :title="tool.title" :accent="tool.accent" :lead="tool.lead">
    <template #actions>
      <a class="btn btn-primary" :href="tool.links.template" target="_blank" rel="noopener" @click="track('template')">Скопировать шаблон</a>
      <a class="btn btn-ghost" :href="tool.links.article" target="_blank" rel="noopener" @click="track('article')">Читать статью</a>
    </template>
    <ToolVisual :name="tool.key" />
  </ToolHero>

  <nav class="wrap tool-jumps" aria-label="Разделы страницы">
    <a v-for="[href, label] in jumps" :key="href" :href="href">{{ label }}</a>
  </nav>

  <ToolSection id="materials" eyebrow="Материалы" title="Разберитесь и примените">
    <div class="tool-grid tool-links" style="--cols: 4">
      <a v-for="(m, i) in materials" :key="m.kind" v-reveal v-spot class="card spot" :class="{ hot: i === 0 }" :href="tool.links[m.kind]" target="_blank" rel="noopener" @click="track(m.kind)">
        <h3>{{ m.title }}</h3><p>{{ m.text }}</p><span class="more"><span>{{ m.action }}</span> →</span>
      </a>
    </div>
  </ToolSection>

  <ToolSection v-for="s in tool.sections" :id="s.id" :key="s.title" :eyebrow="s.eyebrow" :title="s.title" :lead="s.lead">
    <ToolBlock v-for="(b, i) in s.blocks" :key="i" :block="b" />
  </ToolSection>

  <ToolSection id="checklist" eyebrow="Чек-лист" title="Проверьте себя" :lead="tool.checklist.lead">
    <ToolGroups id="check" :groups="tool.checklist.groups" />
    <div><a class="btn btn-ghost tool-pdf" :href="tool.links.checklist" target="_blank" rel="noopener" @click="track('checklist')">Скачать чек-лист в PDF <BaseIcon name="arrow" class="arrow" /></a></div>
  </ToolSection>

  <ToolSection eyebrow="Дальше" title="Другие инструменты">
    <div class="tool-grid tool-links" style="--cols: 4">
      <a v-for="t in others" :key="t.key" v-reveal v-spot class="card spot" :href="t.path">
        <h3>{{ t.name }}</h3><p>{{ t.summary }}</p><span class="more"><span>Открыть</span> →</span>
      </a>
    </div>
  </ToolSection>
</template>
