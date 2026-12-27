import { ref, watch } from "vue";

export const khmer = ref(localStorage.getItem("language") === "km");
export const t = (en, km) => khmer.value ? km : en;

watch(khmer, () => {
  document.documentElement.lang = t("en", "km");
  localStorage.setItem("language", document.documentElement.lang);
}, { immediate: true });

export const navigation = [
  ["home", "Home", "ទំព័រដើម"],
  ["about", "About", "អំពីខ្ញុំ"],
  ["skills", "Skills", "ជំនាញ"],
  ["experience", "Experience", "បទពិសោធន៍"],
  ["projects", "Projects", "គម្រោង"],
  ["devops", "DevOps", "DevOps"],
];
