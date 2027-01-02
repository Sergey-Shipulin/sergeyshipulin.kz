<script setup>
import { findPage } from './data/topics'
import { providePage } from './utils/taplink'
import PageShell from './components/PageShell.vue'
import TopicPage from './components/topics/TopicPage.vue'
import './assets/styles/tools.css'

const props = defineProps({ path: { type: String, required: true } })
const page = findPage(props.path)
providePage(page.path)
</script>

<template>
  <PageShell :section="page.path">
    <TopicPage :topic="page" />
  </PageShell>
</template>
