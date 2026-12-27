import Home from "@/components/pages/Home.vue";
import { createRouter, createWebHistory } from "vue-router";

import { scrollToSection, stopScrolling } from "./scroll";

// Note: App.vue is the root app shell (mounted once in main.js) and must never
// also be used as a route `component` — doing so instantiates it a second
// time per page (duplicate Header, duplicate global listeners/animations).
// Routes here are intentionally flat; only "/Home" relies on the "/" redirect.
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      name: "Login",
      component: () => import("@/components/pages/Login.vue"),
    },
    {
      path: "/admin",
      name: "Admin",
      component: () => import("@/components/pages/Admin.vue"),
      meta: { requiresAdmin: true },
    },
    {
      path: "/",
      redirect: "/Home",
    },
    {
      path: "/Home",
      name: "Home",
      component: Home,
    },
    {
      path: "/Engineering",
      name: "Engineering",
      component: () => import("@/components/pages/Engineering.vue"),
    },
    {
      path: "/About-Me",
      component: () => import("@/components/pages/AboutMe.vue"),
      name: "About-Me",
    },
    {
      path: "/detail/:id",
      component: () => import("@/components/pages/detail.vue"),
      name: "detail",
      props: true,
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    stopScrolling();
    if (savedPosition) return savedPosition;
    const target = to.hash && document.getElementById(to.hash.slice(1));
    if (!target) return { top: 0 };

    const header = document.querySelector(".site-header")?.offsetHeight || 0;
    const top = target.getBoundingClientRect().top + window.scrollY - header;
    if (to.path !== from.path) return { top, behavior: "instant" };
    return scrollToSection(top);
  },
});

// Simple auth/admin guard:
router.beforeEach(async (to, from, next) => {
  const requiresAdmin = to.matched.some((r) => r.meta && r.meta.requiresAdmin);
  const requiresAuth = to.matched.some((r) => r.meta && r.meta.requiresAuth);
  const token = localStorage.getItem("token");
  let isAuthenticated = !!token;

  if (isAuthenticated && (requiresAdmin || requiresAuth)) {
    try {
      // Decode JWT payload (middle part of the token)
      const payloadBase64 = token.split('.')[1];
      const decodedJson = atob(payloadBase64);
      const decoded = JSON.parse(decodedJson);
      
      const exp = decoded.exp;
      const currentTime = Math.floor(Date.now() / 1000);
      
      // If token is expired, remove it
      if (exp && exp < currentTime) {
        isAuthenticated = false;
        localStorage.removeItem("token");
      }
    } catch (e) {
      isAuthenticated = false;
      localStorage.removeItem("token");
    }
  }

  if (requiresAdmin) {
    if (!isAuthenticated)
      return next("/");
    return next();
  }

  if (requiresAuth && !isAuthenticated) {
    return next("/");
  }

  next();
});

export default router;
