<script setup>
import { computed, onUnmounted, ref, shallowRef, watch } from "vue";
import { t, khmer } from "@/data/language";
import Footer from "@/components/layouts/footer.vue";
import AppSelect from "@/components/layouts/AppSelect.vue";
import { PROJECTS_PATH, CATEGORIES_PATH, fetchCollection } from "@/data/portfolioApi";

const endpoints = [PROJECTS_PATH, CATEGORIES_PATH];
const endpoint = ref(PROJECTS_PATH);
const name = computed(() => endpoint.value.split("/").pop());
const result = shallowRef(null);
const pending = ref(false);
const unavailable = ref(false);
const projectId = ref("");
const projects = computed(() => endpoint.value === PROJECTS_PATH ? result.value?.payload.data ?? [] : []);
const projectOptions = computed(() => [
  { value: "", label: t("Full response", "ទិន្នន័យទាំងអស់") },
  ...projects.value.map(item => ({ value: item.id, label: item.title })),
]);
const project = computed(() => projects.value.find(item => item.id === projectId.value));
const response = computed(() => project.value ?? result.value?.payload);
let request;

async function load() {
  request?.abort();
  request = new AbortController();
  const { signal } = request;
  pending.value = true;
  unavailable.value = false;
  result.value = null;
  try {
    const next = await fetchCollection(endpoint.value, signal);
    if (signal.aborted) return;
    result.value = next;
    if (!project.value) projectId.value = "";
  } catch {
    if (!signal.aborted) unavailable.value = true;
  } finally {
    if (!signal.aborted) pending.value = false;
  }
}

watch(endpoint, () => {
  projectId.value = "";
  load();
}, { immediate: true });
onUnmounted(() => request?.abort());

const json = computed(() => JSON.stringify(response.value, null, 2) ?? "");
const bytes = computed(() => new TextEncoder().encode(json.value).length);
// Tokenize JSON strings as units so quotes inside project descriptions are safe.
const lines = computed(() => json.value.split("\n").map(line =>
  line.split(/("(?:\\.|[^"\\])*":?|true|false|\d+)/g).map((text, index) => ({
    text,
    type: index % 2 === 0 ? "" : text.endsWith(":") ? "key" : text.startsWith('"') ? "string" : "literal",
  }))
));

const wrapLines = ref(window.matchMedia("(max-width: 800px)").matches);
const itemCount = computed(() => {
  const count = project.value ? 1 : result.value?.payload.data.length ?? 0;
  if (khmer.value) return count + (endpoint.value === PROJECTS_PATH ? " គម្រោង" : " ប្រភេទ");
  if (count !== 1) return count + " " + name.value;
  return endpoint.value === PROJECTS_PATH ? "1 project" : "1 category";
});
const copyLabel = ref(t("Copy JSON", "ចម្លង JSON"));
let resetTimer;
watch([json, khmer], () => { copyLabel.value = t("Copy JSON", "ចម្លង JSON"); });
onUnmounted(() => clearTimeout(resetTimer));

async function copyResponse() {
  clearTimeout(resetTimer);
  try {
    await navigator.clipboard.writeText(json.value);
    copyLabel.value = t("Copied", "បានចម្លង");
  } catch {
    copyLabel.value = t("Select and copy manually", "ជ្រើស និងចម្លងដោយដៃ");
  }
  resetTimer = setTimeout(() => { copyLabel.value = t("Copy JSON", "ចម្លង JSON"); }, 2000);
}
</script>

