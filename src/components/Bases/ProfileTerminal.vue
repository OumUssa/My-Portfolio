<script setup>
import { computed, ref, nextTick } from "vue";
import { Check, Terminal, Maximize2, Minimize2 } from "@lucide/vue";
import { t } from "@/data/language";

const skills = {
  backend: "Node.js, TypeScript",
  database: "PostgreSQL, MongoDB",
  devops: "Docker, Linux, NGINX",
  location: "Phnom Penh, Cambodia",
};
const statuses = ["Portfolio running", "Backend running", "Database connected"];
const examples = ["whoami", "cat skills.json", "docker ps"];
const history = ref([...examples]);
const command = ref("");
const screen = ref(null);
const input = ref(null);
const windowEl = ref(null);
const enlarged = ref(false);
const help = computed(() => [...examples, "help", "clear", "reset"].join("  ·  "));

async function run() {
  const line = command.value.trim().toLowerCase();
  if (!line) return;
  command.value = "";
  if (line === "clear") history.value = [];
  else if (line === "reset") history.value = [...examples];
  else history.value = [...history.value.slice(-19), line];
  await nextTick();
  screen.value.scrollTop = screen.value.scrollHeight;
}

function toggleSize() {
  if (enlarged.value) windowEl.value.hidePopover();
  else windowEl.value.showPopover();
  input.value.focus({ preventScroll: true });
}
</script>

<template>
  <div class="terminal-slot">
    <div class="terminal" ref="windowEl" popover="auto" @toggle="enlarged = $event.newState === 'open'">
      <div class="toolbar">
        <span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="title"><Terminal :size="16" /> ussa@portfolio:~</span>
        <button @click="toggleSize" :aria-label="enlarged ? 'Restore terminal' : 'Expand terminal'">
          <component :is="enlarged ? Minimize2 : Maximize2" :size="16" />
        </button>
      </div>
      <div ref="screen" class="screen" @click="!$event.view?.getSelection()?.toString() && input.focus({ preventScroll: true })">
        <div v-for="(line, i) in history" :key="i" class="entry">
          <div class="cmd"><b>$</b>{{ line }}<small v-if="line === 'docker ps'"> # demo</small></div>
          <div v-if="line === 'whoami'">Oum Ussa</div>
          <template v-else-if="line === 'cat skills.json'">
            <div>{</div>
            <div v-for="(value, key, j) in skills" :key="key" class="json">
              <span>"{{ key }}"</span>: <em>"{{ value }}"</em>{{ j < 3 ? ',' : '' }}
            </div>
            <div>}</div>
          </template>
          <template v-else-if="line === 'docker ps'">
            <div v-for="status in statuses" :key="status" class="status">
              <Check :size="16" :stroke-width="2.6" />{{ status }}
            </div>
          </template>
          <div v-else>
            <span v-if="line !== 'help'">{{ t("Unknown command. Try", "ពាក្យបញ្ជាមិនស្គាល់។ សាកល្បង") }} </span>{{ help }}
          </div>
        </div>
        <form @submit.prevent="run">
          <b>$</b>
          <input ref="input" v-model="command" maxlength="60" autocapitalize="off" autocomplete="off" spellcheck="false"
            :placeholder="t('Type help for commands', 'វាយ help ដើម្បីមើលពាក្យបញ្ជា')" aria-label="Terminal demo, type help for commands">
          <span v-if="!command" class="cursor"></span>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.terminal-slot {
  --size: clamp(.84rem,1.08vw, .98rem);
  --padding: clamp(20px,2vw,30px);
  --height: calc(28.2 * var(--size) + 48px);
  position: relative;
  height: var(--height);
  min-width: 0;
}
.terminal {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: #d2dbeb;
  font: 400 var(--size)/1.58 var(--mono), "Noto Sans Khmer Variable";
  border-radius: 16px;
  border: 1px solid transparent;
  background: linear-gradient(110deg,#0b131f,#090f1b 90%) padding-box,
    linear-gradient(125deg,#3e5262,#293448 38%,#233348 68%,#28615f) border-box;
  box-shadow: 0 28px 66px #0005, 0 0 60px #00e5bf0b;
  overflow: hidden;
}
.terminal:popover-open { margin: auto; width: min(94vw,800px); height: min(85dvh,680px); font-size: clamp(var(--size),2vw,17px); }
.terminal::backdrop { background: #040914af; backdrop-filter: blur(6px); }
.toolbar, .title, .lights, .status, form { display: flex; align-items: center; }
.toolbar {
  position: relative;
  justify-content: center;
  background: #151e2c;
  border-bottom: 1px solid #283346;
  min-height: 48px;
  color: #a6b4c9;
  font-size: .83rem;
}
.lights { position: absolute; left: 19px; gap: 8px; }
.lights i { width: 12px; height: 12px; border-radius: 50%; background: #ff645c; }
.lights i:nth-child(2) { background: #ffbf47; }
.lights i:last-child { background: #32cf79; }
.title { gap: 8px; }
.toolbar button { position: absolute; right: 8px; padding: 10px; border: 0; background: transparent; color: inherit; display: grid; }
.toolbar button:hover { color: #34e4aa; }
.screen { padding: 1.36em var(--padding); overflow: auto; scrollbar-width: thin; cursor: text; flex: 1; }
.entry { margin-bottom: 1em; }
.cmd { color: #f8fafc; white-space: pre-wrap; width: fit-content; }
.entry:nth-child(-n+3) .cmd { animation: type .38s steps(14) backwards; }
.entry:nth-child(2) .cmd { animation-delay: .38s; }
.entry:nth-child(3) .cmd { animation-delay: .8s; }
@keyframes type { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
b, .status svg { color: #35ebb0; margin-right: 1.25ch; font-weight: 650; }
small { color: #8494ac; font-size: .85em; }
.json { padding-left: 2ch; }
.json span { color: #c39afa; }
em { color: #50d9ef; font-style: normal; }
form { position: relative; }
input { width: 100%; min-width: 0; background: none; color: white; border: 0; padding: 0; caret-color: #39e6ad; }
.screen input:focus-visible { outline: none; }
input::placeholder { color: transparent; }
input:focus::placeholder { color: #8395ab; }
.cursor { width: .58em; height: 1.15em; position: absolute; left: 2.25ch; background: #39e6ad; animation: blink 1.3s steps(1) infinite; }
input:focus + .cursor { display: none; }
@keyframes blink { 75% { opacity: .12; } }
@media(max-width: 540px) {
  .terminal-slot { --size: clamp(10px,3.32vw,14px); --padding: 4vw; }
  .toolbar { min-height: 41px; font-size: .7rem; }
  .lights { left: 13px; gap: 5px; }
  .lights i { width: 9px; height: 9px; }
}
</style>
