<script setup>
import { about, documentsPage, education, gear, jobs, personal, projectsPage, skills, socials, steps, values, events, media } from '../../data/about'
import { useTaplink } from '../../utils/taplink'
import { facts } from '../../data/about/facts'
import BaseIcon from '../ui/BaseIcon.vue'
import PageCrumbs from '../PageCrumbs.vue'
import ToolSection from '../tools/ToolSection.vue'
import LinkList from './LinkList.vue'
import portrait from '../../assets/images/sergey-portrait.webp'

const taplink = useTaplink()
const numbers = [
  [facts.experience, 'в\u00a0IT'],
  [facts.projects, 'проекта для бизнеса и\u00a0госсектора'],
  [facts.students, 'человек обучил ИИ и предприни\u00admательству'],
  [facts.leads, 'заявок за\u00a0день у\u00a0клиента без бюджета на\u00a0рекламу']
]
</script>

<template>
  <section class="hero tool-hero">
    <div class="wrap">
      <PageCrumbs :current="about.name" />
      <div v-spot class="tool-hero-card about-hero spot">
        <div class="about-intro">
          <div>
            <h1>Сергей Шипулин: <span class="accent-word">от&nbsp;кода до&nbsp;роста бизнеса</span></h1>
            <p class="tool-lead">Бизнес-трекер: помогаю предпринимателям расти. Прошёл путь от&nbsp;backend-разработчика до&nbsp;технического директора и&nbsp;основателя агентства. Отдельно работаю в&nbsp;Astana Hub и&nbsp;развиваю стартапы Алматинской области.</p>
            <div class="hero-cta">
              <a class="btn btn-primary" href="#contact">Пройти диагностику <BaseIcon name="arrow" class="arrow" /></a>
              <a class="btn btn-ghost" :href="projectsPage.path">Смотреть проекты</a>
            </div>
          </div>
          <img :src="portrait" alt="Сергей Шипулин, бизнес-трекер" width="900" height="884" fetchpriority="high">
        </div>
        <div class="about-numbers">
          <div v-for="[value, text] in numbers" :key="text"><b>{{ value }}</b><span>{{ text }}</span></div>
        </div>
      </div>
    </div>
  </section>

  <ToolSection eyebrow="Путь" title="От разработчика до трекера">
    <div class="about-steps">
      <div v-for="s in steps" :key="s.title" v-reveal v-spot class="card spot" :class="{ hot: s.hot }">
        <p class="label">{{ s.years }}</p><h3>{{ s.title }}</h3><p>{{ s.text }}</p>
      </div>
    </div>
  </ToolSection>

  <ToolSection eyebrow="Опыт" title="Где я работал">
    <ul v-reveal class="about-jobs">
      <li v-for="j in jobs" :key="j.company">
        <p class="dates" :class="{ now: j.now }">{{ j.dates }}</p>
        <div><h3>{{ j.role }}</h3><p class="company-name">{{ j.company }}</p></div>
        <p>{{ j.text }}</p>
      </li>
    </ul>
  </ToolSection>

  <ToolSection eyebrow="Навыки" title="Чем я полезен">
    <div class="about-grid">
      <div v-for="s in skills" :key="s.title" v-reveal v-spot class="card spot"><h3>{{ s.title }}</h3><p>{{ s.text }}</p></div>
    </div>
  </ToolSection>

  <ToolSection eyebrow="Образование" title="Учёба и языки">
    <div class="about-grid">
      <div v-for="e in education" :key="e.title" v-reveal v-spot class="card spot">
        <p class="label">{{ e.label }}</p><h3>{{ e.title }}</h3><p v-if="e.text">{{ e.text }}</p>
      </div>
    </div>
  </ToolSection>

  <ToolSection eyebrow="Публичность" title="Мероприятия и СМИ">
    <div class="about-grid two">
      <LinkList title="Мероприятия" :items="events" :more="`Все ${events.length} мероприятий`" />
      <LinkList title="СМИ обо мне" :items="media" :more="`Все ${media.length} публикаций`" />
    </div>
  </ToolSection>

  <ToolSection eyebrow="Личное" title="Немного о себе">
    <div class="about-grid two">
      <div v-reveal class="card">
        <h3>Факты</h3>
        <dl class="about-facts"><div v-for="[k, v] in personal" :key="k"><dt>{{ k }}</dt><dd>{{ v }}</dd></div></dl>
      </div>
      <div class="about-stack">
        <div v-reveal class="card">
          <h3>Рабочая техника</h3>
          <dl class="about-facts"><div v-for="g in gear" :key="g.kind"><dt>{{ g.kind }}</dt><dd>{{ g.model }}<small>{{ g.specs }}</small></dd></div></dl>
        </div>
        <div v-reveal class="card">
          <h3>Ценности</h3>
          <ul class="about-tags"><li v-for="v in values" :key="v">{{ v }}</li></ul>
        </div>
      </div>
    </div>
  </ToolSection>

  <ToolSection eyebrow="Дальше" title="Проекты и подтверждения">
    <div class="about-grid two">
      <a v-reveal v-spot class="card spot about-next hot" :href="projectsPage.path">
        <h3>{{ projectsPage.name }}</h3><p>{{ facts.projects }} проекта: порталы, LMS, финтех, ERP и&nbsp;аналитика</p><span class="more">Смотреть проекты →</span>
      </a>
      <a v-reveal v-spot class="card spot about-next" :href="documentsPage.path">
        <h3>{{ documentsPage.name }}</h3><p>Рекомендации, сертификаты и&nbsp;благодарственные письма</p><span class="more">Смотреть документы →</span>
      </a>
    </div>
    <nav class="about-tags" aria-label="Социальные сети">
      <a v-for="s in socials" :key="s.key" :href="taplink(s.key, 'about_links')" target="_blank" rel="noopener">{{ s.name }}</a>
    </nav>
  </ToolSection>
</template>
