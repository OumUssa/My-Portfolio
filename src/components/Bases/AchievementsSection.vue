<template>
  <section id="achievements" class="achievements block-section">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="section-tag">Milestones</span>
        <h2 class="section-title">Achievements</h2>
      </div>

      <div class="achievement-content">
        <div class="text-content" v-reveal>
          <h3>ANT Technology Training Center <span>Scholarship trainee</span></h3>

          <div class="scholarship-meta">
            <div class="meta-item"><i class="bi bi-calendar3"></i> <span>16 June 2025 - 17 July 2026</span></div>
            <div class="meta-item"><i class="bi bi-clock"></i> <span>Mon-Fri (700 hours)</span></div>
            <div class="meta-item"><i class="bi bi-building"></i> <span>Sponsored by Ministry of Post and Telecommunications & CBRD Fund</span></div>
          </div>

          <div class="course-grid">
            <div class="course-card">
              <h4><i class="bi bi-laptop"></i> Frontend</h4>
              <p>HTML, CSS, Bootstrap, JavaScript, Vue.js, API Consumption</p>
            </div>
            <div class="course-card">
              <h4><i class="bi bi-server"></i> Backend</h4>
              <p>Node.js, Express.js, API Design, JWT Authentication, MVC Architecture</p>
            </div>
            <div class="course-card">
              <h4><i class="bi bi-journal-code"></i> Extra Courses</h4>
              <p>C++, UX/UI Advanced Concepts, Cyber Security Fundamentals</p>
            </div>
            <div class="course-card">
              <h4><i class="bi bi-diagram-3"></i> Core Skills</h4>
              <p>Git, GitHub, Team Collaboration, SDLC</p>
            </div>
          </div>
        </div>
        <div class="images-grid" v-reveal>
          <img src="@/assets/Achievements_1.jpg?w=640&format=webp&quality=80" alt="With instructors at ANT" loading="lazy" class="achievement-img" />
          <img src="@/assets/Achievements_2.jpg?w=640&format=webp&quality=80" alt="Scholarship group at ANT" loading="lazy" class="achievement-img" />
          <img src="@/assets/Achievements_3.jpg?w=640&format=webp&quality=80" alt="Classmates with their certificates" loading="lazy" class="achievement-img" />
          <img src="@/assets/Achievements_4.jpg?w=640&format=webp&quality=80" alt="Receiving my training certificate" loading="lazy" class="achievement-img" />
        </div>
      </div>
    </div>
  </section>
</template>


<style scoped>
.achievement-content { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 6%; }
h3 span { display: block; color: var(--blue); margin-top: 8px; font-size: 1.08rem; letter-spacing: -.02em; }
.scholarship-meta { margin: 24px 0; border-bottom: 1px solid var(--line); padding-bottom: 24px; }
.meta-item { display: flex; gap: 14px; margin: 8px 0; color: var(--muted); }
i { color: var(--blue); }
.course-grid, .images-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.course-card h4 { font-size: 1.1rem; margin-bottom: 8px; }
.course-card p { font-size: .94rem; }
.images-grid { gap: 12px; }
.images-grid img {
  width: 100%;
  aspect-ratio: 1.12;
  object-fit: cover;
  border-radius: 16px;
  transition: transform .4s var(--ease), box-shadow .4s;
}
.images-grid img:nth-child(even) { translate: 0 20px; }
.images-grid img:hover { transform: scale(1.05); box-shadow: var(--shadow); }
@media(max-width:920px) {
  .achievement-content { grid-template-columns: 1fr; gap: 36px; }
  .images-grid img { aspect-ratio: 1.5; }
}
@media(max-width:460px) { .course-grid { grid-template-columns: 1fr; } }
</style>
