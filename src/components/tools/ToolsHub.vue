<script setup>
import { hub, tools } from '../../data/tools'
import { typo } from '../../utils/typography'
import BaseIcon from '../ui/BaseIcon.vue'
import ToolHero from './ToolHero.vue'
import ToolSection from './ToolSection.vue'

const accent = typo('от цели до недели')
const lead = typo('Пять инструментов, с которыми мы находим ограничение и проверяем гипотезы. К каждому есть статья, презентация, шаблон и чек-лист.')
</script>

<template>
  <ToolHero :crumb="hub.name" title="Инструменты трекинга:" :accent="accent" :lead="lead">
    <template #actions>
      <a class="btn btn-primary" href="#contact">Пройти диагностическую сессию <BaseIcon name="arrow" class="arrow" /></a>
    </template>
    <div class="visual">
      <div class="v-chain">
        <a v-for="t in tools" :key="t.key" class="v-cell" :href="t.path"><small>{{ t.name }}</small><h2>{{ t.example.title }}</h2><p>{{ t.example.text }}</p></a>
      </div>
      <p class="tool-note">Один условный сервис проходит через все пять инструментов. Цифры придуманы для иллюстрации.</p>
    </div>
  </ToolHero>

  <ToolSection eyebrow="Каталог" title="Выберите по своей ситуации">
    <a v-for="t in tools" :key="t.key" v-reveal v-spot class="card spot tool-catalog" :href="t.path">
      <p class="situation">{{ t.situation }}</p>
      <div>
        <h3>{{ t.name }}</h3>
        <p>{{ t.summary }}</p>
        <small>Статья · Презентация · Шаблон · Чек-лист</small>
      </div>
      <span class="btn btn-ghost">Открыть <BaseIcon name="arrow" class="arrow" /></span>
    </a>
  </ToolSection>
</template>
