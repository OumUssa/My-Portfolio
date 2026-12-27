import { defineStore } from "pinia";
import { fetchProjects } from "@/data/projectsApi";
import { portfolioProject, galleryProject } from "@/data/showcase";

export const useProjectsStore = defineStore("projects", {
  state: () => ({
    records: [],
    loading: false,
    failed: false,
    search: "",
    filter: "",
    layout: "grid",
  }),
  getters: {
    projects: state => [portfolioProject(), ...state.records.map(galleryProject)],
    technologies: state => [...new Set(state.projects.flatMap(item => item.tags))].sort(),
    results(state) {
      const query = state.search.trim().toLowerCase();
      return state.projects.filter(item =>
        (!state.filter || item.tags.includes(state.filter)) &&
        [item.title, item.desc, ...item.tags, ...item.categories].join(" ").toLowerCase().includes(query)
      );
    },
  },
  actions: {
    async load() {
      if (this.loading) return;
      this.loading = true;
      this.failed = false;
      try {
        this.records = await fetchProjects(AbortSignal.timeout(30000));
        if (!this.technologies.includes(this.filter)) this.filter = "";
      } catch {
        this.failed = true;
      } finally {
        this.loading = false;
      }
    },
  },
});
