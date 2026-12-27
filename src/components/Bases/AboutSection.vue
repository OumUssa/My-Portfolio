<script setup>
import { Languages, GraduationCap, ChevronDown } from "@lucide/vue";
import { t } from "@/data/language";
import { experience } from "@/data/experience";
import CvLink from "../layouts/CvLink.vue";
import SkillsSection from "./SkillsSection.vue";

const photos = import.meta.glob("/src/assets/Achievements_*.jpg", {
  query: "?w=420&format=webp&quality=80", eager: true, import: "default"
});
</script>

<template>
  <section id="about" class="block-section network-backdrop">
    <div class="container profile" v-reveal>
      <div class="photo">
        <img src="@/assets/myimageat_ANT.jpg?w=700&format=webp&quality=84" alt="Oum Ussa" loading="lazy" />
      </div>
      <div class="bio">
        <span class="section-tag">{{ t("About me", "អំពីខ្ញុំ") }}</span>
        <h2 class="section-title">Oum Ussa</h2>
        <p>{{ t("I’m a backend developer at AutoFik in Phnom Penh. I design APIs, model data in PostgreSQL and MongoDB, and build sign-in flows that give people the right access to their accounts.", "ខ្ញុំជាអ្នកអភិវឌ្ឍ Backend នៅ AutoFik ក្នុងរាជធានីភ្នំពេញ។ ខ្ញុំរចនា API រៀបចំទិន្នន័យក្នុង PostgreSQL និង MongoDB និងបង្កើតប្រព័ន្ធចូលគណនីដែលផ្តល់សិទ្ធិប្រើប្រាស់សមស្រប។") }}</p>
        <p>{{ t("My next goal is to work as a DevOps engineer. I’m learning how to take a service from a Git commit to a running container and check that it stays healthy.", "គោលដៅបន្ទាប់របស់ខ្ញុំគឺក្លាយជាវិស្វករ DevOps។ ខ្ញុំកំពុងរៀនពីរបៀបដាក់សេវាកម្មឱ្យដំណើរការក្នុង Container ចាប់ពី Git commit និងតាមដានស្ថានភាពរបស់វា។") }}</p>
        <div class="fact"><GraduationCap :size="20" />{{ t("Information Technology Engineering · RUPP", "វិស្វកម្មបច្ចេកវិទ្យាព័ត៌មាន · RUPP") }}</div>
        <div class="fact"><Languages :size="20" />{{ t("Khmer (native) · English (technical)", "ខ្មែរ (ភាសាកំណើត) · អង់គ្លេស (បច្ចេកទេស)") }}</div>
        <CvLink preview />
      </div>
    </div>
  </section>
  <SkillsSection />
  <section id="experience" class="block-section">
    <div class="container timeline">
      <div class="section-head" v-reveal>
        <span class="section-tag">{{ t("Work & education", "ការងារ និងការសិក្សា") }}</span>
        <h2 class="section-title">{{ t("Experience", "បទពិសោធន៍") }}</h2>
      </div>
      <div class="track" v-reveal>
        <details v-for="(job, i) in experience" :key="i" :open="i === 0">
          <summary>
            <span>{{ job.date }}</span>
            <h3>{{ job.title }}</h3>
            {{ job.org }}
            <ChevronDown :size="20" />
          </summary>
          <ul v-if="job.highlights" class="highlights">
            <li v-for="item in job.highlights" :key="item.label">
              <strong>{{ item.label }}</strong> – {{ item.text }}
            </li>
          </ul>
          <p v-else>{{ job.desc }}</p>
          <div class="gallery" v-if="job.photos">
            <img v-for="(src, key) in photos" :key="key" :src="src" alt="ANT training program" loading="lazy" />
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
#about {
  background: radial-gradient(ellipse 42% 78% at 25% 65%, #10b98114, transparent),
              radial-gradient(ellipse 60% 80% at 74% 0%, #207cc80a, transparent);
  box-shadow: inset 0 1px color-mix(in srgb, var(--line) 60%, transparent);
}
.profile, .timeline { display: grid; grid-template-columns: 33% 1fr; gap: 8%; }
.profile { align-items: center; }
.photo { width: 88%; margin: auto; position: relative; }
.photo::before { content: ""; position: absolute; inset: 12px -12px -12px 12px; border: 1px solid var(--blue); border-radius: 16px; z-index: -1; }
.photo img { width: 100%; aspect-ratio: 4/5; object-fit: cover; object-position: top; border-radius: 16px; }
.bio p { margin: 18px 0; max-width: 63ch; font-size: 1.05rem; }
.fact { display: flex; align-items: center; gap: 12px; margin: 10px 0; }
.fact svg, summary span, summary:hover svg { color: var(--blue); }
.bio .action { margin-top: 18px; min-height: 44px; }
.track { border-left: 1px solid var(--line); margin-left: 8px; }
details { margin-left: 32px; position: relative; }
details + details { margin-top: 34px; }
summary { list-style: none; padding-right: 32px; color: var(--muted); }
summary::-webkit-details-marker { display: none; }
summary::before { content: ""; position: absolute; left: -39px; top: 7px; width: 13px; height: 13px; border-radius: 50%; background: var(--paper); border: 2px solid var(--blue); }
details[open] summary::before { background: var(--blue); box-shadow: 0 0 0 6px var(--tint); }
summary span { font: 500 .87rem var(--mono), "Noto Sans Khmer Variable"; }
summary h3 { font-size: 1.45rem; margin: 7px 0; color: var(--ink); }
summary svg { position: absolute; right: 0; top: 8px; transition: transform .2s; }
details[open] svg { transform: rotate(180deg); }
details p { margin-top: 14px; }
.highlights { margin: 18px 0 0; padding-left: 1.15rem; color: var(--muted); }
.highlights li { padding-left: 4px; }
.highlights li + li { margin-top: 12px; }
.highlights li::marker { color: var(--blue); }
.highlights strong { color: var(--ink); font-weight: 600; }
.gallery { display: grid; grid-template-columns: repeat(4,1fr); gap: 8px; margin-top: 20px; }
.gallery img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 8px; }
@media(max-width: 800px) {
  .profile, .timeline { grid-template-columns: 1fr; gap: 0; }
  .photo { width: min(70%,300px); margin-bottom: 46px; }
  details { margin-left: 24px; }
  summary::before { left: -31px; }
  .gallery { grid-template-columns: 1fr 1fr; }
}
</style>
