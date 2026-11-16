<template>
  <section id="home" class="hero" ref="heroRef" @mousemove="handleMouseMove">
    <!-- Mouse spotlight glow -->
    <div class="mouse-glow" :style="{ left: mouseX + 'px', top: mouseY + 'px' }"></div>

    <!-- Animated background layer -->
    <div class="hero-bg">
      <div class="animated-grid"></div>

      <!-- Earthy floating code symbols -->
      <div class="floating-symbols">
        <span class="symbol symbol-1">&lt;/&gt;</span>
        <span class="symbol symbol-2">{}</span>
        <span class="symbol symbol-3">#</span>
        <span class="symbol symbol-4">()</span>
        <span class="symbol symbol-5">//</span>
        <span class="symbol symbol-6">[]</span>
        <span class="symbol symbol-7">=&gt;</span>
        <span class="symbol symbol-8">*</span>
      </div>

      <!-- Earthy blobs -->
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
    </div>

    <!-- Hero content -->
    <div class="hero-inner">
      <div class="row align-items-center g-5">

        <!-- Left: Text content -->
        <div class="col-12 col-lg-7 order-2 order-lg-1">
          <div class="hero-text" :class="{ visible: mounted }">

            <!-- Available badge -->
            <div class="hero-badge">
              <span class="badge-dot"></span>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" class="me-1">
                <circle cx="6.5" cy="6.5" r="4.5" stroke="#4A663B" stroke-width="1.2"/>
                <circle cx="6.5" cy="6.5" r="2" fill="#4A663B"/>
              </svg>
              <span>Available for Backend &amp; Full‑Stack Projects</span>
            </div>

            <!-- Headline -->
            <h1 class="hero-name">
              Building <span class="accent">Scalable Backend</span>
              <br>& Clean APIs
            </h1>

            <!-- Typewriter subtitle -->
            <h2 class="hero-role">
              I craft
              <span class="typewriter">{{ displayText }}</span><span class="caret">|</span>
            </h2>

            <!-- Bio -->
            <p class="hero-desc">
              Junior Backend Developer &amp; Year 4 ITE student at RUPP. Passionate about solid
              system architecture, clean maintenance, and effective problem-solving — always eager
              to build reliable software and collaborate with great teams.
            </p>

            <!-- CTA Buttons -->
            <div class="hero-actions">
              <a href="#contact" class="btn-primary" @click.prevent="scrollTo('contact')">
                <span>Get In Touch</span>
                <i class="bi bi-arrow-right"></i>
              </a>
              <a href="#projects" class="btn-outline" @click.prevent="scrollTo('projects')">
                <i class="bi bi-terminal"></i>
                <span>View Projects</span>
              </a>
            </div>

            <!-- Social quick links -->
            <div class="hero-socials">
              <a href="https://github.com/OumUssa" target="_blank" rel="noopener" aria-label="GitHub">
                <i class="bi bi-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/oum-ussa-425b2a348/" target="_blank" rel="noopener" aria-label="LinkedIn">
                <i class="bi bi-linkedin"></i>
              </a>
              <a href="mailto:oumussa719@gmail.com" aria-label="Email">
                <i class="bi bi-envelope"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Right: Profile card -->
        <div class="col-12 col-lg-5 order-1 order-lg-2">
          <div class="hero-visual" :class="{ visible: mounted }">
            <div class="profile-card-wrap">

              <!-- Floating accent chips -->
              <div class="chip chip-top">
                <i class="bi bi-server"></i> Backend Dev
              </div>
              <div class="chip chip-bottom">
                <i class="bi bi-check-circle-fill"></i> Open to Work
              </div>

              <!-- Profile image card -->
              <div class="profile-card-glass">
                <div class="profile-img-ring">
                  <img
                    src="../../assets/myimageat_ANT.jpg"
                    alt="Oum Ussa — Backend Developer"
                    class="profile-photo"
                  />
                </div>

                <div class="profile-info">
                  <h3 class="profile-name">Oum Ussa</h3>
                  <p class="profile-title">Junior Backend Developer</p>

                  <!-- Mini stats row -->
                  <div class="profile-stats">
                    <div class="stat-item">
                      <span class="stat-num">1+</span>
                      <span class="stat-label">Years Exp.</span>
                    </div>
                    <div class="stat-divider"></div>
                    <div class="stat-item">
                      <span class="stat-num">10+</span>
                      <span class="stat-label">Projects</span>
                    </div>
                    <div class="stat-divider"></div>
                    <div class="stat-item">
                      <span class="stat-num">10+</span>
                      <span class="stat-label">APIs Built</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const mounted = ref(false);
