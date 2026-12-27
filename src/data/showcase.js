import { t, khmer } from "./language";
import { presentProject } from "./projectPresentation";
const images = import.meta.glob("/src/assets/project-img/*.png", {
  eager: true, query: "?w=1080&format=webp&quality=86", import: "default",
});
const screenshot = name => images["/src/assets/project-img/" + name + ".png"];
const previews = {
  "Jub-Pet": "jubpet",
  "WorkSync": "worksync",
  "Pet-Supplice": "pet_supplice",
  "e-ExamCam": "e-exam",
  "Portfolio Team": "portfolioTeam",
  "Hospital Management System": "Hospital_Management_System",
};

export function portfolioProject() {
  const desc = t(
    "This Vue portfolio pairs a searchable gallery with an interactive deployment diagram and browser-based status checks. The gallery reads from a public API on Render. The Docker build packages the frontend with NGINX for a planned VPS deployment.",
    "គេហទំព័រ Vue នេះមានបញ្ជីគម្រោងដែលអាចស្វែងរកបាន ដ្យាក្រាមអន្តរកម្ម និងការពិនិត្យស្ថានភាពពីកម្មវិធីរុករក។ វាទាញទិន្នន័យពី API នៅលើ Render។ Docker វេចខ្ចប់ផ្នែកខាងមុខជាមួយ NGINX សម្រាប់គម្រោងដាក់ឱ្យដំណើរការលើ VPS។"
  );
  return presentProject({
    id: "portfolio", title: t("Developer Portfolio", "គេហទំព័រផ្ទាល់ខ្លួន"), desc,
    image: screenshot("portfolio"), adminName: "Oum Ussa", openProject: "/Home",
    githubLink: "https://github.com/OumUssa/My-Portfolio",
    categories: ["Vue.js", "Docker", "NGINX", "Pinia", "GitHub Actions"],
    flow: ["Vue.js", "Pinia", "Render API"],
  });
}

// Keep descriptions, links and visibility under the API's control. These notes
// supplement known projects with their architecture and a Khmer summary.
const notes = {
  "Jub-Pet": [["Vue.js", "Express.js", "MySQL + Redis"], "អ្នកជំងឺអាចកក់ពេលជួបគ្រូពេទ្យ ហើយបុគ្គលិកគ្លីនិកអាចគ្រប់គ្រងការណាត់ជួបប្រចាំថ្ងៃ។"],
  "WorkSync": [["Vue.js", "Express.js", "MySQL + Redis"], "ទីផ្សារការងារឯករាជ្យ ដែលអតិថិជនអាចប្រកាសគម្រោង និងអ្នកផ្តល់សេវាអាចស្វែងរកការងារ។"],
  "Pet-Supplice": [["React", "Laravel"], "ហាងអនឡាញសម្រាប់ស្វែងរក និងទិញអាហារ ឧបករណ៍ និងផលិតផលថែទាំសត្វចិញ្ចឹម។"],
  "e-ExamCam": [["Browser", "Vue.js", "Exam UI"], "កម្មវិធីប្រឡងឌីជីថលសម្រាប់គ្រូបង្រៀន និងសិស្ស ដើម្បីជំនួសការប្រឡងលើក្រដាស។"],
  "Portfolio Team": [["Browser", "Vue.js", "Bootstrap"], "គេហទំព័របង្ហាញសមាជិកក្រុមទាំងបួន និងស្នាដៃរបស់ពួកយើង។"],
  "Hospital Management System": [["Desktop", "C++", "Records"], "កម្មវិធីកុំព្យូទ័រសម្រាប់បង្កើត មើល កែប្រែ និងលុបទិន្នន័យរដ្ឋបាលមន្ទីរពេទ្យ។"],
};

export function galleryProject(item) {
  const [flow, summary] = notes[item.title] || [];
  let desc = item.desc;
  if (khmer.value && summary) desc = summary;
  else if (item.title === "Portfolio Team" && desc.startsWith("Here are three portfolio-ready")) {
    desc = "I led a four-person team building a static Vue website to showcase our profiles and work.";
  }
  const preview = screenshot(previews[item.title]);
  return presentProject({ ...item, desc, flow, preview });
}
