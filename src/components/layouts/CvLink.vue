<script setup>
import cv from "@/assets/CV_OumUssa.pdf";
import { ArrowUpRight, Download } from "@lucide/vue";
import { t } from "@/data/language";
defineProps({ preview: Boolean });
</script>

<template>
  <a v-if="preview" :href="cv" target="_blank" rel="noopener" class="action">
    {{ t("View CV", "មើល CV") }} <ArrowUpRight :size="18" />
  </a>
  <a v-else :href="cv" download="CV_OumUssa.pdf" class="action">
    <Download :size="18" /> {{ t("Download CV", "ទាញយក CV") }}
  </a>
</template>