const heroRef = ref(null);
const mouseX = ref(-1000);
const mouseY = ref(-1000);

/* ── Typewriter ── */
const typeWords = [
  "backend APIs.",
  "scalable systems.",
  "clean architecture.",
  "full-stack apps.",
  "modern web experiences.",
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeTimer = null;
const displayText = ref("");

function typeEffect() {
  const current = typeWords[wordIndex];
  if (isDeleting) {
    displayText.value = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % typeWords.length;
      typeTimer = setTimeout(typeEffect, 500);
      return;
    }
  } else {
    displayText.value = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      typeTimer = setTimeout(typeEffect, 1800);
      return;
    }
  }
  typeTimer = setTimeout(typeEffect, isDeleting ? 60 : 90);
}

/* ── Mouse glow ── */
const handleMouseMove = (e) => {
  if (!heroRef.value) return;
  const rect = heroRef.value.getBoundingClientRect();
  mouseX.value = e.clientX - rect.left;
  mouseY.value = e.clientY - rect.top;
};

/* ── Smooth scroll helper ── */
const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

onMounted(() => {
  requestAnimationFrame(() => {
    mounted.value = true;
  });
  typeTimer = setTimeout(typeEffect, 800);
});

onUnmounted(() => {
  if (typeTimer) clearTimeout(typeTimer);
});
</script>

<style scoped>
/* ── Hero wrapper ── */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 7rem 2rem 4rem;
  overflow: hidden;
  background: linear-gradient(160deg, #F4F2EE 0%, #EDEAE4 50%, #F4F2EE 100%);
}

/* ── Mouse glow ── */
.mouse-glow {
  position: absolute;
  width: 600px;
  height: 600px;
  background: radial-gradient(
    circle closest-side,
    rgba(74, 102, 59, 0.1),
    transparent 100%
  );
  transform: translate(-50%, -50%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
  transition: opacity 0.3s ease;
}

/* ── Animated bg layer ── */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.animated-grid {
  position: absolute;
  inset: -100%;
  width: 300%;
  height: 300%;
  background-size: 44px 44px;
  background-image:
    linear-gradient(to right, rgba(30, 27, 24, 0.035) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(30, 27, 24, 0.035) 1px, transparent 1px);
  animation: grid-move 25s linear infinite;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent);
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent);
}

@keyframes grid-move {
  0% { transform: translate(0, 0); }
  100% { transform: translate(-44px, -44px); }
}

/* ── Blobs ── */
.blob {
  position: absolute;
  border-radius: 50%;
  animation: floatBlob 20s ease-in-out infinite;
}

.blob-1 {
  width: 520px;
  height: 520px;
  background: radial-gradient(circle, rgba(74, 102, 59, 0.18), transparent 70%);
  top: -8%;
  right: -4%;
}

.blob-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(181, 93, 69, 0.14), transparent 70%);
  bottom: -4%;
  left: -8%;
  animation-delay: -7s;
}

.blob-3 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(182, 145, 66, 0.12), transparent 70%);
  top: 40%;
  left: 48%;
  animation-delay: -14s;
}

@keyframes floatBlob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(28px, -36px) scale(1.06); }
  66% { transform: translate(-18px, 24px) scale(0.95); }
}

