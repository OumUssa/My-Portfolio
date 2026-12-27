<template>
  <div class="page">
    <BannerSection />
    <AboutSection />
    <ProjectsSection />
    <DevOpsSection />
    <ContactSection />
    <Footer />
  </div>
</template>

<script setup>
import BannerSection from "../Bases/BannerSection.vue";
import ProjectsSection from "../Bases/ProjectsSection.vue";
import AboutSection from "../Bases/AboutSection.vue";
import DevOpsSection from "../Bases/DevOpsSection.vue";
import ContactSection from "../Bases/ContactSection.vue";
import Footer from "../layouts/footer.vue";
</script>
