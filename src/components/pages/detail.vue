<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { t } from "@/data/language";
import { storeToRefs } from "pinia";
import { useProjectsStore } from "@/stores/projects";

const props = defineProps({ id: { type: [String, Number], required: true } });
const store = useProjectsStore();
const { projects, results, loading, failed } = storeToRefs(store);
const project = computed(() => projects.value.find(item => String(item.id) === String(props.id)));
const playing = ref(false);
const failedImage = ref("");
const mediaFrame = ref(null);
const playerScale = ref(1);

// Keep next/previous within the current search unless a link was opened outside it.
const collection = computed(() => results.value.includes(project.value) ? results.value : projects.value);
const position = computed(() => collection.value.indexOf(project.value));
function adjacent(offset) {
  const list = collection.value;
  return list[(position.value + offset + list.length) % list.length];
}

const formattedDate = computed(() => {
  const date = new Date(project.value?.createdAt);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(t("en-US","km-KH"), { year: "numeric", month: "long", day: "numeric" });
});

const youtubeEmbedUrl = computed(() => {
  const link = project.value?.liveLink;
  if (!link) return "";
  try {
    const url = new URL(link);
    const host = url.hostname.replace(/^(www|m)\./, "");
    const id = host === "youtu.be" ? url.pathname.slice(1)
      : host === "youtube.com" ? url.searchParams.get("v") : null;
    return id && /^[\w-]+$/.test(id) ? "https://www.youtube.com/embed/" + id : "";
  } catch {
    return "";
  }
});

// In Chromium device mode the embedded player can be drawn at the host
// display density instead of the emulated density (crbug.com/590532657).
let renderedRatio;
function fitPlayer() {
  const ratio = renderedRatio ? window.devicePixelRatio / renderedRatio : 1;
  playerScale.value = playing.value && ratio > 1.05 && matchMedia("(max-width: 880px)").matches
    ? ratio : 1;
}

watch(mediaFrame, (frame, _, onCleanup) => {
  if (!frame || !youtubeEmbedUrl.value || !window.ResizeObserver) return;
  const observer = new ResizeObserver(([entry]) => {
    const pixels = entry.devicePixelContentBoxSize?.[0]?.inlineSize;
    if (!pixels || !entry.contentRect.width) return;
    renderedRatio = Math.round(100 * pixels / entry.contentRect.width) / 100;
    fitPlayer();
  });
  observer.observe(frame);
  onCleanup(() => observer.disconnect());
});

function playDemo() {
  playing.value = true;
  fitPlayer();
}

// Align the player with the viewport origin so taps match its controls.
watch(playerScale, scale => {
  if (scale > 1) mediaFrame.value?.scrollIntoView({ block: "start", inline: "start" });
}, { flush: "post" });

onMounted(() => {
  if (!project.value) store.load();
});
</script>

