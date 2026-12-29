<script setup>
import { ArrowDown, Mail, MapPin, ChevronDown } from "@lucide/vue";
import { t } from "@/data/language";
import CvLink from "../layouts/CvLink.vue";
import ProfileTerminal from "./ProfileTerminal.vue";
import HeroParticleWave from "./HeroParticleWave.vue";
</script>

<template>
  <section id="home" class="hero network-backdrop">
    <HeroParticleWave />
    <div class="container hero-inner">
      <div class="intro">
        <div class="availability"><span></span>{{ t("Available for opportunities", "បើកទទួលឱកាសការងារ") }}</div>
        <h1>{{ t("Hi, I’m", "សួស្តី ខ្ញុំ") }} <span>Oum Ussa</span>.</h1>
        <div class="role">
          {{ t("Backend Developer", "អ្នកអភិវឌ្ឍ Backend") }} <span>&amp;</span><br>
          {{ t("Aspiring", "អនាគត") }} <strong>DevOps Engineer</strong>
        </div>
        <p>{{ t("I build reliable backend services, secure APIs, and automated deployment workflows.", "ខ្ញុំបង្កើតសេវាកម្ម Backend ដែលអាចទុកចិត្តបាន API ដែលមានសុវត្ថិភាព និងដំណើរការដាក់ឱ្យប្រើប្រាស់ដោយស្វ័យប្រវត្តិ។") }}</p>
        <div class="actions">
          <RouterLink to="/Home#projects" class="action primary">
            {{ t("View Projects", "មើលគម្រោង") }} <ArrowDown :size="18" />
          </RouterLink>
          <CvLink />
        </div>
        <div class="socials">
          <a href="https://github.com/OumUssa" target="_blank" rel="noopener" aria-label="GitHub"><i class="bi bi-github"></i></a>
          <a href="https://www.linkedin.com/in/oum-ussa-425b2a348/" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
          <a href="mailto:oumussa719@gmail.com" aria-label="Email"><Mail :size="23" /></a>
          <span><MapPin :size="17" />{{ t("Phnom Penh, Cambodia", "ភ្នំពេញ កម្ពុជា") }}</span>
        </div>
      </div>
      <ProfileTerminal />
    </div>
    <RouterLink class="scroll" to="/Home#about" aria-label="Scroll to about me">
      <span></span><ChevronDown :size="16" />
    </RouterLink>
  </section>
</template>

<style scoped>
.hero {
  --wave-tail: min(22vw, 300px);
  display: grid;
  align-items: center;
  min-height: clamp(685px,calc(100svh - var(--header)),980px);
  padding: 72px 0 126px;
  background: radial-gradient(ellipse 50% 64% at 83% 53%, #03d8b610, transparent),
              radial-gradient(ellipse 63% 86% at 74% 55%, #207cc810, transparent);
}
.hero::before { background-position: center bottom; }
.hero-inner { display: grid; grid-template-columns: minmax(0,1fr) 45%; align-items: center; gap: 4%; }
.availability, .actions, .socials, .socials a, .socials span { display: flex; align-items: center; }
.availability {
  width: fit-content;
  gap: 10px;
  padding: 6px 14px;
  border: 1px solid #1eda9e40;
  border-radius: 40px;
  background: #10b9810e;
  color: var(--blue);
  font-size: .84rem;
  font-weight: 500;
}
.availability span { width: 8px; height: 8px; border-radius: 50%; background: #28e4a5; box-shadow: 0 0 0 4px #20db9e1a,0 0 13px #20db9e80; }
.intro h1 {
  margin: 24px 0 15px;
  font-size: clamp(3.2rem,5.32vw,4.8rem);
  line-height: 1.08;
  letter-spacing: -.049em;
}
h1 span { color: var(--blue); }
.role { font: 600 clamp(1.72rem,2.55vw,2.32rem)/1.23 var(--heading); letter-spacing: -.03em; }
.role span { color: var(--muted); }
.role strong { color: var(--cyan); font-weight: inherit; }
.intro p { margin-top: 22px; max-width: 28em; font-size: clamp(1.03rem,1.32vw,1.17rem); line-height: 1.7; text-wrap: pretty; }
.actions { gap: 16px; margin-top: 30px; flex-wrap: wrap; }
.actions .action:not(.primary) { border-color: color-mix(in srgb,var(--muted) 38%,transparent); background: color-mix(in srgb,var(--surface) 56%,transparent); }
.actions .primary { box-shadow: 0 5px 26px #10b9811a; }
.socials { gap: 23px; margin-top: 32px; color: var(--muted); }
.socials a { color: inherit; font-size: 1.35rem; line-height: 1; transition: color .2s, transform .2s; height: 32px; }
.socials a:hover { color: var(--blue); transform: translateY(-2px); }
.socials span { border-left: 1px solid color-mix(in srgb,var(--muted) 36%,transparent); padding-left: 22px; font-size: .92rem; gap: 7px; }
.scroll { position: absolute; bottom: 29px; left: 50%; transform: translateX(-50%); color: var(--muted); display: grid; justify-items: center; gap: 5px; padding: 10px; }
.scroll:hover { color: var(--blue); }
.scroll span { border: 1.6px solid currentColor; border-radius: 14px; width: 20px; height: 31px; display: flex; justify-content: center; }
.scroll span::before { content: ""; width: 3px; height: 7px; border-radius: 4px; margin-top: 5px; background: var(--blue); animation: move 2s infinite; }
@keyframes move { 60% { transform: translateY(6px); opacity: .3; } }
@media(max-height: 810px) and (min-width: 901px) {
  .hero { padding: 50px 0 92px; min-height: max(635px,calc(100svh - var(--header))); }
  .scroll { bottom: 10px; }
}
@media(max-width: 1050px) { .hero-inner { grid-template-columns: 51% 47%; gap: 2%; } }
@media(max-width: 900px) {
  .hero { padding: 60px 0 118px; }
  .hero-inner { grid-template-columns: minmax(0,1fr); gap: 48px; max-width: 570px; }
  .intro h1 { font-size: min(10.6vw,4.4rem); }
  .role { font-size: min(6.7vw,2.24rem); }
  .scroll { bottom: 18px; }
}
@media(max-width: 540px) {
  .hero { padding-top: 44px; }
  .availability { font-size: .77rem; }
  .intro p { margin-top: 17px; font-size: 1rem; }
  .actions, .socials { margin-top: 24px; gap: 10px; }
  .actions .action { padding: 0 min(3.6vw,18px); font-size: min(3.65vw,.94rem); }
  .socials { gap: 17px; }
  .socials a { font-size: 1.24rem; }
  .socials span { font-size: .8rem; padding-left: 14px; }
}
@media(max-width: 370px) { .socials { gap: 11px; } .actions .action { padding: 0 9px; } }
</style>
