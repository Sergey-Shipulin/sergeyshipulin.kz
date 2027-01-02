<script setup>
import { topics } from '../../data/topics'
import ToolBlock from '../tools/ToolBlock.vue'
import ToolHero from '../tools/ToolHero.vue'
import ToolSection from '../tools/ToolSection.vue'

const props = defineProps({ topic: { type: Object, required: true } })
const others = topics.filter(t => t !== props.topic)
</script>

<template>
  <ToolHero :crumb="topic.name" :title="topic.title" :accent="topic.accent" :lead="topic.lead">
    <template #actions>
      <a class="btn btn-primary" href="#contact">Разобрать мой бизнес бесплатно</a>
      <a class="btn btn-ghost" href="#week">План на неделю</a>
    </template>
    <div class="topic-signs">
      <h2>Вам сюда, если</h2>
      <ul class="checklist"><li v-for="sign in topic.signs" :key="sign">{{ sign }}</li></ul>
    </div>
  </ToolHero>

  <ToolSection v-for="s in topic.sections" :id="s.id" :key="s.title" :eyebrow="s.eyebrow" :title="s.title" :lead="s.lead">
    <ToolBlock v-for="(b, i) in s.blocks" :key="i" :block="b" />
  </ToolSection>

  <ToolSection id="faq" eyebrow="Вопросы и ответы" title="Частые вопросы">
    <div class="faq">
      <article v-for="[q, a] in topic.faq" :key="q" v-reveal class="card"><h3>{{ q }}</h3><p>{{ a }}</p></article>
    </div>
  </ToolSection>

  <ToolSection eyebrow="Дальше" title="Что ещё посмотреть">
    <div class="tool-grid tool-links" style="--cols: 3">
      <a v-reveal v-spot class="card spot hot" :href="topic.tool.path">
        <h3>{{ topic.tool.name }}</h3><p>{{ topic.tool.text }}</p><span class="more"><span>Открыть инструмент</span> →</span>
      </a>
      <a v-for="t in others" :key="t.path" v-reveal v-spot class="card spot" :href="t.path">
        <h3>{{ t.name }}</h3><p>{{ t.teaser }}</p><span class="more"><span>Читать</span> →</span>
      </a>
    </div>
  </ToolSection>
</template>
