<template>
  <section id="contact" class="contact block-section">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="section-tag">{{ t("Get in touch", "ទំនាក់ទំនង") }}</span>
        <h2 class="section-title">{{ t("Let’s work together", "តោះធ្វើការជាមួយគ្នា") }}</h2>
        <p class="section-desc">
          {{ t("Have a project in mind or a backend role to discuss? Send me a message.", "មានគម្រោង ឬឱកាសការងារផ្នែក Backend មែនទេ? សូមផ្ញើសារមកខ្ញុំ។") }}
        </p>
      </div>

      <div class="contact-grid" v-reveal>
        <div class="info-panel">
          <h3>{{ t("Contact information", "ព័ត៌មានទំនាក់ទំនង") }}</h3>

          <div class="info-list">
            <a href="mailto:oumussa719@gmail.com" class="info-item">
              <i class="bi bi-envelope"></i>
              <div>
                <span class="info-label">{{ t("Email", "អ៊ីមែល") }}</span>
                <span class="info-value">oumussa719@gmail.com</span>
              </div>
            </a>
            <a href="tel:+855967434131" class="info-item">
              <i class="bi bi-telephone"></i>
              <div>
                <span class="info-label">{{ t("Phone", "ទូរស័ព្ទ") }}</span>
                <span class="info-value">+855 96 743 4131</span>
              </div>
            </a>
            <div class="info-item">
              <i class="bi bi-geo-alt"></i>
              <div>
                <span class="info-label">{{ t("Location", "ទីតាំង") }}</span>
                <span class="info-value">{{ t("Por Sen Chey, Phnom Penh", "ពោធិ៍សែនជ័យ ភ្នំពេញ") }}</span>
              </div>
            </div>
          </div>

          <div class="social-row">
            <CvLink />
            <a href="https://github.com/OumUssa" class="circle-link" aria-label="GitHub"><i class="bi bi-github"></i></a>
            <a href="https://www.linkedin.com/in/oum-ussa-425b2a348/" class="circle-link" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
            <a v-if="telegram" :href="'https://t.me/' + encodeURIComponent(telegram)" class="circle-link" aria-label="Telegram"><Send :size="19" /></a>
            <a href="https://web.facebook.com/bro.stk.161" class="circle-link" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
          </div>
        </div>

        <form class="form-panel" @submit.prevent="sendEmail">
          <Transition name="slide">
            <div v-if="statusMsg" role="status" class="status" :class="statusType">
              <i :class="statusType === 'success' ? 'bi bi-check-circle-fill' : 'bi bi-exclamation-circle-fill'"></i>
              {{ statusMsg }}
            </div>
          </Transition>

          <div class="form-row">
            <div class="field">
              <label for="c-name">{{ t("Your Name", "ឈ្មោះរបស់អ្នក") }}</label>
              <input id="c-name" v-model="form.name" type="text" placeholder="John Doe" required />
            </div>
            <div class="field">
              <label for="c-email">{{ t("Your Email", "អ៊ីមែលរបស់អ្នក") }}</label>
              <input id="c-email" v-model="form.email" type="email" placeholder="john@email.com" required />
            </div>
          </div>
          <div class="field">
            <label for="c-subject">{{ t("Subject", "ប្រធានបទ") }}</label>
            <input id="c-subject" v-model="form.subject" type="text" :placeholder="t('Project inquiry', 'សំណួរអំពីគម្រោង')" required />
          </div>
          <div class="field">
            <label for="c-message">{{ t("Message", "សារ") }}</label>
            <textarea id="c-message" v-model="form.message" rows="5" :placeholder="t('Tell me about your project…', 'រៀបរាប់អំពីគម្រោងរបស់អ្នក…')" required></textarea>
          </div>

          <button type="submit" class="action primary" :disabled="loading">
            {{ loading ? t("Sending…", "កំពុងផ្ញើ…") : t("Send message", "ផ្ញើសារ") }}
            <i :class="loading ? 'bi bi-arrow-repeat spin' : 'bi bi-arrow-right'"></i>
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, onUnmounted } from "vue";
import { submitContact } from "@/data/contactsApi.js";
import { t } from "@/data/language";
import { Send } from "@lucide/vue";
import CvLink from "../layouts/CvLink.vue";


