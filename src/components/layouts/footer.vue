<script setup>
import { t } from "@/data/language";
</script>

<template>
  <footer>
    <div class="container bottom">
      <p>© {{ new Date().getFullYear() }} Oum Ussa</p>
      <nav aria-label="Footer">
        <RouterLink to="/Home#about">{{ t("About", "អំពីខ្ញុំ") }}</RouterLink>
        <RouterLink to="/Home#projects">{{ t("Projects", "គម្រោង") }}</RouterLink>
        <RouterLink to="/Engineering">{{ t("API playground", "សាកល្បង API") }}</RouterLink>
        <RouterLink to="/Home#devops">DevOps</RouterLink>
        <RouterLink to="/Home#contact">{{ t("Contact", "ទំនាក់ទំនង") }}</RouterLink>
        <RouterLink to="/admin">Admin</RouterLink>
      </nav>
      <RouterLink to="/Home#home" aria-label="Back to home" class="circle-link"><i class="bi bi-arrow-up"></i></RouterLink>
    </div>
  </footer>
</template>

<style scoped>
footer { border-top: 1px solid var(--line); }
.bottom, nav { display: flex; align-items: center; gap: 22px; flex-wrap: wrap; }
footer .bottom { padding: 35px 0; justify-content: space-between; font-size: .93rem; }
nav a { color: var(--muted); }
nav a:hover { color: var(--blue); }
@media(max-width:860px) {
  nav { order: 2; width: 100%; gap: 14px; font-size: .86rem; }
}
</style>
