<script setup>
import { computed, onUnmounted, ref, watch } from "vue";
import { ArrowUpRight, Box, Boxes, CheckCheck, Cloud, CloudUpload, CodeXml, Container, Database,
  GitBranch, Globe, Monitor, Network, RefreshCw, Server, Workflow } from "@lucide/vue";
import { t } from "@/data/language";
import { useProjectsStore } from "@/stores/projects";

const paths = computed(() => [
  [t("Deployment", "ការដាក់ឱ្យប្រើប្រាស់"), [
    ["Git push", CodeXml, t("I push a change from my local working copy to GitHub.", "ខ្ញុំផ្ញើការផ្លាស់ប្តូរពីកុំព្យូទ័ររបស់ខ្ញុំទៅ GitHub។")],
    ["GitHub", GitBranch, t("The repository tracks the Vue source, Dockerfile, and NGINX configuration.", "ឃ្លាំងកូដផ្ទុកកូដ Vue, Dockerfile និងការកំណត់ NGINX។")],
    ["Actions", Workflow, t("GitHub Actions starts a clean build for the proposed change.", "GitHub Actions ចាប់ផ្តើមបង្កើតកម្មវិធីពីកូដថ្មី។")],
    ["Tests", CheckCheck, t("Automated checks verify the project gallery logic before building the image.", "តេស្តស្វ័យប្រវត្តិផ្ទៀងផ្ទាត់មុខងារបង្ហាញគម្រោងមុនបង្កើត Image។")],
    ["Docker build", Box, t("Node builds the static files. A smaller NGINX image serves them.", "Node បង្កើតឯកសារឋិតិវន្ត ហើយ NGINX បម្រើឯកសារទាំងនោះ។")],
    ["Docker Hub", CloudUpload, t("The registry stores a version of the image for each released commit.", "ឃ្លាំងផ្ទុក Image មួយកំណែសម្រាប់ Commit នីមួយៗដែលបានចេញផ្សាយ។")],
    ["Ubuntu VPS", Server, t("The server pulls the chosen version and runs the portfolio container behind a reverse proxy.", "ម៉ាស៊ីនមេទាញយកកំណែដែលបានជ្រើសរើស និងដំណើរការ Container តាមរយៈ Reverse Proxy។")],
  ]],
  [t("Website request", "សំណើគេហទំព័រ"), [
    ["Browser", Monitor, t("A visitor opens the portfolio over HTTPS.", "អ្នកទស្សនាបើកគេហទំព័រតាម HTTPS។")],
    ["Cloudflare", Cloud, t("Cloudflare resolves the domain and forwards the request to the VPS.", "Cloudflare កំណត់អាសយដ្ឋានដែន ហើយបញ្ជូនសំណើទៅ VPS។")],
    ["NGINX", Network, t("The reverse proxy sends page requests to the portfolio container on the Ubuntu server.", "NGINX បញ្ជូនសំណើគេហទំព័រទៅ Container លើម៉ាស៊ីន Ubuntu។")],
    ["Portfolio", Container, t("The frontend container returns HTML, styles, and JavaScript. Vue handles navigation in the browser.", "Container ផ្ញើ HTML, CSS និង JavaScript។ Vue គ្រប់គ្រងការបើកទំព័រក្នុងកម្មវិធីរុករក។")],
  ]],
  [t("API request", "សំណើ API"), [
    ["Vue", Globe, t("The gallery requests project records when the page opens.", "ទំព័រស្នើសុំទិន្នន័យគម្រោងនៅពេលបើក។")],
    ["Cloudflare", Cloud, t("The edge forwards API requests to the origin over HTTPS.", "Cloudflare បញ្ជូនសំណើ API ទៅម៉ាស៊ីនមេតាម HTTPS។")],
    ["NGINX", Network, t("NGINX routes the API path to a separate backend service.", "NGINX បញ្ជូនសំណើ API ទៅសេវាកម្ម Backend ដាច់ដោយឡែក។")],
    ["Backend", Boxes, t("The backend retrieves the requested data and returns JSON to the browser.", "Backend ទាញយកទិន្នន័យ និងផ្ញើ JSON ទៅកម្មវិធីរុករក។")],
    ["PostgreSQL", Database, t("Only the backend queries the database for projects and their technology tags.", "មានតែ Backend ដែលស្នើសុំទិន្នន័យគម្រោង និងបច្ចេកវិទ្យាពីមូលដ្ឋានទិន្នន័យ។")],
  ]],
]);

const path = ref(0);
const step = ref(0);
const nodes = computed(() => paths.value[path.value][1]);
const current = computed(() => nodes.value[step.value]);
const store = useProjectsStore();
const asset = ref(null);
let controller;

async function checkWebsite() {
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;
  asset.value = null;
  const request = controller;
  const timeout = setTimeout(() => request.abort(), 10000);
  try {
    const response = await fetch("/mark.svg", { cache: "no-store", signal });
    asset.value = response.ok && response.headers.get("content-type")?.includes("image/svg+xml");
  } catch {
    asset.value = false;
  } finally {
    clearTimeout(timeout);
  }
}
checkWebsite();
onUnmounted(() => controller?.abort());

const https = location.protocol === "https:";
const checking = computed(() => asset.value === null || store.loading);
const status = computed(() => [
  [t("Website assets", "ឯកសារគេហទំព័រ"), asset.value],
  [t("Projects API", "API គម្រោង"), store.loading ? null : !store.failed],
  [t("Connection", "ការតភ្ជាប់"), https, https ? "HTTPS" : "HTTP"],
]);
const lastCheck = ref("");
watch(checking, (pending) => {
  if (!pending) lastCheck.value = new Date().toLocaleTimeString();
});
</script>