<template>
  <div>
    <section class="playground">
      <div class="container">
        <div class="heading">
          <span class="section-tag">{{ t("Engineering","វិស្វកម្ម") }}</span>
          <h1 class="section-title">{{ t("API playground","សាកល្បង API") }}</h1>
          <p>{{ t("Choose an endpoint to fetch live projects or technology categories from my portfolio API.", "ជ្រើសរើស Endpoint ដើម្បីទាញយកគម្រោង ឬប្រភេទបច្ចេកវិទ្យាពី API របស់ខ្ញុំ។") }}</p>
        </div>
        <div class="workspace">
          <div class="requests">
            <h2><i class="bi bi-terminal"></i> Endpoints</h2>
            <div class="endpoints">
              <button v-for="path in endpoints" :key="path" class="request"
                :aria-pressed="path === endpoint" aria-controls="response" @click="endpoint = path">
                <span>GET</span> {{ path }}
                <i class="bi bi-chevron-right"></i>
              </button>
            </div>
            <div v-if="projects.length" class="project-picker">
              {{ t("Project","គម្រោង") }}
              <AppSelect v-model="projectId" aria-label="Project" :options="projectOptions" />
            </div>
            <button class="reload" :disabled="pending" @click="load">
              <i class="bi bi-arrow-repeat"></i> {{ pending ? t("Fetching…","កំពុងទាញយក…") : t("Fetch again","ទាញយកឡើងវិញ") }}
            </button>
            <RouterLink class="more" :to="project ? '/detail/' + project.id : '/Home#projects'">
              {{ project ? t("Open project","បើកគម្រោង") : t("View projects","មើលគម្រោង") }} <i class="bi bi-arrow-up-right"></i>
            </RouterLink>
          </div>
          <div class="console" id="response">
            <div class="toolbar">
              <span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="filename"><i class="bi bi-braces"></i> {{ project ? "project" : name }}.json</span>
              <div v-if="result" class="output-tools">
                <button title="Wrap lines" aria-label="Wrap lines" :aria-pressed="wrapLines" @click="wrapLines = !wrapLines">
                  <i class="bi bi-text-wrap"></i><span>{{ t("Wrap lines","ចុះបន្ទាត់") }}</span>
                </button>
                <button @click="copyResponse" aria-live="polite">
                  <i class="bi" :class="copyLabel === t('Copied','បានចម្លង') ? 'bi-check-lg' : 'bi-copy'"></i>
                  {{ copyLabel }}
                </button>
              </div>
            </div>
            <div v-if="pending" class="output" role="status">{{ t("Loading","កំពុងផ្ទុក") }} {{ name }}…</div>
            <div v-else-if="unavailable" class="output" role="alert">
              {{ t("Couldn’t load", "មិនអាចផ្ទុក") }} {{ name }}. <button class="retry" @click="load">{{ t("Try again","ព្យាយាមម្តងទៀត") }}</button>
            </div>
            <div v-else class="output" :class="{ wrap: wrapLines }" tabindex="0" role="region" :aria-label="endpoint + ' JSON response'" :key="endpoint + projectId">
              <code v-for="(tokens, number) in lines" :key="number" :data-line="number + 1"><span
                v-for="(token, index) in tokens" :key="index" :class="token.type">{{ token.text }}</span></code>
            </div>
            <div v-if="result" class="status-line">
              <span class="ok"><i class="bi bi-check-circle-fill"></i> {{ result.status }} {{ result.statusText || (result.status === 200 ? "OK" : "") }}</span>
              <span role="status">{{ itemCount }} · {{ bytes.toLocaleString() }} bytes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <Footer />
  </div>
</template>

