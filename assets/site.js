// Uygulama mağazada yayına girince bağlantısını tırnakların içine yaz. Boşsa sayfalarda "Yakında" görünür.
//   ios:     "https://apps.apple.com/app/id1234567890"
//   android: "https://play.google.com/store/apps/details?id=com.campusgpa.app"
const STORES = {
  ios: "",
  android: "",
};

const root = document.documentElement;

function setLanguage(language) {
  root.lang = language;
  document.title = root.dataset[language] || document.title;
}

function phone() {
  if (/iPhone|iPod/.test(navigator.userAgent)) return "ios";
  if (/Android/.test(navigator.userAgent)) return "android";
  return null; // Computers, and iPads: they get both buttons.
}

if (root.dataset.tr) setLanguage((navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en");

// The page the QR code opens goes straight to the phone's own store.
if (root.hasAttribute("data-redirect")) {
  root.classList.toggle("is-phone", phone() !== null);
  root.classList.toggle("is-soon", phone() ? !STORES[phone()] : !STORES.ios && !STORES.android);
  if (STORES[phone()]) location.replace(STORES[phone()]);
}

document.addEventListener("DOMContentLoaded", () => {
  for (const button of document.querySelectorAll("[data-store]")) {
    const link = STORES[button.dataset.store];
    if (!link) continue;
    button.href = link;
    button.querySelector("span").innerHTML = '<span class="tr">İndir</span><span class="en">Download</span>';
  }
  document.querySelector(".lang")?.addEventListener("click", () => setLanguage(root.lang === "tr" ? "en" : "tr"));
});
