<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import { storeToRefs } from "pinia";
import { useProjectsStore } from "@/stores/projects";
import { t } from "@/data/language";
import { cardTags } from "@/data/projectPresentation";
import AppSelect from "@/components/layouts/AppSelect.vue";

const store = useProjectsStore();
const { projects, loading, failed, search, filter, layout, results, technologies } = storeToRefs(store);
const filterOptions = computed(() => [
  { value: "", label: t("All technologies", "បច្ចេកវិទ្យាទាំងអស់") },
  ...technologies.value.map(tag => ({ value: tag, label: tag })),
]);

const cards = computed(() => results.value.map(item => ({
  ...item,
  image: item.preview || item.image,
  ...cardTags(item.tags, filter.value),
})));

// Only request full-size API thumbnails when their own row is close to the viewport.
const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    observer.unobserve(target);
    target.src = target.dataset.src;
  }
}, { rootMargin: "140px 0px" });
const vPreview = {
  mounted(el) {
    if (observer) observer.observe(el);
    else el.src = el.dataset.src;
  },
  unmounted(el) { observer?.unobserve(el); },
};
onMounted(() => store.load());
onUnmounted(() => observer?.disconnect());
</script>

<template>
  <section id="projects" class="block-section">
    <div class="container">
      <div class="section-head" v-reveal>
        <div class="heading">
          <span class="section-tag">{{ t("My work", "ស្នាដៃរបស់ខ្ញុំ") }}</span>
          <h2 class="section-title">{{ t("Featured projects", "គម្រោងលេចធ្លោ") }}</h2>
        </div>
        <template v-if="projects.length">
          <div class="controls">
            <label>
              <i class="bi bi-search"></i>
              <input v-model="search" type="search" :placeholder="t('Search projects', 'ស្វែងរកគម្រោង')" aria-label="Search projects">
            </label>
            <AppSelect v-model="filter" class="technology-picker" :options="filterOptions"
              aria-label="Filter by technology" />
          </div>
          <div class="switch" :class="{ compact: layout === 'list' }" role="group" aria-label="Project layout">
            <button v-for="mode in ['Grid', 'List']" :key="mode"
              :title="mode + ' view'" :aria-label="mode + ' view'"
              :aria-pressed="layout === mode.toLowerCase()" @click="layout = mode.toLowerCase()">
              <i :class="'bi bi-' + mode.toLowerCase()"></i>
            </button>
          </div>
        </template>
      </div>
      <p v-if="loading" class="notice" role="status">{{ t("Loading more projects…", "កំពុងផ្ទុកគម្រោងបន្ថែម…") }}</p>
      <p v-if="failed" class="notice" role="alert">
        {{ t("Couldn’t refresh the gallery.", "មិនអាចធ្វើបច្ចុប្បន្នភាពគម្រោងបានទេ។") }}
        <button class="reset" @click="store.load()">{{ t("Try again", "ព្យាយាមម្តងទៀត") }}</button>
      </p>
      <template v-if="projects.length">
        <div v-if="search || filter" class="results" role="status">
          <span v-if="results.length">{{ results.length }} / {{ projects.length }} {{ t("projects","គម្រោង") }}</span>
          <span v-else>{{ t("No matching projects", "រកមិនឃើញគម្រោង") }}</span>
          <button class="reset" @click="search = filter = ''"><i class="bi bi-x-lg"></i> {{ t("Clear filters", "សម្អាតតម្រង") }}</button>
        </div>
        <TransitionGroup tag="div" name="work" class="grid" :class="{ list: layout === 'list' }">
          <article v-for="item in cards" :key="item.id" v-reveal>
            <div class="preview" aria-hidden="true">
              <img v-if="item.image" v-preview :key="item.image" decoding="async"
                :data-src="item.image" alt="" @load="$event.target.classList.add('ready')" @error="$event.target.hidden = true">
              <i class="bi bi-code-slash"></i>
            </div>
            <div class="copy">
              <div class="project-state">{{ item.id === 'portfolio' ? t("In development", "កំពុងអភិវឌ្ឍ") : t("Published", "បានចេញផ្សាយ") }}</div>
              <h3>
                <RouterLink :to="{ name: 'detail', params: { id: item.id } }" class="project-name">
                  {{ item.title }}
                </RouterLink>
              </h3>
              <p v-if="item.summary">{{ item.summary }}</p>
              <div v-if="item.tags.length" class="tags">
                <span v-for="tag in item.visible" :key="tag" :class="{ matched: filter === tag }">{{ tag }}</span>
                <span v-if="item.remaining.length" :title="item.remaining.join(', ')">
                  +{{ item.remaining.length }}
                </span>
              </div>
            </div>
            <div class="links">
              <span class="details" aria-hidden="true">{{ t("View details", "មើលព័ត៌មាន") }} <i class="bi bi-arrow-right"></i></span>
              <a v-if="item.githubLink" :href="item.githubLink" target="_blank" rel="noopener noreferrer"
                :aria-label="item.title + ' on GitHub'"><i class="bi bi-github"></i> GitHub</a>
              <a v-if="item.openProject || item.liveLink" :href="item.openProject || item.liveLink"
                target="_blank" rel="noopener noreferrer"
                :aria-label="item.title + (item.openProject ? ' live site' : ' demo')">
                {{ item.openProject ? t("Live site","ទស្សនា") : t("Demo","សាកល្បង") }} <i class="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </article>
        </TransitionGroup>
      </template>
    </div>
  </section>
