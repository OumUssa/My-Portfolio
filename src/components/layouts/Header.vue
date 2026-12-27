<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useThemeStore } from "@/stores/theme";
import { enablePortfolioScroll } from "@/router/scroll";

import { Sun, Moon, Globe, ArrowUpRight } from "@lucide/vue";
import AppSelect from "./AppSelect.vue";
import { navigation, khmer, t } from "@/data/language";

const languages = [
  { value: "en", label: "English", lang: "en" },
  { value: "km", label: "ខ្មែរ", lang: "km" },
];

const route = useRoute();
const theme = useThemeStore();
const sections = [...navigation.map(([id]) => id), "contact"];
const menuOpen = ref(false);
const toggle = ref(null);
const active = ref("home");
const scrolled = ref(false);

function updateHeader() {
  scrolled.value = window.scrollY > 16;
  if (route.name !== "Home") {
    active.value = route.name === "Engineering" ? "devops" : route.name === "About-Me" ? "about" : "projects";
    return;
  }
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  active.value = atEnd ? "contact" : sections.findLast((id) =>
    document.getElementById(id)?.getBoundingClientRect().top <= 145
  ) || "home";
}

function closeMenu() {
  if (menuOpen.value) toggle.value?.focus();
  menuOpen.value = false;
}

function switchTheme() {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    theme.toggleTheme();
    return;
  }
  document.startViewTransition(() => {
    theme.toggleTheme();
    return nextTick();
  });
}

watch(() => route.fullPath, () => {
  menuOpen.value = false;
  updateHeader();
}, { flush: "post" });

let disableScroll;
onMounted(() => {
  disableScroll = enablePortfolioScroll();
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);
});
onUnmounted(() => {
  disableScroll();
  window.removeEventListener("scroll", updateHeader);
  window.removeEventListener("resize", updateHeader);
});
</script>

