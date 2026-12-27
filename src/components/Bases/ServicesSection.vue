<template>
  <section id="services" class="services block-section">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="section-tag">What I Do</span>
        <h2 class="section-title">Services</h2>
      </div>

      <div class="grid">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="service"
          v-reveal
          :style="{ '--delay': (index % 3) * 35 + 'ms' }">
          <div class="card-icon">
            <i :class="service.icon"></i>
          </div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const services = [
  {
    icon: "bi bi-gear",
    title: "Backend Development",
    desc: "I design REST and GraphQL APIs, database schemas, and role-based access controls.",
  },
  {
    icon: "bi bi-laptop",
    title: "Web Development",
    desc: "I build websites and full-stack applications with Vue.js, JavaScript, and Node.js.",
  },
  {
    icon: "bi bi-phone",
    title: "Responsive Design",
    desc: "I adapt navigation, typography, and layouts to phones, tablets, and desktops.",
  },
  {
    icon: "bi bi-palette",
    title: "UI/UX Design",
    desc: "I design interfaces around the steps people need to take, from signup to checkout.",
  },
  {
    icon: "bi bi-speedometer2",
    title: "Performance",
    desc: "I improve page load times, accessibility, and search visibility.",
  },
  {
    icon: "bi bi-shield-check",
    title: "Maintenance & Support",
    desc: "I fix bugs, maintain existing code, and deliver feature updates.",
  },
];
</script>


<style scoped>
.services { background: var(--wash); }
.grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
.service {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: clamp(24px,2.6vw,38px);
  transition: box-shadow .32s, transform .32s var(--ease);
}
.service:hover { transform: translateY(-6px); box-shadow: var(--shadow); }
.card-icon {
  background: var(--tint);
  display: grid;
  place-items: center;
  border-radius: 15px;
  width: 54px;
  height: 54px;
  margin-bottom: 28px;
  color: var(--blue);
  font-size: 1.5rem;
  transition: transform .3s var(--ease), color .3s, background .3s;
}
.service:hover .card-icon { transform: rotate(-8deg); color: white; background: var(--button); }
.service h3 { font-size: 1.35rem; margin-bottom: 12px; }
@media(max-width:950px) { .grid { grid-template-columns: repeat(2,1fr); } }
@media(max-width:630px) { .grid { grid-template-columns: 1fr; } }
</style>