/* ── Floating symbols ── */
.floating-symbols {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.symbol {
  position: absolute;
  font-family: monospace;
  font-weight: 700;
  font-size: 1.5rem;
  color: rgba(30, 27, 24, 0.07);
  animation: floatSymbol 20s linear infinite;
}

.symbol-1 { top: 20%; left: 15%; animation-duration: 25s; }
.symbol-2 { top: 60%; right: 15%; font-size: 2rem; animation-duration: 20s; animation-direction: reverse; }
.symbol-3 { top: 15%; right: 25%; font-size: 1.8rem; animation-duration: 22s; }
.symbol-4 { top: 75%; left: 20%; font-size: 1.2rem; animation-duration: 18s; }
.symbol-5 { top: 45%; left: 40%; font-size: 1.4rem; animation-duration: 30s; animation-direction: reverse; }
.symbol-6 { top: 80%; right: 30%; font-size: 1.6rem; animation-duration: 24s; }
.symbol-7 { top: 30%; left: 5%; font-size: 1.7rem; animation-duration: 28s; animation-direction: reverse; }
.symbol-8 { top: 5%; left: 50%; font-size: 1.3rem; animation-duration: 19s; }

@keyframes floatSymbol {
  0% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-70px) rotate(180deg); }
  100% { transform: translateY(0) rotate(360deg); }
}

/* ── Layout ── */
.hero-inner {
  max-width: 1140px;
  margin: 0 auto;
  width: 100%;
  position: relative;
  z-index: 2;
}

/* ── Entrance animations ── */
.hero-text {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}
.hero-text.visible { opacity: 1; transform: translateY(0); }

.hero-visual {
  opacity: 0;
  transform: translateY(32px) scale(0.97);
  transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.18s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.18s;
}
.hero-visual.visible { opacity: 1; transform: translateY(0) scale(1); }

/* ── Badge ── */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 1rem 0.42rem 0.65rem;
  background: rgba(237, 234, 228, 0.88);
  border: 1px solid rgba(74, 102, 59, 0.22);
  border-radius: 100px;
  font-size: 0.78rem;
  font-weight: 500;
  color: #594D42;
  margin-bottom: 1.6rem;
  box-shadow: 0 2px 10px rgba(30, 27, 24, 0.07);
  backdrop-filter: blur(8px);
  animation: badgePop 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
}

@keyframes badgePop {
  from { opacity: 0; transform: scale(0.9) translateY(8px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  animation: pulse-dot 2.2s ease-in-out infinite;
  flex-shrink: 0;
}

@keyframes pulse-dot {
  0%, 100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.5); }
  50% { box-shadow: 0 0 0 7px rgba(34, 197, 94, 0); }
}

/* ── Headline ── */
.hero-name {
  font-size: clamp(2.4rem, 5.5vw, 3.8rem);
  font-weight: 800;
  color: #1E1B18;
  line-height: 1.1;
  letter-spacing: -1.5px;
  margin-bottom: 0.9rem;
}

