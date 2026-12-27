<script setup>
import { catalog } from '../../data/tools/catalog'
import { TOOLS_PATH } from '../../data/navigation'
import { typo } from '../../utils/typography'
import BaseIcon from '../ui/BaseIcon.vue'

const tools = typo(Object.values(catalog))
</script>

<template>
  <section id="tools" class="section tools-home">
    <div class="wrap">
      <div v-reveal class="section-head">
        <div>
          <div class="eyebrow">Инструменты</div>
          <h2 class="section-title">Чем снимаем ограничение</h2>
          <p class="section-lead">Пять инструментов трекинга. К&nbsp;каждому есть статья, презентация, шаблон и&nbsp;чек-лист.</p>
        </div>
        <a class="btn btn-ghost" :href="TOOLS_PATH">Все инструменты <BaseIcon name="arrow" class="arrow" /></a>
      </div>
      <div class="grid-3">
        <a v-for="t in tools" :key="t.key" v-reveal v-spot class="card spot home-tool" :href="t.path">
          <p class="situation">{{ t.situation }}</p>
          <h3>{{ t.name }}</h3>
          <p>{{ t.summary }}</p>
          <span class="more">Открыть →</span>
        </a>
        <div v-reveal v-spot class="card spot home-tool hot">
          <h3>Не знаете, с&nbsp;чего начать?</h3>
          <p>На&nbsp;диагностике найдём ограничение и&nbsp;подберём первый инструмент.</p>
          <a class="btn btn-primary" href="#contact">Записаться <BaseIcon name="arrow" class="arrow" /></a>
        </div>
      </div>
    </div>
  </section>
</template>