const telegram = import.meta.env.VITE_TELEGRAM_USERNAME;
let resetTimer;
onUnmounted(() => clearTimeout(resetTimer));
const loading = ref(false);
const statusMsg = ref("");
const statusType = ref("");

const form = reactive({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const sendEmail = async () => {
  if (!form.name || !form.email || !form.subject || !form.message) {
    statusMsg.value = t("Please fill in all fields.", "សូមបំពេញព័ត៌មានទាំងអស់។");
    statusType.value = "error";
    return;
  }

  clearTimeout(resetTimer);
  loading.value = true;
  statusMsg.value = "";

  try {
    const data = await submitContact(form);

    if (data.result) {
      statusMsg.value = t("Message sent. I’ll get back to you soon.", "សារបានផ្ញើ។ ខ្ញុំនឹងឆ្លើយតបឆាប់ៗនេះ។");
      statusType.value = "success";
      form.name = "";
      form.email = "";
      form.subject = "";
      form.message = "";
    } else {
      throw new Error("Failed");
    }
  } catch (err) {
    console.error("Error sending message:", err);
    statusMsg.value = t("Couldn’t send your message. Try again or email me directly.", "មិនអាចផ្ញើសារបានទេ។ សូមព្យាយាមម្តងទៀត ឬផ្ញើអ៊ីមែល។");
    statusType.value = "error";
  } finally {
    loading.value = false;
    resetTimer = setTimeout(() => { statusMsg.value = ""; }, 6000);
  }
};
</script>


<style scoped>
.contact { background: var(--wash); }
.section-desc { margin-top: 16px; font-size: 1.08rem; }
.contact-grid { display: grid; grid-template-columns: 2fr 3fr; gap: 7%; }
.info-panel h3 { font-size: 1.42rem; margin-bottom: 12px; }
.info-panel { padding-top: 26px; }
.info-list { margin: 30px 0 40px; display: grid; gap: 20px; }
.info-item, .social-row { display: flex; align-items: center; gap: 14px; color: var(--ink); }
.social-row { flex-wrap: wrap; }
.info-item i { font-size: 1.24rem; color: var(--blue); }
.info-label { display: block; color: var(--muted); font-size: .85rem; }
.info-value { font-weight: 620; }
a.info-item:hover { color: var(--blue); }
.form-panel { background: var(--surface); padding: clamp(22px,3vw,42px); border: 1px solid var(--line); border-radius: 24px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.field { margin-bottom: 22px; min-width: 0; }
.field label { display: block; margin-bottom: 7px; font-size: .9rem; font-weight: 650; }
input, textarea {
  color: var(--ink);
  background: var(--paper);
  width: 100%;
  padding: 13px 15px;
  border-radius: 12px;
  border: 1px solid var(--line);
  transition: box-shadow .2s, border-color .2s;
}
input::placeholder, textarea::placeholder { color: var(--muted); }
.field :is(input,textarea):focus { outline: none; border-color: var(--blue); box-shadow: 0 0 0 4px var(--tint); }
textarea { resize: vertical; }
.status { padding: 12px; margin-bottom: 18px; border-radius: 8px; }
.error { background: #ffe7ea; color: #91243a; }
.success { background: #d7f9e9; color: #085d3b; }
.spin { animation: spin .8s linear infinite; }
@keyframes spin { to { rotate: 360deg; } }
.slide-enter-active, .slide-leave-active { transition: opacity .3s, transform .3s; }
.slide-enter-from, .slide-leave-to { opacity: 0; transform: translateY(-8px); }
@media(max-width: 860px) {
  .contact-grid { grid-template-columns: minmax(0,1fr); gap: 32px; }
  .info-panel { padding-top: 0; }
}
@media(max-width: 560px) { .form-row { grid-template-columns: 1fr; gap: 0; } }
</style>
