import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { buildApp } from './app'
import App from './App.vue'
import ToolsApp from './ToolsApp.vue'
import AboutApp from './AboutApp.vue'
import TopicsApp from './TopicsApp.vue'
import { hub, pages as toolPages } from './data/tools'
import { about, education, pages as aboutPages, socials } from './data/about'
import { PROJECTS_COUNT } from './data/about/facts'
import { projects } from './data/about/projects'
import { topics } from './data/topics'

if (projects.length !== PROJECTS_COUNT) {
  throw new Error(`Проектов в списке ${projects.length}, а в facts.js указано ${PROJECTS_COUNT}`)
}

const renderPage = Root => path => renderToString(buildApp(createSSRApp, Root, { path }))

export const render = () => renderToString(buildApp(createSSRApp, App))

// Разделы сайта: заготовка из vue.config.js, главная страница раздела и все его страницы.
export const sections = [
  { blank: 'tools.html', hub, pages: toolPages, hubType: 'CollectionPage', articles: { datePublished: '2026-12-26' }, render: renderPage(ToolsApp) },
  {
    blank: 'about.html', hub: about, pages: aboutPages, hubType: 'ProfilePage', render: renderPage(AboutApp),
    person: {
      birthDate: '2003-06-21',
      jobTitle: ['Бизнес-трекер', 'Бизнес-консультант'],
      worksFor: { '@type': 'Organization', name: 'Alatau Hub' },
      alumniOf: { '@type': 'EducationalOrganization', name: education[1].title.replace(/\u00a0/g, ' ') },
      sameAs: socials
    }
  },
  // у этих страниц нет общей главной: они лежат сразу под главной сайта
  { blank: 'topics.html', pages: topics, render: renderPage(TopicsApp) }
]