<style scoped>
.playground {
  position: relative;
  isolation: isolate;
  min-height: calc(100svh - var(--header));
  padding: clamp(36px, 4vw, 72px) 0 clamp(64px, 7vw, 100px);
}
.playground::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 0 0 auto;
  height: 100%;
  background: radial-gradient(circle, var(--blue) 1px, transparent 1.3px) center / 18px 18px;
  opacity: .22;
  mask-image: radial-gradient(ellipse at 85% 25%, black, transparent 58%);
}
.heading p { margin-top: 16px; font-size: clamp(1rem, 1.25vw, 1.12rem); text-wrap: pretty; }
.workspace {
  display: grid;
  grid-template-columns: minmax(295px, 29%) minmax(0, 1fr);
  align-items: start;
  gap: clamp(24px, 3.5vw, 54px);
  margin-top: 36px;
}
.requests h2, .request, .more, .toolbar, .toolbar button, .status-line, .filename, .ok {
  display: flex;
  align-items: center;
  gap: 10px;
}
.requests h2 { font-size: 1.32rem; margin: 8px 0 20px; }
.requests h2 i { color: var(--blue); }
.endpoints { display: grid; gap: 10px; }
.request {
  width: 100%;
  min-height: 54px;
  padding: 0 16px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: var(--surface);
  color: var(--ink);
}
.requests .request {
  font: 600 .87rem/1.4 var(--mono);
  transition: background .15s, border-color .15s, transform .15s;
}
.request span { color: #08704a; background: #dff9ed; font-size: .75rem; padding: 3px 7px; border-radius: 5px; }
.request i { margin-left: auto; font-size: .8rem; }
.request[aria-pressed="true"] { background: var(--tint); border-color: var(--blue); color: var(--blue); }
.request[aria-pressed="true"] span { animation: selected .2s ease-out; }
@keyframes selected {
  from { transform: scale(.85); }
  60% { transform: scale(1.08); }
}
@media (hover: hover) {
  .request:hover { transform: translateX(3px); border-color: var(--blue); }
}
.project-picker { display: block; margin: 20px 0 0; font-size: .92rem; font-weight: 650; }
.project-picker .as { margin-top: 6px; }
.requests .reload {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  margin-top: 18px;
  padding: 12px;
  border-radius: 12px;
  border: 0;
  background: var(--button);
  color: white;
  font-weight: 650;
  transition: background .15s;
}
.reload:hover { background: #1242cf; }
.reload:disabled { opacity: .7; }
.more { width: fit-content; margin-top: 24px; color: var(--blue); font-weight: 680; }
.more i { transition: transform .15s; }
.more:hover i { transform: translate(2px,-2px); }
.console {
  min-width: 0;
  background: #10192e;
  color: #e3ebff;
  font: .9rem/1.6 var(--mono);
  border: 1px solid #2c3850;
  border-radius: 20px;
  box-shadow: 0 18px 48px #101f4224;
  overflow: hidden;
}
.toolbar, .status-line { padding: 14px 24px; border-color: #2b3852; justify-content: space-between; }
.toolbar { padding-block: 10px; border-bottom: 1px solid #2b3852; background: #17223a; }
.lights { display: flex; gap: 7px; }
.lights i { width: 11px; height: 11px; background: #ff8076; border-radius: 50%; }
.lights i:nth-child(2) { background: #faca69; }
.lights i:last-child { background: #5ddca7; }
.filename { margin-right: auto; margin-left: 8px; color: #dbe5fe; font-size: .86rem; }
.filename i { color: #8cafff; }
.output-tools { display: flex; gap: 6px; }
.toolbar button {
  min-height: 38px;
  gap: 7px;
  background: transparent;
  color: #d2ddff;
  border: 0;
  border-radius: 8px;
  padding: 6px 9px;
  font: 600 .82rem/1.4 "DM Sans Variable",sans-serif;
  transition: background .15s;
}
.toolbar button:hover { background: #283754; }
.toolbar button[aria-pressed="true"] { background: #2a4271; color: #fff; }
.toolbar button i { font-size: 1rem; }
.retry { color: #90b7ff; background: transparent; border: 0; text-decoration: underline; }
.output {
  padding: 22px clamp(16px, 2vw, 32px);
  height: clamp(365px, 44svh, 520px);
  overflow: auto;
  scrollbar-color: #40516d transparent;
  animation: reveal-response .18s ease-out;
}
@keyframes reveal-response {
  from { opacity: .3; transform: translateY(5px); }
}
.console .output:focus-visible { outline-offset: -3px; }
code {
  display: block;
  position: relative;
  padding-left: 42px;
  color: #e3ebff;
  font: 500 clamp(.84rem, 1.1vw, 1rem)/1.8 var(--mono);
  white-space: pre;
  overflow-wrap: anywhere;
}
.wrap code { white-space: pre-wrap; }
code::before {
  content: attr(data-line);
  position: absolute;
  left: 0;
  width: 22px;
  text-align: right;
  color: #8191b3;
  user-select: none;
}
.key { color: #90b7ff; }
.string { color: #8ce3c4; }
.literal { color: #f8c678; }
.status-line {
  font-size: .8rem;
  color: #b7c6e6;
  border-top: 1px solid #2b3852;
}
.ok { color: #6fe3b3; gap: 7px; }
@media(max-width: 800px) {
  .workspace { grid-template-columns: minmax(0, 1fr); gap: 18px; margin-top: 20px; }
  .endpoints { grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); }
  .requests h2 { font-size: 1.12rem; margin-bottom: 12px; }
  .requests .request { padding: 0 10px; min-height: 45px; font-size: .83rem; gap: 6px; }
  .request span { font-size: .66rem; padding: 3px 5px; }
  .request i, .lights { display: none; }
  .more { margin-top: 12px; font-size: .92rem; }
  .toolbar, .status-line { padding: 10px 14px; }
  .filename { margin-left: 0; }
  .output { height: 385px; }
  code { font-size: .79rem; padding-left: 28px; }
  code::before { width: 16px; }
}
@media(max-width: 560px), (min-width: 801px) and (max-width: 940px) {
  .toolbar { padding: 7px 10px 7px 14px; }
  .toolbar button span, .lights { display: none; }
  .toolbar button { min-width: 38px; justify-content: center; }
  .status-line { font-size: .76rem; }
}
@media(max-width: 365px) {
  .filename i { display: none; }
  .toolbar, .output-tools { gap: 3px; }
  .toolbar button { padding-inline: 6px; }
  .status-line { font-size: .72rem; padding-inline: 10px; }
  .endpoints { gap: 6px; }
  .requests .request { padding: 0 6px; font-size: .74rem; gap: 4px; }
}
</style>