<template>
  <section id="devops" class="block-section">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="section-tag">{{ t("DevOps · Proposed design", "DevOps · គម្រោងរចនា") }}</span>
        <h2 class="section-title">{{ t("Portfolio architecture", "ស្ថាបត្យកម្មគេហទំព័រ") }}</h2>
        <p>{{ t("Explore the proposed VPS setup. This site currently reads project data from an API hosted on Render.", "ស្វែងយល់ពីគម្រោងរៀបចំ VPS។ បច្ចុប្បន្នគេហទំព័រនេះទាញយកទិន្នន័យគម្រោងពី API នៅលើ Render។") }}</p>
      </div>
      <div class="diagram" v-reveal>
        <div class="paths">
          <button v-for="([title], i) in paths" :key="i" :aria-pressed="path === i" @click="path = i; step = 0">{{ title }}</button>
        </div>
        <div class="nodes">
          <button v-for="([name, icon], i) in nodes" :key="name" :aria-pressed="step === i" @click="step = i">
            <component :is="icon" :size="27" />{{ name }}
          </button>
        </div>
        <div class="description" aria-live="polite">
          <strong>{{ current[0] }}</strong>
          <p>{{ current[2] }}</p>
        </div>
      </div>
      <div class="live" v-reveal>
        <div class="bar">
          <h3>{{ t("Live system status", "ស្ថានភាពប្រព័ន្ធបច្ចុប្បន្ន") }}</h3>
          <button class="refresh" :disabled="checking" @click="checkWebsite(); store.load()">
            <RefreshCw :size="16" /> {{ t("Refresh", "ធ្វើបច្ចុប្បន្នភាព") }}
          </button>
        </div>
        <div class="checks" role="status">
          <div v-for="[label, ok, value] in status" :key="label">
            {{ label }}
            <span :class="{ good: ok, pending: ok === null }">{{ value || (ok === null ? t("Checking…","កំពុងពិនិត្យ…") : ok ? t("Reachable","អាចភ្ជាប់បាន") : t("Unavailable","មិនអាចភ្ជាប់បាន")) }}</span>
          </div>
        </div>
        <div class="bar">
          <p>{{ t("Checked from your browser", "ពិនិត្យពីកម្មវិធីរុករករបស់អ្នក") }} {{ checking ? "…" : lastCheck }}</p>
          <RouterLink to="/Engineering">{{ t("API playground", "សាកល្បង API") }} <ArrowUpRight :size="16" /></RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-head p { margin-top: 18px; }
.diagram, .live { border: 1px solid var(--line); background: var(--surface); border-radius: 17px; overflow: hidden; }
button { background: none; border: 0; color: var(--muted); }
button:hover, button[aria-pressed="true"], a, .description strong { color: var(--blue); }
.paths, .nodes, .bar, .refresh, a, .checks span { display: flex; align-items: center; }
.paths { gap: 24px; padding-inline: 3%; }
.paths button { padding: 18px 0; border-bottom: 2px solid transparent; font-size: .92rem; font-weight: 600; }
.paths [aria-pressed="true"] { border-color: currentColor; }
.nodes { padding: 54px 3%; background: radial-gradient(var(--line) 1px,transparent 1px) center / 17px 17px var(--paper); gap: 3%; justify-content: center; }
.nodes button { flex: 1; max-width: 170px; display: grid; place-items: center; gap: 12px; background: var(--surface); font-size: .84rem; padding: 20px 4px; border-radius: 12px; border: 1px solid var(--line); position: relative; }
.nodes button:is(:hover,[aria-pressed="true"]) { border-color: var(--blue); box-shadow: 0 0 22px #10b98120; }
.nodes button + button::before { content: ""; width: min(2.5vw,35px); height: 2px; position: absolute; right: calc(100% + 1px); background: repeating-linear-gradient(90deg,var(--cyan) 0 5px,transparent 5px 10px); animation: flow 1s linear infinite; }
@keyframes flow { to { background-position-x: 20px; } }
.description, .live { padding: 24px 3%; }
.description p { margin-top: 6px; }
.live { margin-top: 24px; }
.bar, .checks div { justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.bar h3 { font-size: 1.45rem; }
.refresh, a { font-size: .92rem; gap: 7px; padding: 5px 0; }
.bar p { font-size: .86rem; }
.checks { display: grid; grid-template-columns: repeat(3,1fr); gap: 22px; margin: 20px 0; }
.checks div { display: flex; padding: 16px; background: var(--paper); border-radius: 8px; font-size: .9rem; }
.checks span { gap: 7px; color: #ed9562; }
.checks .pending { color: var(--muted); }
.checks .good { color: var(--blue); }
.checks span::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
@media(max-width: 860px) {
  .nodes { flex-direction: column; gap: 22px; padding: 26px 16px; }
  .nodes button { width: 90%; max-width: 340px; display: flex; padding: 12px 22px; }
  .nodes button + button::before { width: 22px; right: calc(50% - 11px); top: -13px; transform: rotate(90deg); }
  .checks { grid-template-columns: 1fr; gap: 10px; }
  .paths { gap: 14px; justify-content: space-evenly; }
  .paths button { font-size: .79rem; }
  .description, .live { padding: 20px; }
}
</style>