<template>
  <header class="site-header" :class="{ scrolled, expanded: menuOpen }"
    @keydown.esc="closeMenu" @focusout="!$event.currentTarget.contains($event.relatedTarget) && (menuOpen = false)">
    <div class="container bar">
      <RouterLink to="/Home#home" class="wordmark" aria-label="Oum Ussa home" @click="menuOpen = false">
        <img src="/mark.svg" width="45" height="40" alt="" />Oum Ussa
      </RouterLink>
      <div class="tools">
        <AppSelect class="language" :options="languages" :model-value="t('en', 'km')"
          :aria-label="t('Language, English', 'ភាសា ខ្មែរ')"
          @update:model-value="khmer = $event === 'km'" @open="menuOpen = false">
          <template #value><Globe :size="17" /> {{ t("EN", "ខ្មែរ") }}</template>
        </AppSelect>
        <button class="theme" :aria-label="theme.isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="switchTheme">
          <Transition name="swap">
            <component :is="theme.isDark ? Sun : Moon" :size="20" />
          </Transition>
        </button>
        <RouterLink class="action talk" to="/Home#contact" @click="menuOpen = false">
          {{ t("Contact Me", "ទាក់ទងខ្ញុំ") }} <ArrowUpRight :size="17" />
        </RouterLink>
        <button class="menu-btn" ref="toggle" :aria-expanded="menuOpen" aria-controls="navigation"
          aria-label="Toggle navigation" @click="menuOpen = !menuOpen">
          <i class="bi" :class="menuOpen ? 'bi-x-lg' : 'bi-list'"></i>
        </button>
      </div>
      <nav id="navigation" aria-label="Main navigation">
        <RouterLink v-for="[id, en, km] in navigation" :key="id"
          :to="'/Home#' + id"
          :class="{ current: active === id }"
          :aria-current="active === id ? 'location' : null"
          @click="menuOpen = false">{{ t(en, km) }}</RouterLink>
        <RouterLink to="/Home#contact" class="mobile-contact" @click="menuOpen = false">{{ t("Contact Me", "ទាក់ទងខ្ញុំ") }}</RouterLink>
      </nav>
    </div>
  </header>
  <div v-if="menuOpen" class="scrim" @click="closeMenu"></div>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--paper) 92%, transparent);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid color-mix(in srgb, var(--line) 72%, transparent);
  transition: box-shadow .3s, background .3s;
}
.site-header.scrolled { box-shadow: 0 1px var(--line), 0 8px 28px #10152c06; }
.bar, .tools, .wordmark, nav { display: flex; align-items: center; }
.bar { height: var(--header); justify-content: space-between; }
.wordmark { font: 700 1.48rem var(--heading); white-space: nowrap; letter-spacing: -.045em; color: var(--ink); }
.wordmark img { margin-right: 9px; transition: rotate .4s var(--ease); }
.wordmark:hover img { rotate: -14deg; }
nav a:is(.current,:hover) { color: var(--blue); }
nav { gap: clamp(18px,2vw,32px); }
nav a { color: var(--muted); font-size: .93rem; font-weight: 500; position: relative; padding: 9px 0; transition: color .25s; }
nav a::after {
  content: "";
  position: absolute;
  bottom: 0;
  height: 2px;
  inset-inline: 0;
  border-radius: 4px;
  background: var(--blue);
  transform: scaleX(0);
  transition: transform .32s var(--ease);
}
nav a:is(.current,:hover)::after { transform: scaleX(1); }
.tools { order: 2; gap: 20px; }
.tools .language { width: 88px; }
.tools .language :deep(.as-trigger) {
  height: 40px;
  padding: 0 9px;
  gap: 6px;
  border-radius: 9px;
  border-color: transparent;
  background: transparent;
  font-size: .88rem;
  font-weight: 550;
}
.language :deep(.as-value) { display: flex; align-items: center; gap: 7px; }
.language :deep(.as-chevron) { display: flex; font-size: .75rem; }
.tools .language :deep(.as-trigger:is(:hover,[aria-expanded="true"])) {
  background: var(--tint);
  color: var(--blue);
  border-color: color-mix(in srgb, var(--blue) 24%, transparent);
  box-shadow: none;
}
.tools .language :deep(.as-menu) {
  left: auto;
  width: 166px;
  border-radius: 13px;
  transform-origin: top right;
  box-shadow: 0 12px 36px #02061720, 0 3px 8px #0206170a;
}
.language :deep(.as-option) { min-height: 44px; padding: 8px 12px; }
.language :deep(.as-option + .as-option) { margin-top: 3px; }
.language :deep(.as-option.selected) { background: var(--tint); color: var(--blue); font-weight: 600; }
.language :deep(.as-option.active:not(.selected)) { background: var(--wash); }
.language :deep(.as-check) { display: flex; font-size: 19px; }
.tools .theme { display: flex; align-items: center; position: relative; color: var(--ink); height: 40px; width: 28px; justify-content: center; border: none; padding: 0; }
.tools .theme:hover { color: var(--blue); }
.theme svg { position: absolute; }
.mobile-contact { display: none; }
.tools .talk { color: var(--blue); background: color-mix(in srgb,var(--blue) 5%,transparent); white-space: nowrap; min-height: 42px; border-color: color-mix(in srgb,var(--blue) 75%,transparent); padding: 0 17px; font-size: .91rem; gap: 8px; }
.tools .talk:hover:not(:disabled) { color: #041b16; background: var(--button); }
.talk:hover svg { transform: translate(2px,-2px); }
.tools .theme { background: transparent; }

.swap-enter-active, .swap-leave-active { transition: opacity .28s, transform .2s var(--ease); }
.swap-enter-from, .swap-leave-to { opacity: 0; transform: rotate(-100deg) scale(.3); }
.menu-btn, .scrim { display: none; }
@media(max-width: 1150px) {
  .menu-btn { display: grid; place-items: center; width: 36px; height: 44px; border: 0; background: none; color: var(--ink); font-size: 1.55rem; }
  .tools { gap: 10px; }
  nav {
    position: absolute;
    inset: 100% 0 auto;
    padding: 10px 5% 28px;
    background: var(--paper);
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    opacity: 0;
    transform: translateY(-12px);
    visibility: hidden;
    transition: opacity .16s, transform .16s, visibility .16s;
    max-height: calc(100dvh - var(--header));
    overflow: auto;
  }
  nav a { font-size: 1.15rem; }
  nav a::after { display: none; }
  .expanded { background: var(--paper); }
  .expanded nav { transform: none; opacity: 1; visibility: visible; }
  .scrim { display: block; position: fixed; inset: var(--header) 0 0; background: #08122c55; z-index: 49; }
}
@media(max-width: 540px) {
  .wordmark { font-size: 1.18rem; }
  .mobile-contact { display: block; }
  .wordmark img { width: 34px; margin-right: 6px; }
  .tools { gap: 6px; }
  .tools .theme { border: 0; width: 38px; }
  .tools .talk { display: none; }
}
@media(max-width: 360px) {
  .tools { gap: 2px; }
  .tools .language { width: 78px; }
  .tools .language :deep(.as-trigger) { padding-inline: 5px; }
}
</style>
