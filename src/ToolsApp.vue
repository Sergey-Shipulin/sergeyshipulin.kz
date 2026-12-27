<script setup>
import { findPage, hub } from './data/tools'
import PageShell from './components/PageShell.vue'
import ToolsHub from './components/tools/ToolsHub.vue'
import ToolPage from './components/tools/ToolPage.vue'
import './assets/styles/tools.css'

const props = defineProps({ path: { type: String, required: true } })
const page = findPage(props.path)
</script>

<template>
  <PageShell :section="hub.path">
    <ToolsHub v-if="page === hub" />
    <ToolPage v-else :tool="page" />
  </PageShell>
</template>
