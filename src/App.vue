<script setup>
import Header from "@/components/layouts/Header.vue";
import { useRoute } from "vue-router";
import { useThemeStore } from "@/stores/theme";
import ToastContainer from "@/components/layouts/ToastContainer.vue";
import { onMounted } from "vue";

const route = useRoute();
const themeStore = useThemeStore();

onMounted(() => {
  themeStore.initTheme();
});
</script>

<template>
  <div id="app">
    <Header v-if="route.name !== 'Admin' && route.name !== 'Login'" />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="route.fullPath" />
        </transition>
      </router-view>
    </main>
    <ToastContainer />
  </div>
</template>

<style>

*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px;
}

:root,
[data-bs-theme="light"] {
  --page-bg: #F4F2EE;
  --card-surface: #EDEAE4;
  --primary-ink: #1E1B18;
  --border-ink: #1E1B18;
  --secondary-text: #594D42;
  --primary-accent: #4A663B;
  --primary-accent-text: #EDEAE4;
  --secondary-accent: #B55D45;

  --bg-color: var(--page-bg);
  --bs-body-bg: var(--page-bg);
  --text-color: var(--primary-ink);
}

[data-bs-theme="dark"] {
  --bg-color: #0f172a;
  --text-color: #f8fafc;
}

body {
  font-family:
    "Inter",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Helvetica,
    Arial,
    sans-serif;
  color: var(--text-color);
  background: var(--bg-color);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a {
  text-decoration: none;
}

img {
  max-width: 100%;
  display: block;
}

/* Route-switch transition */
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }
}

/* Scroll-reveal animation (see src/directives/reveal.js) */
.reveal {
  opacity: 0;
  transform: translateY(28px) scale(0.98);
  transition:
    opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

/* Shared section-tag / section-title accent, used across every page section */
.section-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.section-tag::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4A663B, #B55D45);
  box-shadow: 0 0 0 4px rgba(74, 102, 59, 0.14);
  flex-shrink: 0;
}