</template>

<style scoped>
#projects { background: var(--wash); }
.notice { margin-bottom: 24px; }
.project-state { color: var(--blue); font: 500 .78rem var(--mono), "Noto Sans Khmer Variable"; margin-bottom: 8px; }
.grid:not(.list) .preview img { width: 93%; height: 92%; }
.switch button[aria-pressed="true"] i { color: #051611; }
.section-head, .controls, .switch, .results, .links, .links a, .details, .tags {
  display: flex;
  align-items: center;
}
.section-head { position: relative; z-index: 1; align-items: end; gap: 12px; }
.heading { margin-right: auto; }
.controls { gap: 12px; }
.controls label { position: relative; width: 204px; }
.controls label i { position: absolute; top: 11px; left: 17px; color: var(--muted); pointer-events: none; }
input {
  border-radius: 24px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  padding: 0 14px 0 43px;
  height: 46px;
  width: 100%;
  font-size: .92rem;
}
input::placeholder { color: var(--muted); }
input:hover { border-color: var(--blue); }
.technology-picker { width: 190px; --picker-radius: 24px; }
.technology-picker :deep(.as-menu) { left: auto; width: max(100%, 204px); }
.switch {
  position: relative;
  background: var(--wash);
  border: 1px solid var(--line);
  padding: 3px;
  border-radius: 24px;
}
.switch::before {
  content: "";
  position: absolute;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--button);
  transition: transform .2s var(--ease);
}
.switch.compact::before { transform: translateX(100%); }
button { border: 0; background: transparent; }
.switch button {
  position: relative;
  display: grid;
  place-items: center;
  color: var(--muted);
  line-height: 1;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  transition: color .15s;
}
.switch button:hover { color: var(--blue); }
.switch button[aria-pressed="true"] { color: white; }
.bi-list { font-size: 1.35rem; }
.results { margin: -14px 0 20px; justify-content: space-between; flex-wrap: wrap; color: var(--muted); font-size: .94rem; }
button.reset { color: var(--blue); font-weight: 650; padding: 8px 0; }
.reset i { font-size: .75em; margin-right: 3px; }
.reset:hover { text-decoration: underline; }

.grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 32px; }
article {
  --pad: clamp(20px, 2vw, 28px);
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 22px;
  transition: box-shadow .2s, border-color .2s, transform .2s var(--ease);
}
.preview {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 2;
  width: 100%;
  border-radius: 21px 21px 0 0;
  background: linear-gradient(140deg,var(--line),var(--wash));
  overflow: hidden;
}