.accent {
  background: linear-gradient(135deg, #4A663B 0%, #B55D45 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ── Typewriter row ── */
.hero-role {
  font-size: clamp(1.1rem, 2.5vw, 1.4rem);
  font-weight: 500;
  color: #594D42;
  margin-bottom: 1.2rem;
  min-height: 2.2rem;
}

.typewriter {
  color: #4A663B;
  font-weight: 600;
}

.caret {
  display: inline-block;
  color: #B55D45;
  font-weight: 700;
  animation: blink 1.1s step-end infinite;
  margin-left: 1px;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* ── Description ── */
.hero-desc {
  font-size: 1.05rem;
  color: #594D42;
  line-height: 1.75;
  max-width: 540px;
  margin-bottom: 2rem;
}

/* ── CTA Buttons ── */
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 2rem;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.78rem 1.8rem;
  background: #4A663B;
  color: #EDEAE4;
  border: none;
  border-radius: 50px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 18px rgba(74, 102, 59, 0.34);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
}

.btn-primary:hover {
  background: #3a5230;
  transform: translateY(-3px);
  box-shadow: 0 10px 32px rgba(74, 102, 59, 0.42);
  color: #EDEAE4;
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.78rem 1.8rem;
  background: rgba(30, 27, 24, 0.05);
  color: #1E1B18;
  border: 1.5px solid rgba(30, 27, 24, 0.22);
  border-radius: 50px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
}

.btn-outline:hover {
  background: #1E1B18;
  color: #EDEAE4;
  border-color: #1E1B18;
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(30, 27, 24, 0.2);
}

/* ── Social links ── */
.hero-socials {
  display: flex;
  gap: 0.75rem;
}

.hero-socials a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(30, 27, 24, 0.07);
  border: 1px solid rgba(30, 27, 24, 0.14);
  color: #594D42;
  font-size: 1.1rem;
  text-decoration: none;
  transition: all 0.25s ease;
}

.hero-socials a:hover {
  background: #4A663B;
  color: #EDEAE4;
  border-color: transparent;
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(74, 102, 59, 0.3);
}

/* ── Profile visual ── */
.profile-card-wrap {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

/* Floating chips */
.chip {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 1rem;
  background: rgba(237, 234, 228, 0.92);
  border: 1px solid rgba(74, 102, 59, 0.2);
  border-radius: 100px;
  font-size: 0.78rem;
  font-weight: 600;
  color: #4A663B;
  box-shadow: 0 4px 16px rgba(30, 27, 24, 0.1);
  backdrop-filter: blur(8px);
  z-index: 3;
  white-space: nowrap;
  animation: chipFloat 4s ease-in-out infinite;
}

.chip-top {
  top: 10px;
  right: 10px;
  animation-delay: 0s;
}

.chip-bottom {
  bottom: 10px;
  left: 10px;
  animation-delay: -2s;
  color: #22c55e;
  border-color: rgba(34, 197, 94, 0.25);
}

@keyframes chipFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

/* Profile card glass */
.profile-card-glass {
  background: rgba(237, 234, 228, 0.78);
  border: 1px solid rgba(30, 27, 24, 0.1);
  border-radius: 28px;
  padding: 2rem;
  text-align: center;
  box-shadow:
    0 8px 32px rgba(30, 27, 24, 0.1),
    0 2px 8px rgba(30, 27, 24, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  width: 100%;
  max-width: 340px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
}

.profile-card-glass:hover {
  transform: translateY(-6px) rotate(0.5deg);
  box-shadow:
    0 20px 60px rgba(74, 102, 59, 0.14),
    0 4px 16px rgba(30, 27, 24, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
}

.profile-img-ring {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  padding: 4px;
  background: linear-gradient(135deg, #4A663B, #B55D45, #B69142);
  margin: 0 auto 1.4rem;
  box-shadow: 0 8px 24px rgba(74, 102, 59, 0.28);
}

.profile-photo {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid rgba(237, 234, 228, 0.9);
}

.profile-name {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1E1B18;
  margin-bottom: 0.3rem;
}

.profile-title {
  font-size: 0.85rem;
  color: #594D42;
  margin-bottom: 1.4rem;
}

/* Stats row */
.profile-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding-top: 1.2rem;
  border-top: 1px solid rgba(30, 27, 24, 0.1);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
}

.stat-num {
  font-size: 1.3rem;
  font-weight: 800;
  color: #4A663B;
  line-height: 1;
}

.stat-label {
  font-size: 0.7rem;
  color: #594D42;
  font-weight: 500;
  white-space: nowrap;
}

.stat-divider {
  width: 1px;
  height: 36px;
  background: rgba(30, 27, 24, 0.1);
}

/* ── Scroll hint ── */
.scroll-hint {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin-top: 4rem;
  opacity: 0;
  transition: opacity 0.8s ease 1.2s;
}

.scroll-hint.visible { opacity: 1; }

.scroll-hint span {
  font-size: 0.72rem;
  color: #594D42;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.scroll-line {
  width: 1.5px;
  height: 44px;
  background: linear-gradient(to bottom, rgba(74, 102, 59, 0.6), transparent);
  animation: scrollPulse 2s ease-in-out infinite;
}

@keyframes scrollPulse {
  0%, 100% { opacity: 1; transform: scaleY(1); }
  50% { opacity: 0.4; transform: scaleY(0.6); }
}

/* ── Responsive ── */
@media (max-width: 991px) {
  .hero { padding: 6rem 1.5rem 3rem; min-height: auto; }
  .hero-name { letter-spacing: -1px; }
  .profile-card-wrap { padding: 1rem; }
  .chip-top { top: 0; right: 0; }
  .chip-bottom { bottom: 0; left: 0; }
  .scroll-hint { margin-top: 2.5rem; }
}

@media (max-width: 576px) {
  .hero-actions { flex-direction: column; }
  .btn-primary, .btn-outline { justify-content: center; width: 100%; }
  .profile-card-glass { max-width: 300px; }
  .profile-img-ring { width: 130px; height: 130px; }
}
</style>
