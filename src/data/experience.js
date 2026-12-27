import { computed } from "vue";
import { t } from "./language";

export const experience = computed(() => [
  {
    title: t("Backend Developer", "អ្នកអភិវឌ្ឍ Backend"),
    org: "AutoFik",
    date: t("August 2026 – Present", "សីហា ២០២៦ – បច្ចុប្បន្ន"),
    highlights: [
      {
        label: t("API development", "ការអភិវឌ្ឍ API"),
        text: t("Developed and maintained RESTful and GraphQL APIs using Node.js, Express.js, and TypeScript.",
          "អភិវឌ្ឍ និងថែទាំ RESTful API និង GraphQL API ដោយប្រើ Node.js, Express.js និង TypeScript។"),
      },
      {
        label: t("Database management", "ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ"),
        text: t("Designed schemas and optimized indexes in PostgreSQL and MongoDB.",
          "រចនារចនាសម្ព័ន្ធទិន្នន័យ និងបង្កើនប្រសិទ្ធភាពសន្ទស្សន៍ក្នុង PostgreSQL និង MongoDB។"),
      },
      {
        label: t("Authentication and authorization", "ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ និងការកំណត់សិទ្ធិ"),
        text: t("Implemented single sign-on (SSO) and role-based access control with Authentik, OAuth 2.0, and OpenID Connect.",
          "អនុវត្តការចូលប្រើតែមួយ (SSO) និងការគ្រប់គ្រងសិទ្ធិតាមតួនាទី ដោយប្រើ Authentik, OAuth 2.0 និង OpenID Connect។"),
      },
      {
        label: t("OTP delivery", "ការផ្ញើលេខកូដ OTP"),
        text: t("Integrated Telegram and SMS gateways with automatic fallback to the other channel if OTP delivery fails.",
          "ភ្ជាប់សេវាផ្ញើលេខកូដ OTP តាម Telegram និង SMS ដើម្បីឱ្យប្រព័ន្ធប្តូរទៅមធ្យោបាយមួយទៀតដោយស្វ័យប្រវត្តិ នៅពេលការផ្ញើបរាជ័យ។"),
      },
      {
        label: t("System reliability", "ភាពជឿជាក់នៃប្រព័ន្ធ"),
        text: t("Used Opossum circuit breakers to handle failures and timeouts in external services.",
          "ប្រើ Circuit Breaker របស់ Opossum ដើម្បីដោះស្រាយករណីសេវាខាងក្រៅបរាជ័យ ឬឆ្លើយតបហួសពេលកំណត់។"),
      },
      {
        label: t("Mobile API integration", "ការភ្ជាប់ API ជាមួយកម្មវិធីទូរសព្ទ"),
        text: t("Worked with mobile developers to integrate backend services and resolve production issues.",
          "សហការជាមួយអ្នកអភិវឌ្ឍកម្មវិធីទូរសព្ទ ដើម្បីភ្ជាប់សេវាកម្ម Backend និងដោះស្រាយបញ្ហាក្នុងប្រព័ន្ធដែលកំពុងប្រើប្រាស់។"),
      },
      {
        label: t("API performance", "ប្រសិទ្ធភាព API"),
        text: t("Improved API performance by eliminating redundant database queries and streamlining backend processing.",
          "បង្កើនប្រសិទ្ធភាព API ដោយលុបបំបាត់សំណួរមូលដ្ឋានទិន្នន័យដែលស្ទួន និងកែលម្អដំណើរការនៅផ្នែក Backend។"),
      },
    ],
  },
  {
    title: t("Full-Stack Web Development Trainee", "សិក្ខាកាមអភិវឌ្ឍគេហទំព័រ Full-Stack"),
    org: "ANT Technology Training Center",
    date: t("Jun 2025 – Jul 2026", "មិថុនា ២០២៥ – កក្កដា ២០២៦"),
    desc: t("During a 700-hour scholarship program sponsored by MPTC and the CBRD Fund, I built Vue applications and REST APIs with Express and JWT authentication. Our team used Git and Agile workflows.",
      "ក្នុងកម្មវិធីអាហារូបករណ៍រយៈពេល ៧០០ ម៉ោង ក្រោមការឧបត្ថម្ភរបស់ MPTC និងមូលនិធិ CBRD ខ្ញុំបានបង្កើតកម្មវិធី Vue និង REST API ដោយប្រើ Express និង JWT។ ក្រុមយើងបានប្រើ Git និង Agile។"),
    photos: true,
  },
  {
    title: t("Information Technology Engineering", "វិស្វកម្មបច្ចេកវិទ្យាព័ត៌មាន"),
    org: t("Royal University of Phnom Penh", "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ"),
    date: t("2023 – 2027 (expected)", "២០២៣ – ២០២៧ (រំពឹងទុក)"),
    desc: t("I’m in the fourth year of my bachelor’s degree in Information Technology Engineering at RUPP.",
      "ខ្ញុំកំពុងសិក្សាឆ្នាំទី៤ ថ្នាក់បរិញ្ញាបត្រវិស្វកម្មបច្ចេកវិទ្យាព័ត៌មាន នៅសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ។"),
  },
]);
