<script setup>
import { computed, nextTick, ref } from 'vue'
import { about, projectsPage } from '../../data/about'
import { projects, roles } from '../../data/about/projects'
import { typo } from '../../utils/typography'
import { goal } from '../../utils/goal'
import BaseIcon from '../ui/BaseIcon.vue'
import ToolHero from '../tools/ToolHero.vue'

const image = key => require(`../../assets/images/projects/${key}.webp`)
const accent = typo('от магазинов до порталов госсектора')
const lead = typo('В одних писал код, в других руководил командой. У каждого проекта указана моя роль.')

const role = ref('')
const opened = ref(projects[0].key)
const list = computed(() => projects.filter(p => !role.value || p.role === role.value))

function filter(key) {
  role.value = key
  opened.value = ''
}

async function toggle(key) {
  opened.value = opened.value === key ? '' : key
  if (opened.value) goal('project_open', { project: key })
  // раскрытая карточка занимает всю ширину и может уехать из вида
  await nextTick()
  document.getElementById(`project-${key}`).scrollIntoView({ block: 'nearest' })
}
</script>

<template>
  <ToolHero :crumb="projectsPage.name" :parents="[about]" :title="`${projects.length} проекта:`" :accent="accent" :lead="lead">
    <template #actions>
      <a class="btn btn-primary" href="#contact">Обсудить проект <BaseIcon name="arrow" class="arrow" /></a>
    </template>
  </ToolHero>

  <section class="section">
    <div class="wrap">
      <h2 class="visually-hidden">Список проектов</h2>
      <div class="chips project-filter" role="group" aria-label="Моя роль в проекте">
        <button v-for="r in roles" :key="r.key" type="button" class="chip-btn" :class="{ active: r.key === role }" :aria-pressed="r.key === role" @click="filter(r.key)">{{ r.label }} · {{ r.count }}</button>
      </div>
      <div class="projects">
        <article v-for="p in list" :id="`project-${p.key}`" :key="p.key" class="card project" :class="{ open: opened === p.key }">
          <div v-if="p.figure" class="project-figure"><b>{{ p.figure.value }}</b><span>{{ p.figure.text }}</span></div>
          <img v-else :src="image(p.key)" :alt="`Проект ${p.name}`" width="736" height="414" loading="lazy">
          <div class="project-body">
            <p class="label">{{ p.role }}<template v-if="opened === p.key"> · {{ p.company }}</template></p>
            <h3>{{ p.name }}</h3>
            <p v-show="opened !== p.key" class="summary">{{ p.summary }}</p>
            <div v-show="opened === p.key" :id="`details-${p.key}`" class="project-details">
              <dl>
                <dt>Цель</dt><dd>{{ p.goal }}</dd>
                <dt>Что сделали</dt><dd>{{ p.work }}</dd>
                <dt>Результат</dt><dd>{{ p.result }}</dd>
              </dl>
              <ul class="about-tags"><li v-for="s in p.stack" :key="s">{{ s }}</li></ul>
            </div>
            <button type="button" class="more" :aria-expanded="opened === p.key" :aria-controls="`details-${p.key}`" :aria-label="`${opened === p.key ? 'Свернуть' : 'Подробнее'}: ${p.name}`" @click="toggle(p.key)">{{ opened === p.key ? 'Свернуть ↑' : 'Подробнее ↓' }}</button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