.section-head .section-title::after {
  content: "";
  display: block;
  width: 48px;
  height: 3px;
  margin: 0.9rem auto 0;
  border-radius: 4px;
  background: linear-gradient(135deg, #4A663B, #B55D45);
}

/* ═══════════════════════════════════════════════════════════
   LIGHT MODE — Premium Earthy Portfolio Style
   Cards: rounded (16px), warm shadows, no flat 1px borders
   Buttons: rounded pill (50px), glowing accent
   ═══════════════════════════════════════════════════════════ */

/* Section Backgrounds */
:root:not([data-bs-theme="dark"]) .hero,
:root:not([data-bs-theme="dark"]) .projects,
:root:not([data-bs-theme="dark"]) .services,
:root:not([data-bs-theme="dark"]) .achievements,
:root:not([data-bs-theme="dark"]) .certificates,
:root:not([data-bs-theme="dark"]) .contact,
:root:not([data-bs-theme="dark"]) .profile,
:root:not([data-bs-theme="dark"]) .about-hero,
:root:not([data-bs-theme="dark"]) .skills,
:root:not([data-bs-theme="dark"]) .timeline-section,
:root:not([data-bs-theme="dark"]) .detail-page,
:root:not([data-bs-theme="dark"]) .detail-section {
  background: var(--page-bg) !important;
}

/* Premium Rounded Cards with warm shadows */
:root:not([data-bs-theme="dark"]) .card,
:root:not([data-bs-theme="dark"]) .course-card,
:root:not([data-bs-theme="dark"]) .scholarship-meta,
:root:not([data-bs-theme="dark"]) .code-card,
:root:not([data-bs-theme="dark"]) .float-card,
:root:not([data-bs-theme="dark"]) .bg-white,
:root:not([data-bs-theme="dark"]) .info-card,
:root:not([data-bs-theme="dark"]) .contact-form,
:root:not([data-bs-theme="dark"]) .project-detail,
:root:not([data-bs-theme="dark"]) .profile-card,
:root:not([data-bs-theme="dark"]) .skill-item,
:root:not([data-bs-theme="dark"]) .timeline-col,
:root:not([data-bs-theme="dark"]) .project-info,
:root:not([data-bs-theme="dark"]) .meta-card,
:root:not([data-bs-theme="dark"]) .media-frame,
:root:not([data-bs-theme="dark"]) .matrix-card {
  background: var(--card-surface) !important;
  border: 1px solid rgba(30, 27, 24, 0.09) !important;
  border-radius: 18px !important;
  box-shadow: 0 4px 24px rgba(30, 27, 24, 0.07) !important;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

:root:not([data-bs-theme="dark"]) .card:hover,
:root:not([data-bs-theme="dark"]) .course-card:hover,
:root:not([data-bs-theme="dark"]) .skill-item:hover,
:root:not([data-bs-theme="dark"]) .profile-card:hover {
  transform: translateY(-6px) !important;
  box-shadow: 0 16px 40px rgba(74, 102, 59, 0.14) !important;
  border-color: rgba(74, 102, 59, 0.25) !important;
}

/* Light Mode Headings & Titles */
:root:not([data-bs-theme="dark"]) .hero-name,
:root:not([data-bs-theme="dark"]) .section-title,
:root:not([data-bs-theme="dark"]) .card-title,
:root:not([data-bs-theme="dark"]) .card h3,
:root:not([data-bs-theme="dark"]) .course-card h4,
:root:not([data-bs-theme="dark"]) .text-dark,
:root:not([data-bs-theme="dark"]) h1,
:root:not([data-bs-theme="dark"]) h2,
:root:not([data-bs-theme="dark"]) h3,
:root:not([data-bs-theme="dark"]) .info-item h4,
:root:not([data-bs-theme="dark"]) .about-heading,
:root:not([data-bs-theme="dark"]) .info-val,
:root:not([data-bs-theme="dark"]) .skill-name,
:root:not([data-bs-theme="dark"]) .timeline-title,
:root:not([data-bs-theme="dark"]) .timeline-content h4,
:root:not([data-bs-theme="dark"]) .project-title,
:root:not([data-bs-theme="dark"]) .meta-value {
  color: var(--primary-ink) !important;
}

/* Light Mode Descriptions & Muted Text */
:root:not([data-bs-theme="dark"]) .hero-role,
:root:not([data-bs-theme="dark"]) .hero-desc,
:root:not([data-bs-theme="dark"]) .card-desc,
:root:not([data-bs-theme="dark"]) .section-desc,
:root:not([data-bs-theme="dark"]) .card p,
:root:not([data-bs-theme="dark"]) p,
:root:not([data-bs-theme="dark"]) .info-item p,
:root:not([data-bs-theme="dark"]) .about-sub,
:root:not([data-bs-theme="dark"]) .bio,
:root:not([data-bs-theme="dark"]) .info-label,
:root:not([data-bs-theme="dark"]) .timeline-desc,
:root:not([data-bs-theme="dark"]) .project-desc,
:root:not([data-bs-theme="dark"]) .meta-label,
:root:not([data-bs-theme="dark"]) .meta-item {
  color: var(--secondary-text) !important;
}

/* Primary Pill Buttons */
:root:not([data-bs-theme="dark"]) .btn-primary,
:root:not([data-bs-theme="dark"]) .submit-btn,
:root:not([data-bs-theme="dark"]) .cta-btn,
:root:not([data-bs-theme="dark"]) .primary-link {
  background: var(--primary-accent) !important;
  color: var(--primary-accent-text) !important;
  border: none !important;
  border-radius: 50px !important;
  box-shadow: 0 4px 16px rgba(74, 102, 59, 0.32) !important;
  font-weight: 600 !important;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

:root:not([data-bs-theme="dark"]) .btn-primary:hover,
:root:not([data-bs-theme="dark"]) .submit-btn:hover:not(:disabled),
:root:not([data-bs-theme="dark"]) .cta-btn:hover,
:root:not([data-bs-theme="dark"]) .primary-link:hover {
  background: #3a5230 !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 28px rgba(74, 102, 59, 0.42) !important;
}

/* Outline / Secondary Pill Buttons */
:root:not([data-bs-theme="dark"]) .btn-outline,
:root:not([data-bs-theme="dark"]) .github-link {
  background: rgba(30, 27, 24, 0.04) !important;
  color: var(--primary-ink) !important;
  border: 1.5px solid rgba(30, 27, 24, 0.22) !important;
  border-radius: 50px !important;
  box-shadow: none !important;
  font-weight: 500 !important;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

:root:not([data-bs-theme="dark"]) .btn-outline:hover,
:root:not([data-bs-theme="dark"]) .github-link:hover {
  background: var(--primary-ink) !important;
  color: var(--card-surface) !important;
  border-color: var(--primary-ink) !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 6px 20px rgba(30, 27, 24, 0.18) !important;
}

/* Filter Buttons (project filters) */
:root:not([data-bs-theme="dark"]) .filter-btn {
  background: rgba(30, 27, 24, 0.05) !important;
  color: var(--secondary-text) !important;
  border: 1px solid rgba(30, 27, 24, 0.14) !important;
  border-radius: 50px !important;
  box-shadow: none !important;
  font-weight: 500 !important;
  transition: all 0.25s ease !important;
}

:root:not([data-bs-theme="dark"]) .filter-btn:hover {
  background: rgba(74, 102, 59, 0.1) !important;
  color: var(--primary-accent) !important;
  border-color: rgba(74, 102, 59, 0.3) !important;
}

:root:not([data-bs-theme="dark"]) .filter-btn.active {
  background: var(--primary-accent) !important;
  color: var(--primary-accent-text) !important;
  border-color: transparent !important;
  box-shadow: 0 4px 14px rgba(74, 102, 59, 0.3) !important;
}

/* Hero Badge */
:root:not([data-bs-theme="dark"]) .hero-badge {
  background: rgba(237, 234, 228, 0.9) !important;
  color: var(--primary-ink) !important;
  border: 1px solid rgba(30, 27, 24, 0.14) !important;
  border-radius: 100px !important;
  box-shadow: 0 2px 8px rgba(30, 27, 24, 0.07) !important;
  backdrop-filter: blur(8px) !important;
  transition: all 0.25s ease !important;
}

/* Card Actions */
:root:not([data-bs-theme="dark"]) .card-action {
  background: rgba(74, 102, 59, 0.08) !important;
  color: var(--primary-accent) !important;
  border: 1px solid rgba(74, 102, 59, 0.2) !important;
  border-radius: 10px !important;
  box-shadow: none !important;
  transition: all 0.25s ease !important;
}

:root:not([data-bs-theme="dark"]) .card-action:hover {
  background: var(--primary-accent) !important;
  color: var(--primary-accent-text) !important;
  border-color: transparent !important;
  box-shadow: 0 4px 14px rgba(74, 102, 59, 0.3) !important;
}

:root:not([data-bs-theme="dark"]) .card-btn {
  background: transparent !important;
  color: var(--primary-accent) !important;
  border: 1.5px solid rgba(74, 102, 59, 0.4) !important;
  border-radius: 50px !important;
  font-weight: 600 !important;
  transition: all 0.25s ease !important;
}

:root:not([data-bs-theme="dark"]) .card-btn:hover {
  background: var(--primary-accent) !important;
  color: var(--primary-accent-text) !important;
  border-color: transparent !important;
  box-shadow: 0 4px 14px rgba(74, 102, 59, 0.3) !important;
}

/* Tags & Badges: pill style */
:root:not([data-bs-theme="dark"]) .stack-tag,
:root:not([data-bs-theme="dark"]) .custom-tag {
  background: rgba(74, 102, 59, 0.08) !important;
  border: 1px solid rgba(74, 102, 59, 0.2) !important;
  color: var(--primary-accent) !important;
  border-radius: 100px !important;
}

:root:not([data-bs-theme="dark"]) .role,
:root:not([data-bs-theme="dark"]) .skill-icon,
:root:not([data-bs-theme="dark"]) .card-icon {
  background: rgba(74, 102, 59, 0.1) !important;
  border: 1px solid rgba(74, 102, 59, 0.15) !important;
  color: var(--primary-accent) !important;
}

/* Light Mode Form Fields */
:root:not([data-bs-theme="dark"]) .form-group input,
:root:not([data-bs-theme="dark"]) .form-group textarea,
:root:not([data-bs-theme="dark"]) .field input,
:root:not([data-bs-theme="dark"]) .field textarea,
:root:not([data-bs-theme="dark"]) .search-field input {
  background: var(--card-surface) !important;
  border: 1.5px solid rgba(30, 27, 24, 0.18) !important;
  color: var(--primary-ink) !important;
  border-radius: 12px !important;
  box-shadow: none !important;
  transition: border-color 0.25s ease, box-shadow 0.25s ease !important;
}

:root:not([data-bs-theme="dark"]) .form-group input:focus,
:root:not([data-bs-theme="dark"]) .form-group textarea:focus,
:root:not([data-bs-theme="dark"]) .field input:focus,
:root:not([data-bs-theme="dark"]) .field textarea:focus,
:root:not([data-bs-theme="dark"]) .search-field input:focus {
  border-color: var(--primary-accent) !important;
  box-shadow: 0 0 0 3px rgba(74, 102, 59, 0.14) !important;
  outline: none !important;
}

/* Section accent dots & underlines */
:root:not([data-bs-theme="dark"]) .section-tag {
  color: var(--primary-accent) !important;
  font-weight: 600 !important;
  text-transform: uppercase !important;
  letter-spacing: 0.08em !important;
  font-size: 0.75rem !important;
}

:root:not([data-bs-theme="dark"]) .section-tag::before {
  background: var(--secondary-accent) !important;
  box-shadow: 0 0 0 3px rgba(181, 93, 69, 0.15) !important;
  border: none !important;
}

:root:not([data-bs-theme="dark"]) .section-head .section-title::after {
  background: linear-gradient(135deg, var(--primary-accent), var(--secondary-accent)) !important;
  height: 3px !important;
  border-radius: 4px !important;
}

/* Navbar — glassmorphism on scroll */
:root:not([data-bs-theme="dark"]) .navbar {
  background: rgba(244, 242, 238, 0.6) !important;
  backdrop-filter: blur(16px) !important;
  -webkit-backdrop-filter: blur(16px) !important;
  border-bottom: 1px solid rgba(30, 27, 24, 0.08) !important;
  box-shadow: none !important;
}

:root:not([data-bs-theme="dark"]) .navbar.scrolled {
  background: rgba(244, 242, 238, 0.92) !important;
  border-bottom: 1px solid rgba(30, 27, 24, 0.12) !important;
  backdrop-filter: blur(24px) !important;
  -webkit-backdrop-filter: blur(24px) !important;
  box-shadow: 0 4px 20px rgba(30, 27, 24, 0.07) !important;
}

:root:not([data-bs-theme="dark"]) .logo {
  color: var(--primary-ink) !important;
  font-weight: 700 !important;
}

:root:not([data-bs-theme="dark"]) .logo-accent {
  color: var(--secondary-accent) !important;
}

:root:not([data-bs-theme="dark"]) .nav-link {
  color: var(--secondary-text) !important;
  border-radius: 8px !important;
  transition: color 0.2s ease, background 0.2s ease !important;
}

:root:not([data-bs-theme="dark"]) .nav-link:hover {
  color: var(--primary-accent) !important;
  background: rgba(74, 102, 59, 0.08) !important;
  border: none !important;
}

:root:not([data-bs-theme="dark"]) .nav-link.active {
  color: var(--primary-accent) !important;
  background: rgba(74, 102, 59, 0.1) !important;
  font-weight: 600 !important;
  border: none !important;
}

:root:not([data-bs-theme="dark"]) .menu-toggle span {
  background: var(--primary-ink) !important;
}

@media (max-width: 768px) {
  :root:not([data-bs-theme="dark"]) .nav-links {
    background: rgba(237, 234, 228, 0.97) !important;
    border-left: none !important;
    box-shadow: -8px 0 32px rgba(30, 27, 24, 0.12) !important;
    backdrop-filter: blur(20px) !important;
  }
}

/* Portfolio editorial theme — overrides second block */
:root:not([data-bs-theme="dark"]) body {
  color: var(--primary-ink);
  background: var(--page-bg);
}

:root:not([data-bs-theme="dark"]) .hero {
  min-height: 100vh;
  padding-top: 8rem;
  padding-bottom: 5rem;
}

:root:not([data-bs-theme="dark"]) .hero-bg {
  display: block !important;
}

:root:not([data-bs-theme="dark"]) .mouse-glow {
  display: none !important;
}

:root:not([data-bs-theme="dark"]) .accent,
:root:not([data-bs-theme="dark"]) .typewriter,
:root:not([data-bs-theme="dark"]) .caret {
  background: linear-gradient(135deg, var(--primary-accent), var(--secondary-accent)) !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  background-clip: text !important;
}

:root:not([data-bs-theme="dark"]) .card,
:root:not([data-bs-theme="dark"]) .course-card,
:root:not([data-bs-theme="dark"]) .profile-card,
:root:not([data-bs-theme="dark"]) .timeline-col,
:root:not([data-bs-theme="dark"]) .skill-item,
:root:not([data-bs-theme="dark"]) .info-card,
:root:not([data-bs-theme="dark"]) .contact-form,
:root:not([data-bs-theme="dark"]) .tech-group,
:root:not([data-bs-theme="dark"]) .hero .border.bg-white {
  background: var(--card-surface) !important;
}

:root:not([data-bs-theme="dark"]) .btn-primary,
:root:not([data-bs-theme="dark"]) .cta-btn,
:root:not([data-bs-theme="dark"]) .filter-btn.active,
:root:not([data-bs-theme="dark"]) .tech-group-label {
  background: var(--primary-accent) !important;
  color: var(--primary-accent-text) !important;
  border: none !important;
}

:root:not([data-bs-theme="dark"]) .btn-primary:hover,
:root:not([data-bs-theme="dark"]) .cta-btn:hover {
  background: #3a5230 !important;
  border-color: transparent !important;
}

:root:not([data-bs-theme="dark"]) .btn-outline,
:root:not([data-bs-theme="dark"]) .filter-btn,
:root:not([data-bs-theme="dark"]) .card-btn,
:root:not([data-bs-theme="dark"]) .stack-tag,
:root:not([data-bs-theme="dark"]) .tech-item {
  background: transparent !important;
  color: var(--primary-ink) !important;
  border: 1.5px solid rgba(30, 27, 24, 0.2) !important;
}

:root:not([data-bs-theme="dark"]) .btn-outline:hover,
:root:not([data-bs-theme="dark"]) .filter-btn:hover,
:root:not([data-bs-theme="dark"]) .card-btn:hover,
:root:not([data-bs-theme="dark"]) .tech-item:hover {
  background: var(--primary-accent) !important;
  color: var(--primary-accent-text) !important;
  border-color: transparent !important;
}

:root:not([data-bs-theme="dark"]) .tag {
  background: rgba(181, 93, 69, 0.1) !important;
  color: var(--secondary-accent) !important;
  border: 1px solid rgba(181, 93, 69, 0.25) !important;
  border-radius: 100px !important;
}

:root:not([data-bs-theme="dark"]) .search-field input,
:root:not([data-bs-theme="dark"]) .form-group input,
:root:not([data-bs-theme="dark"]) .form-group textarea {
  background: var(--card-surface) !important;
  color: var(--primary-ink) !important;
  border: 1.5px solid rgba(30, 27, 24, 0.18) !important;
  border-radius: 12px !important;
  box-shadow: none !important;
}

/* Tech Matrix */
:root:not([data-bs-theme="dark"]) .tech-matrix,
:root:not([data-bs-theme="dark"]) .tech-matrix-section {
  background: var(--page-bg) !important;
  border: 1px solid rgba(30, 27, 24, 0.1) !important;
  border-radius: 20px !important;
  box-shadow: 0 4px 24px rgba(30, 27, 24, 0.06) !important;
}

:root:not([data-bs-theme="dark"]) .matrix-col {
  border-color: rgba(30, 27, 24, 0.1) !important;
}

@media (max-width: 768px) {
  :root:not([data-bs-theme="dark"]) .hero {
    min-height: auto;
    padding-top: 7rem;
  }
}

@media (max-width: 576px) {
  :root:not([data-bs-theme="dark"]) .projects .grid,
  :root:not([data-bs-theme="dark"]) .tech-matrix-grid {
    grid-template-columns: 1fr;
  }
}

[data-bs-theme="dark"] .hero,
[data-bs-theme="dark"] .projects,
[data-bs-theme="dark"] .services,
[data-bs-theme="dark"] .achievements,
[data-bs-theme="dark"] .certificates,
[data-bs-theme="dark"] .contact,
[data-bs-theme="dark"] .about-hero,
[data-bs-theme="dark"] .skills,
[data-bs-theme="dark"] .timeline-section,
[data-bs-theme="dark"] .detail-page,
[data-bs-theme="dark"] .detail-section {
  background: var(--bg-color) !important;
}

[data-bs-theme="dark"] .services,
[data-bs-theme="dark"] .contact,
[data-bs-theme="dark"] .profile {
  background: #0f172a !important; 
}

[data-bs-theme="dark"] .card,
[data-bs-theme="dark"] .course-card,
[data-bs-theme="dark"] .scholarship-meta,
[data-bs-theme="dark"] .code-card,
[data-bs-theme="dark"] .float-card,
[data-bs-theme="dark"] .bg-white,
[data-bs-theme="dark"] .info-card,
[data-bs-theme="dark"] .contact-form,
[data-bs-theme="dark"] .project-detail,
[data-bs-theme="dark"] .profile-card,
[data-bs-theme="dark"] .skill-item,
[data-bs-theme="dark"] .skill-icon,
[data-bs-theme="dark"] .timeline-col,
[data-bs-theme="dark"] .project-info,
[data-bs-theme="dark"] .meta-card,
[data-bs-theme="dark"] .media-frame {
  background: #1e293b !important;
  border-color: #334155 !important;
}

[data-bs-theme="dark"] .hero-name,
[data-bs-theme="dark"] .section-title,
[data-bs-theme="dark"] .card-title,
[data-bs-theme="dark"] .card h3,
[data-bs-theme="dark"] .course-card h4,
[data-bs-theme="dark"] .text-dark,
[data-bs-theme="dark"] h1,
[data-bs-theme="dark"] h2,
[data-bs-theme="dark"] h3,
[data-bs-theme="dark"] .info-item h4,
[data-bs-theme="dark"] .about-heading,
[data-bs-theme="dark"] .info-val,
[data-bs-theme="dark"] .skill-name,
[data-bs-theme="dark"] .timeline-title,
[data-bs-theme="dark"] .timeline-content h4,
[data-bs-theme="dark"] .project-title,
[data-bs-theme="dark"] .meta-value {
  color: #f8fafc !important;
}

[data-bs-theme="dark"] .hero-role,
[data-bs-theme="dark"] .hero-desc,
[data-bs-theme="dark"] .card-desc,
[data-bs-theme="dark"] .section-desc,
[data-bs-theme="dark"] .card p,
[data-bs-theme="dark"] p,
[data-bs-theme="dark"] .info-item p,
[data-bs-theme="dark"] .about-sub,
[data-bs-theme="dark"] .bio,
[data-bs-theme="dark"] .info-label,
[data-bs-theme="dark"] .timeline-desc,
[data-bs-theme="dark"] .project-desc,
[data-bs-theme="dark"] .meta-label,
[data-bs-theme="dark"] .meta-item {
  color: #94a3b8 !important;
}

[data-bs-theme="dark"] .hero-badge,
[data-bs-theme="dark"] .btn-outline,
[data-bs-theme="dark"] .filter-btn,
[data-bs-theme="dark"] .github-link {
  background: #1e293b !important;
  color: #cbd5e1 !important;
  border-color: #334155 !important;
}

[data-bs-theme="dark"] .github-link:hover {
  background: #334155 !important;
  border-color: #475569 !important;
  color: #f8fafc !important;
}

[data-bs-theme="dark"] .stack-tag,
[data-bs-theme="dark"] .custom-tag,
[data-bs-theme="dark"] .admin-avatar {
  background: #1e293b !important;
  border-color: #334155 !important;
}

[data-bs-theme="dark"] .form-group input,
[data-bs-theme="dark"] .form-group textarea {
  background: #0f172a !important;
  border-color: #334155 !important;
  color: #f8fafc !important;
}

[data-bs-theme="dark"] .form-group input:focus,
[data-bs-theme="dark"] .form-group textarea:focus {
  border-color: #6366f1 !important;
}

[data-bs-theme="dark"] .filter-btn.active {
  background: #6366f1 !important;
  color: #fff !important;
  border-color: transparent !important;
}

[data-bs-theme="dark"] .card-action {
  background: #1e293b !important;
  color: #f8fafc !important;
}

[data-bs-theme="dark"] .card-action:hover {
  background: #6366f1 !important;
  color: #fff !important;
}

[data-bs-theme="dark"] .footer {
  background: #0b1120 !important;
  border-top-color: #1e293b !important;
}

[data-bs-theme="dark"] .search-field input {
  background: #1e293b !important;
  border-color: #334155 !important;
  color: #f8fafc !important;
}

[data-bs-theme="dark"] .search-field input::placeholder {
  color: #64748b !important;
}

[data-bs-theme="dark"] .search-clear:hover {
  background: #334155 !important;
  color: #f8fafc !important;
}

[data-bs-theme="dark"] .skeleton-block {
  background: #334155 !important;
}

[data-bs-theme="dark"] .skeleton-block::after {
  background: linear-gradient(
    90deg,
    transparent,
    rgba(148, 163, 184, 0.25),
    transparent
  ) !important;
}

[data-bs-theme="dark"] .info-item:hover {
  background: #334155 !important;
}

[data-bs-theme="dark"] .skill-item:hover {
  border-color: #6366f1 !important;
}

[data-bs-theme="dark"] .timeline-wrap {
  border-left-color: #334155 !important;
}

[data-bs-theme="dark"] .timeline-dot {
  border-color: #1e293b !important;
}

[data-bs-theme="dark"] .note-card {
  background: rgba(249, 115, 22, 0.1) !important;
  border-color: rgba(249, 115, 22, 0.2) !important;
}

[data-bs-theme="dark"] .note-card p {
  color: #fdba74 !important;
}

/* Header dark-mode overrides (moved here from Header.vue's scoped style,
   which couldn't express :global(sel) + descendant reliably) */
[data-bs-theme="dark"] .navbar {
  background: transparent;
  border-bottom-color: transparent;
}
[data-bs-theme="dark"] .navbar.scrolled {
  background: rgba(15, 23, 42, 0.95);
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.2);
  border-bottom-color: rgba(255, 255, 255, 0.08);
}
[data-bs-theme="dark"] .logo {
  color: #f8fafc;
}
[data-bs-theme="dark"] .nav-link {
  color: #94a3b8;
}
[data-bs-theme="dark"] .nav-link:hover {
  color: #f8fafc;
  background: rgba(99, 102, 241, 0.15);
}
[data-bs-theme="dark"] .nav-link.active {
  background: rgba(99, 102, 241, 0.2);
}
[data-bs-theme="dark"] .menu-toggle span {
  background: #f8fafc;
}
@media (max-width: 768px) {
  [data-bs-theme="dark"] .nav-links {
    background: #0f172a;
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
  }
}

</style>
