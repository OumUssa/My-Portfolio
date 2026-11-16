<template>
  <section id="services" class="services">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="section-tag">What I Do</span>
        <h2 class="section-title">My Services</h2>
      </div>

      <div class="grid">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="card"
          v-reveal
          :style="{ transitionDelay: (index % 3) * 90 + 'ms' }">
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
    icon: "bi bi-laptop",
    title: "Web Development",
    desc: "Building responsive, fast, and modern websites using the latest technologies and best practices.",
  },
  {
    icon: "bi bi-phone",
    title: "Responsive Design",
    desc: "Creating beautiful layouts that adapt perfectly to any device — desktop, tablet, or mobile.",
  },
  {
    icon: "bi bi-palette",
    title: "UI/UX Design",
    desc: "Designing intuitive and visually appealing interfaces that prioritize user experience.",
  },
  {
    icon: "bi bi-gear",
    title: "Backend Development",
    desc: "Building secure and scalable server-side applications with robust APIs and databases.",
  },
  {
    icon: "bi bi-speedometer2",
    title: "Performance",
    desc: "Optimizing websites for speed, accessibility, and search engine visibility.",
  },
  {
    icon: "bi bi-shield-check",
    title: "Maintenance & Support",
    desc: "Providing ongoing support, bug fixes, and feature updates to keep your project running smoothly.",
  },
];
</script>

<style scoped>
.services {
  padding: 6rem 2rem;
  background: transparent;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
}

.section-head {
  text-align: center;
  margin-bottom: 3rem;
}

.section-tag {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #4A663B;
}

.section-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: #1E1B18;
  margin-top: 0.35rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.card {
  background: #EDEAE4;
  border: 1px solid rgba(30, 27, 24, 0.09);
  border-radius: 20px;
  padding: 2rem;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 20px rgba(30, 27, 24, 0.06);
}

.card:hover {
  transform: translateY(-7px);
  box-shadow: 0 18px 44px rgba(74, 102, 59, 0.14);
  border-color: rgba(74, 102, 59, 0.28);
}

.card-icon {
  width: 50px;
  height: 50px;
  background: rgba(74, 102, 59, 0.1);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.2rem;
  transition: background 0.3s ease;
}

.card:hover .card-icon {
  background: rgba(74, 102, 59, 0.18);
}

.card-icon i {
  font-size: 1.3rem;
  color: #4A663B;
}

.card h3 {
  font-size: 1.05rem;
  font-weight: 700;
  color: #1E1B18;
  margin-bottom: 0.6rem;
}

.card p {
  font-size: 0.88rem;
  color: #594D42;
  line-height: 1.65;
  margin: 0;
}

@media (max-width: 992px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 576px) {
  .services { padding: 4rem 1.5rem; }
  .grid { grid-template-columns: 1fr; }
  .section-title { font-size: 1.8rem; }
}
</style>
