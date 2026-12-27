<script setup>
import { computed } from "vue";
import { Server, Database, Workflow, ShieldCheck, KeyRound, Users } from "@lucide/vue";
import { t } from "@/data/language";
import node from "simple-icons/icons/nodedotjs.svg";
import typescript from "simple-icons/icons/typescript.svg";
import express from "simple-icons/icons/express.svg";
import nest from "simple-icons/icons/nestjs.svg";
import graphql from "simple-icons/icons/graphql.svg";
import postgres from "simple-icons/icons/postgresql.svg";
import mongo from "simple-icons/icons/mongodb.svg";
import mysql from "simple-icons/icons/mysql.svg";
import typeorm from "simple-icons/icons/typeorm.svg";
import prisma from "simple-icons/icons/prisma.svg";
import docker from "simple-icons/icons/docker.svg";
import linux from "simple-icons/icons/linux.svg";
import nginx from "simple-icons/icons/nginx.svg";
import actions from "simple-icons/icons/githubactions.svg";
import gitlab from "simple-icons/icons/gitlab.svg";
import authentik from "simple-icons/icons/authentik.svg";
import jwt from "simple-icons/icons/jsonwebtokens.svg";
import openid from "simple-icons/icons/openid.svg";

const groups = computed(() => [
  [t("Backend", "ផ្នែក Backend"), Server, [
    ["Node.js", node, "#62bb51"], ["TypeScript", typescript, "#478edd"],
    ["Express.js", express], ["NestJS", nest, "#f33c66"], ["GraphQL", graphql, "#ee58bf"],
  ]],
  [t("Databases", "មូលដ្ឋានទិន្នន័យ"), Database, [
    ["PostgreSQL", postgres, "#609bd8"], ["MongoDB", mongo, "#52b449"], ["MySQL", mysql, "#4aa4cd"],
    ["TypeORM", typeorm, "#fc7649"], ["Prisma", prisma],
  ]],
  ["DevOps", Workflow, [
    ["Docker", docker, "#349ffc"], ["Linux", linux, "#ebb329"], ["NGINX", nginx, "#0bb662"],
    ["GitHub Actions", actions, "#499dfb"], ["GitLab CI/CD", gitlab, "#ff783a", true],
  ]],
  [t("Security", "សុវត្ថិភាព"), ShieldCheck, [
    ["OAuth 2.0", KeyRound], ["JWT", jwt, "#ed63ad"], ["RBAC", Users],
    ["Authentik", authentik, "#fd8d47"], ["OpenID Connect", openid, "#fda73f"],
  ]],
]);
</script>

<template>
  <section id="skills" class="block-section">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="section-tag">{{ t("Toolbox", "ឧបករណ៍") }}</span>
        <h2 class="section-title">{{ t("Technical skills", "ជំនាញបច្ចេកទេស") }}</h2>
      </div>
      <div class="cards">
        <article v-for="[name, icon, skills] in groups" :key="name" v-reveal>
          <h3><component :is="icon" :size="23" />{{ name }}</h3>
          <div v-for="[label, logo, color, learning] in skills" :key="label" class="skill">
            <i v-if="typeof logo === 'string'" :style="{ maskImage: 'url(' + JSON.stringify(logo) + ')', backgroundColor: color }"></i>
            <component v-else :is="logo" :size="21" />
            {{ label }}
            <span v-if="learning">{{ t("Learning", "កំពុងរៀន") }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
#skills { background: var(--wash); }
.cards { display: grid; grid-template-columns: repeat(4,1fr); gap: 18px; }
article { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: clamp(17px,1.6vw,26px); transition: box-shadow .3s,border-color .3s; }
article:hover { border-color: var(--blue); box-shadow: 0 0 30px #10b98112; }
h3, .skill { display: flex; gap: 12px; align-items: center; }
article h3 { font-size: 1.4rem; padding-bottom: 18px; margin-bottom: 12px; border-bottom: 1px solid var(--line); }
h3 svg { color: var(--blue); }
.skill { min-height: 48px; font-size: .94rem; }
.skill i, .skill svg { transition: transform .22s; flex: none; }
.skill i { width: 21px; height: 21px; background: currentColor; mask: center/contain no-repeat; }
.skill:hover :is(i,svg) { transform: scale(1.2) rotate(-6deg); }
.skill span { font-size: .69rem; background: color-mix(in srgb,var(--cyan) 9%,transparent); color: var(--cyan); margin-left: auto; border-radius: 5px; padding: 2px 6px; }
@media(max-width: 1170px) { .cards { grid-template-columns: 1fr 1fr; } }
@media(max-width: 620px) { .cards { grid-template-columns: 1fr; } }
</style>