.preview i { display: none; font-size: 2rem; color: var(--muted); }
.preview img[hidden] + i, .preview i:only-child { display: block; }
.preview img {
  position: absolute;
  width: 84%;
  height: 83%;
  object-fit: cover;
  object-position: top;
  border-radius: 8px;
  box-shadow: 0 10px 24px #16243e25;
  opacity: 0;
  transition: transform .26s var(--ease), opacity .16s;
}
.preview img.ready { opacity: 1; }
.copy { padding: calc(var(--pad) - 4px) var(--pad) 18px; flex: 1; }
.copy h3 { font-size: clamp(1.4rem,2vw,1.8rem); line-height: 1.24; }
.project-name { color: var(--ink); transition: color .18s; }
.project-name::after { position: absolute; content: ""; inset: 0; border-radius: 22px; }
.project-name:is(:hover,:focus-visible) { color: var(--blue); }
.copy p {
  position: relative;
  margin-top: 8px;
  line-height: 1.55;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.tags { position: relative; flex-wrap: wrap; gap: 7px; margin-top: 16px; }
.tags span { font-size: .82rem; line-height: 1.45; font-weight: 620; background: var(--wash); border-radius: 8px; padding: 5px 10px; }
.tags .matched { color: var(--blue); background: var(--tint); }
.links {
  margin: 0 var(--pad);
  padding: 10px 0;
  gap: 20px;
  border-top: 1px solid var(--line);
  font-size: .93rem;
  font-weight: 650;
}
.details { margin-right: auto; gap: 8px; color: var(--blue); }
.details i { transition: transform .2s var(--ease); }
.links a { gap: 6px; position: relative; min-height: 40px; color: var(--muted); transition: color .16s; }
.links a:hover { color: var(--blue); }
.links .bi-github { font-size: 1.18em; }
.links .bi-arrow-up-right { font-size: .8em; }
@media (hover: hover) {
  article:hover { transform: translateY(-3px); box-shadow: var(--shadow); border-color: color-mix(in srgb, var(--blue) 35%, var(--line)); }
  article:hover img { transform: scale(1.045); }
  article:hover .details i { transform: translateX(4px); }
}
.list { grid-template-columns: minmax(0,1fr); gap: 16px; }
.list article { display: grid; grid-template-columns: 21% minmax(0,1fr) auto; gap: 24px; padding: 20px; align-items: center; }
.list .preview { aspect-ratio: 1.55; border-radius: 13px; }
.list img { width: 91%; height: 78%; object-fit: contain; box-shadow: none; }
.list .copy { padding: 0; }
.list h3 { font-size: 1.35rem; }
.list .tags { margin-top: 12px; }
.list .links { flex-direction: column; align-items: start; gap: 0; margin: 0; padding: 0 8px 0 26px; border: 0; border-left: 1px solid var(--line); }
.list .details { min-height: 40px; }
.work-leave-active { display: none; }
@media(min-width: 1061px) and (max-height: 850px) {
  .block-section { padding-top: 42px; }
  .section-head { margin-bottom: 26px; }
  .heading .section-title { font-size: 3rem; }
  .grid:not(.list) article { --pad: 22px; }
  .grid:not(.list) .copy { padding-bottom: 14px; }
  .grid:not(.list) .tags { margin-top: 12px; }
  .grid:not(.list) .links { padding-block: 6px; }
}
@media(max-width: 1060px) {
  .section-head { flex-wrap: wrap; align-items: center; gap: 20px 12px; }
  .controls { order: 1; width: 100%; }
  .controls label { flex: 1; }
  .grid { gap: 20px; }
}
@media(max-width: 800px) {
  .grid { grid-template-columns: minmax(0,1fr); }
  .list article { grid-template-columns: 24% minmax(0,1fr); gap: 12px 16px; padding: 16px; }
  .list .links { flex-direction: row; align-items: center; grid-column: 1/-1; padding: 6px 0 0; border: 0; border-top: 1px solid var(--line); gap: 14px; }
  .list .preview { aspect-ratio: 1.25; }
  .list .tags { display: none; }
  .list h3 { font-size: 1.15rem; }
  .copy p { -webkit-line-clamp: 3; }
  .list p { font-size: .91rem; margin-top: 4px; }
}
@media(max-width: 540px) {
  .heading { flex: 1; }
  .heading .section-title { font-size: min(7.65vw, 2.35rem); }
  .section-tag { margin-bottom: 6px; }
  .switch { align-self: end; }
  .controls { gap: 8px; }
  .technology-picker { width: 48%; }
  .technology-picker :deep(.as-trigger) { padding: 0 12px; gap: 5px; font-size: .88rem; }
  .controls label i { left: 12px; }
  input { font-size: 1rem; padding: 0 6px 0 35px; }
  input::placeholder { font-size: .84rem; }
  .tags span { font-size: .78rem; padding: 4px 8px; }
  .links, .list .links { font-size: .87rem; gap: 12px; }
  .links a, .details { gap: 5px; }
}
@media(max-width: 355px) {
  .controls { flex-wrap: wrap; }
  .controls label, .technology-picker { flex: auto; width: 100%; }
  .links, .list .links { gap: 8px; font-size: .82rem; }
  .links .bi-arrow-up-right { display: none; }
  .results { font-size: .85rem; }
  article { --pad: 16px; }
}
</style>
