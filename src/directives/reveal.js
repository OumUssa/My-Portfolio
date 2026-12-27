let observer;

export default {
  mounted(el) {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "100px 0px" });
    el.classList.add("reveal");
    observer.observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
};
