<script setup>
import { about, findPage, projectsPage } from './data/about'
import { providePage } from './utils/taplink'
import PageShell from './components/PageShell.vue'
import AboutPage from './components/about/AboutPage.vue'
import ProjectsPage from './components/about/ProjectsPage.vue'
import DocumentsPage from './components/about/DocumentsPage.vue'
import './assets/styles/tools.css'
import './assets/styles/about.css'

const props = defineProps({ path: { type: String, required: true } })
const page = findPage(props.path)
providePage(page.path)
</script>

<template>
  <PageShell :section="about.path">
    <AboutPage v-if="page === about" />
    <ProjectsPage v-else-if="page === projectsPage" />
    <DocumentsPage v-else />
  </PageShell>
</template>