<template>
  <section class="detail-section">
    <div class="container">
      <nav class="browse" aria-label="Browse projects">
        <RouterLink class="all-work" to="/Home#projects">
          <i class="bi bi-arrow-left"></i> {{ t("Back to projects", "ត្រឡប់ទៅគម្រោង") }}
        </RouterLink>
        <div v-if="project && collection.length > 1" class="pagination">
          <span>{{ position + 1 }} / {{ collection.length }}</span>
          <RouterLink v-for="offset in [-1, 1]" :key="offset" class="circle-link"
            :to="{ name: 'detail', params: { id: adjacent(offset).id } }"
            :aria-label="offset === -1 ? 'Previous project' : 'Next project'" :title="adjacent(offset).title">
            <i :class="offset === -1 ? 'bi bi-arrow-left' : 'bi bi-arrow-right'"></i>
          </RouterLink>
        </div>
      </nav>
      <div v-if="loading && !project" class="skeleton" role="status" aria-label="Loading project"></div>
      <p v-else-if="failed && !project" role="alert">
        {{ t("Couldn’t load this project.", "មិនអាចផ្ទុកគម្រោងបានទេ។") }} <button class="action" @click="store.load()">{{ t("Try again", "ព្យាយាមម្តងទៀត") }}</button>
      </p>
      <template v-else-if="project">
        <header class="project-head">
          <div>
            <span v-if="project.heading" class="section-tag">{{ project.heading }}</span>
            <h1 class="project-title">{{ project.title }}</h1>
            <p v-if="project.adminName || formattedDate" class="credit">
              <span v-if="project.adminName"><i class="bi bi-person"></i>{{ project.adminName }}</span>
              <span v-if="formattedDate"><i class="bi bi-calendar3"></i>{{ formattedDate }}</span>
            </p>
          </div>
          <div v-if="project.openProject || project.liveLink || project.githubLink" class="links">
            <a v-if="project.openProject" :href="project.openProject" class="action primary"
              target="_blank" rel="noopener noreferrer">
              {{ t("Live site", "ទស្សនាគេហទំព័រ") }} <i class="bi bi-arrow-up-right"></i>
            </a>
            <a v-if="project.liveLink && project.liveLink !== project.openProject" :href="project.liveLink"
              class="action" :class="{ primary: !project.openProject }" target="_blank" rel="noopener noreferrer">
              <i :class="youtubeEmbedUrl ? 'bi bi-youtube' : 'bi bi-play-circle'"></i>
              {{ youtubeEmbedUrl ? "YouTube" : t("Demo","សាកល្បង") }}
            </a>
            <a v-if="project.githubLink" :href="project.githubLink" class="action"
              target="_blank" rel="noopener noreferrer">
              <i class="bi bi-github"></i> GitHub
            </a>
          </div>
        </header>
        <div class="detail-grid">
          <div ref="mediaFrame" class="media-frame" :class="{ 'scaled-player': playerScale > 1 }"
            :style="{ '--player-scale': playerScale }">
            <iframe v-if="youtubeEmbedUrl && playing" :src="youtubeEmbedUrl + '?autoplay=1&playsinline=1'"
              :title="project.title + ' video demo'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen>
            </iframe>
            <img v-else-if="project.image && project.image !== failedImage"
              :style="project.preview ? { background: 'center / contain no-repeat url(' + project.preview + ')' } : {}"
              @load="$event.target.style.background = ''"
              :src="project.image" @error="failedImage = project.image"
              :alt="project.title + ' preview'" fetchpriority="high" />
            <img v-else-if="project.preview" :src="project.preview" :alt="project.title" />
            <p v-else-if="!youtubeEmbedUrl">{{ t("No preview available.", "គ្មានរូបភាព។") }}</p>
            <button v-if="youtubeEmbedUrl && !playing" type="button" class="play" @click="playDemo">
              <span><i class="bi bi-play-fill"></i> {{ t("Play demo", "មើលវីដេអូ") }}</span>
            </button>
          </div>
          <div class="info">
            <section v-if="project.paragraphs.length">
              <h2>{{ t("Overview", "ព័ត៌មានទូទៅ") }}</h2>
              <p v-for="(paragraph, index) in project.paragraphs" :key="index">{{ paragraph }}</p>
            </section>
            <section v-if="project.flow">
              <h2>{{ t("Architecture", "ស្ថាបត្យកម្ម") }}</h2>
              <div class="flow">
                <template v-for="(node, index) in project.flow" :key="node">
                  <i v-if="index" class="bi bi-arrow-right"></i>
                  <span>{{ node }}</span>
                </template>
              </div>
              <RouterLink v-if="project.id === 'portfolio'" to="/Home#devops">
                {{ t("Explore the deployment plan", "មើលគម្រោងដាក់ឱ្យដំណើរការ") }} ↗
              </RouterLink>
            </section>
            <section v-if="project.tags.length">
              <h2>{{ t("Tech stack", "បច្ចេកវិទ្យា") }}</h2>
              <ul class="tags">
                <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
              </ul>
            </section>
          </div>
        </div>
        <section v-if="project.highlights.length" class="highlights">
          <h2>{{ t("Key highlights", "ចំណុចសំខាន់ៗ") }}</h2>
          <ul>
            <li v-for="(highlight, index) in project.highlights" :key="index">{{ highlight }}</li>
          </ul>
        </section>
      </template>
      <p v-else role="status">{{ t("Project not found.", "រកមិនឃើញគម្រោង។") }}</p>
    </div>
  </section>
</template>

<style scoped>
.flow { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 16px 0; font-size: .84rem; }
.flow span { background: var(--surface); border: 1px solid var(--line); border-radius: 7px; padding: 6px 9px; }
.flow i, .flow + a { color: var(--blue); }
.detail-section { padding: 28px 0 72px; min-height: calc(100svh - var(--header)); }
.browse, .all-work, .pagination, .project-head, .credit, .credit span, .links, .play span, .tags {
  display: flex;
  align-items: center;
}
.browse { justify-content: space-between; padding-bottom: 20px; border-bottom: 1px solid var(--line); margin-bottom: 36px; }
.all-work { gap: 10px; color: var(--blue); font-weight: 650; min-height: 44px; }
.all-work i { transition: transform .18s var(--ease); }
.all-work:hover i { transform: translateX(-4px); }
.pagination { gap: 8px; }
.pagination span { margin-right: 10px; color: var(--muted); font-size: .93rem; font-variant-numeric: tabular-nums; }
.pagination .circle-link { font-size: 1rem; }
.project-head { justify-content: space-between; gap: 24px; flex-wrap: wrap; margin-bottom: 36px; }
.project-head h1 { font-size: clamp(2.25rem,4vw,3.65rem); letter-spacing: -.055em; line-height: 1.1; }
.credit { gap: 6px 20px; flex-wrap: wrap; margin-top: 14px; font-size: .94rem; }
.credit span { gap: 7px; }
.links { gap: 10px; flex-wrap: wrap; }
.links .action { padding: 0 20px; gap: 9px; min-height: 46px; font-size: .94rem; }
.links .action:hover i { transform: none; }
.detail-grid { display: grid; grid-template-columns: minmax(0, 1.65fr) minmax(345px, 1fr); gap: clamp(24px,3.8vw,56px); align-items: start; }
.media-frame {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 16/9;
  border-radius: 18px;
  overflow: hidden;
  background: var(--wash);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
}
.media-frame img, .media-frame iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.media-frame img { object-fit: contain; }
/* Clip the player itself. Clipping its parent cuts off the remote frame in Device Mode. */
.scaled-player {
  width: 100vw;
  margin-inline: calc(50% - 50vw);
  overflow: visible;
  border: 0;
  border-radius: 0;
  z-index: 51;
}
.scaled-player iframe {
  width: calc(100% * var(--player-scale));
  height: calc(100% * var(--player-scale));
  clip-path: inset(0 calc(100% - 100% / var(--player-scale)) calc(100% - 100% / var(--player-scale)) 0);
}
:global(html:has(.scaled-player)) { overflow-x: clip; touch-action: pan-y pinch-zoom; }
.play {
  position: absolute;
  inset: 0;
  background: transparent;
  border: 0;
}
.media-frame .play:focus-visible { outline-offset: -4px; }
.play span {
  position: absolute;
  bottom: 5%;
  left: 3%;
  gap: 5px;
  padding: 0 17px 0 12px;
  min-height: 44px;
  border-radius: 30px;
  border: 1px solid #ffffff4d;
  background: #0d152cef;
  color: white;
  font-weight: 650;
  font-size: .94rem;
  box-shadow: 0 5px 20px #071a4738;
  transition: transform .2s var(--ease), background .18s;
}
.play i { font-size: 1.45rem; }
.play:hover span { transform: translateY(-3px); background: var(--button); }
h2 { font-size: 1.4rem; }
.info section + section { border-top: 1px solid var(--line); padding-top: 24px; margin-top: 24px; }
.info p, .highlights li { color: var(--muted); line-height: 1.7; font-size: 1.05rem; margin-top: 12px; max-width: 70ch; }
.tags { list-style: none; padding: 0; flex-wrap: wrap; gap: 8px; margin: 16px 0 0; }
.tags li { font-size: .87rem; font-weight: 620; color: var(--blue); background: var(--tint); padding: 5px 11px; border-radius: 8px; }
.highlights { margin-top: 40px; padding-top: 30px; border-top: 1px solid var(--line); }
.highlights ul { margin: 4px 0 0; padding-left: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 54px; }
.highlights li { padding-left: 6px; }
.highlights li::marker { color: var(--blue); }
.skeleton { background: var(--wash); height: 45vh; border-radius: 18px; animation: pulse 1s ease-in-out infinite alternate; }
@keyframes pulse { to { opacity: .4; } }
@media(max-width: 880px) {
  .detail-grid, .highlights ul { grid-template-columns: minmax(0,1fr); }
  .project-head { margin-bottom: 24px; }
  .highlights { margin-top: 24px; padding-top: 24px; }
}
@media(max-width: 540px) {
  .detail-section { padding: 12px 0 48px; }
  .browse { margin-bottom: 24px; padding-bottom: 12px; }
  .all-work { gap: 6px; font-size: .9rem; }
  .pagination { gap: 5px; }
  .pagination span { margin-right: 3px; font-size: .84rem; }
  .pagination .circle-link { width: 38px; height: 38px; }
  .links { gap: 7px; }
  .links .action { font-size: .87rem; gap: 6px; padding: 0 12px; min-height: 44px; }
  .section-tag { font-size: .67rem; }
  .project-head h1 { font-size: clamp(2rem, 9.6vw, 2.5rem); }
  .credit { font-size: .88rem; }
  .play span { min-height: 40px; font-size: .85rem; }
  .info p, .highlights li { font-size: 1rem; }
}
</style>
