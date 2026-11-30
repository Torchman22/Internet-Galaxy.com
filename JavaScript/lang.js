document.addEventListener("DOMContentLoaded", async () => {    
 
  const currentLangText = document.getElementById("current-lang");
  const currentLangMobile = document.getElementById("current-lang-mobile");    

  // تحديد جذر الموقع من مسار هذا الملف حتى تعمل الترجمات داخل أي مسار نشر.
  const languageScript = Array.from(document.scripts).find((script) => {
    try {
      return new URL(script.src, document.baseURI).pathname.toLowerCase().endsWith("/javascript/lang.js");
    } catch (_) {
      return false;
    }
  });
  const siteRoot = languageScript
    ? new URL("../", languageScript.src)
    : new URL("./", document.baseURI);
 
  const LANG_CONFIG = {     
    ar: { name: "العربية", dir: "rtl", font: "'Cairo', sans-serif" },     
    en: { name: "English", dir: "ltr", font: "'Roboto', sans-serif" },     
    fr: { name: "Français", dir: "ltr", font: "'Poppins', sans-serif" },     
    de: { name: "Deutsch", dir: "ltr", font: "'Roboto', sans-serif" },     
    es: { name: "Español", dir: "ltr", font: "'Poppins', sans-serif" },  
    zh: { name: "中文", dir: "ltr", font: "'Noto Sans SC', sans-serif" },  
    hi: { name: "हिन्दी", dir: "ltr", font: "'Noto Sans Devanagari', sans-serif" },  
    ja: { name: "日本語", dir: "ltr", font: "'Noto Sans JP', sans-serif" },  
    id: { name: "Indonesia", dir: "ltr", font: "'Poppins', sans-serif" },
    ko: { name: "한국어", dir: "ltr", font: "'Noto Sans KR', sans-serif" },
    ru: { name: "Русский", dir: "ltr", font: "'Roboto', sans-serif" }
  };  
 
  const langMenu = document.querySelector(".lang-menu");
  const langMenu2 = document.querySelector(".lang-menu2");

  // نقل قائمة الهاتف إلى body حتى لا يقصّها شريط التمرير الأفقي.
  if (langMenu2) {
    const trigger = langMenu2.querySelector(".selected-lang2");
    const menu = langMenu2.querySelector("ul");
    if (trigger && menu) {
      menu.id = menu.id || "mobile-language-options";
      menu.classList.add("mobile-language-menu");
      document.body.appendChild(menu);

      trigger.setAttribute("role", "button");
      trigger.setAttribute("tabindex", "0");
      trigger.setAttribute("aria-haspopup", "true");
      trigger.setAttribute("aria-controls", menu.id);
      trigger.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-hidden", "true");

      const closeLanguageMenu = () => {
        menu.classList.remove("is-open");
        menu.setAttribute("aria-hidden", "true");
        trigger.setAttribute("aria-expanded", "false");
      };

      // تثبيت القائمة أسفل زر اللغة ومحاذاتها دون خروجها عن حدود الشاشة.
      const openLanguageMenu = () => {
        menu.classList.add("is-open");
        menu.setAttribute("aria-hidden", "false");
        trigger.setAttribute("aria-expanded", "true");

        const rect = trigger.getBoundingClientRect();
        const width = Math.max(120, Math.min(168, window.innerWidth - 16));
        const isRtl = document.documentElement.dir === "rtl";
        const preferredLeft = isRtl ? rect.right - width : rect.left;
        const left = Math.max(8, Math.min(preferredLeft, window.innerWidth - width - 8));
        const top = rect.bottom + 7;
        const availableHeight = Math.max(100, window.innerHeight - top - 8);

        menu.style.left = `${left}px`;
        menu.style.right = "auto";
        menu.style.top = `${top}px`;
        menu.style.width = `${width}px`;
        menu.style.maxHeight = `${Math.min(420, availableHeight)}px`;
      };

      trigger.addEventListener("click", (event) => {
        event.stopPropagation();
        if (menu.classList.contains("is-open")) closeLanguageMenu();
        else openLanguageMenu();
      });

      trigger.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          trigger.click();
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          openLanguageMenu();
          menu.querySelector("a[data-set-lang]")?.focus();
        } else if (event.key === "Escape") {
          closeLanguageMenu();
        }
      });

      // إغلاق القائمة عند اختيار لغة أو التفاعل خارجها.
      menu.addEventListener("click", (event) => {
        if (event.target.closest("[data-set-lang]")) closeLanguageMenu();
      });
      document.addEventListener("pointerdown", (event) => {
        if (!trigger.contains(event.target) && !menu.contains(event.target)) closeLanguageMenu();
      });
      document.addEventListener("focusin", (event) => {
        if (!trigger.contains(event.target) && !menu.contains(event.target)) closeLanguageMenu();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeLanguageMenu();
      });

      // إخفاء القائمة فور تحريك الصفحة أو شريط الهاتف، مع السماح بتمرير القائمة نفسها.
      const closeOnPageScroll = (event) => {
        if (!menu.contains(event.target)) closeLanguageMenu();
      };
      window.addEventListener("scroll", closeOnPageScroll, { passive: true, capture: true });
      window.addEventListener("wheel", closeOnPageScroll, { passive: true, capture: true });
      window.addEventListener("touchmove", closeOnPageScroll, { passive: true, capture: true });
      window.addEventListener("resize", closeLanguageMenu);
      const navScrollArea = langMenu2.closest(".navbar-scroll");
      if (navScrollArea) navScrollArea.addEventListener("scroll", closeLanguageMenu, { passive: true });
    }
  }
  // 🌍 تحديد اللغة حسب IP 
  async function detectLanguageByIP() { 
    try { 
      const res = await fetch("https://ipapi.co/json/").catch(() => null); 
      const data = await res.json(); 
      const country = data.country_code; 
      const map = { 
        EG: "ar", SA: "ar", AE: "ar", IQ: "ar", KW: "ar", QA: "ar", 
        US: "en", GB: "en", CA: "en", AU: "en", 
        FR: "fr", DE: "de", ES: "es", 
        CN: "zh", IN: "hi", JP: "ja", ID: "id",
        KR: "ko", RU: "ru"
      }; 
      return map[country] || "en"; 
    } catch (e) { 
      return "en"; 
    } 
  } 

  function applyLanguage(lang) {    
    const config = LANG_CONFIG[lang] || LANG_CONFIG.en;    
 
    localStorage.setItem("lang", lang);    
    document.documentElement.lang = lang;    
 
    // تحديث URL دون إعادة تحميل الصفحة (لـ SEO)
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.pushState({}, '', url);

    //document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr"; 
    //الكود التالي هو كود لجعل اللغات التي تظهر من اليمين لكل اللغات التي ستحتاجها عند اضافتها بدلا من الكود السابق 
    //لأنك لو أضفت:الفارسيةالعبريةالأردية موقعك سيكسر مباشرة بدون هذا التعديل 
    const RTL_LANGS = ["ar", "fa", "he", "ur"];
    document.documentElement.dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";  
 
    document.documentElement.style.setProperty("--app-font", config.font);    
 
    // ⭐ NEW - خاص بالتعديل على كل لغة في الصفحات بشكل منفصل 
    document.body.className = "";
    document.body.classList.add(`lang-${lang}`);

fetch(new URL(`locales/${lang}.json`, siteRoot))
  .then(res => {
    if (!res.ok) throw new Error(`تعذر تحميل ترجمة اللغة (${res.status}).`);
    return res.json();
  })
  .then(data => {    

    // ===== الترجمة العادية =====
    document.querySelectorAll("[data-lang]").forEach(el => {    
      const key = el.dataset.lang;    
      if (data[key]) {    

        if (el.tagName === "INPUT") {  
          el.placeholder = data[key];  
        } else {  
          el.innerHTML = data[key]; // ⭐ يدعم HTML داخل JSON
        }

      }    
    });    

    
    // ===== ⭐ التعديل المضاف (SEO عام حسب article-id) =====
    const articleMeta = document.querySelector('meta[name="article-id"]');

    if (articleMeta) {
      const articleId = articleMeta.getAttribute("content");

      if (articleId && data[articleId]) {

        const seo = data[articleId];

        // تحديث title
        if (seo.title) {
          document.title = seo.title;
        }

        // تحديث description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription && seo.description) {
          metaDescription.setAttribute("content", seo.description);
        }

        // تحديث keywords
        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords && seo.keywords) {
          metaKeywords.setAttribute("content", seo.keywords);
        }

      }
    }
    

        // ⭐ تحديث روابط التحميل حسب اللغة
    updateDownloadLinks(lang);

    // ========== إضافة ربط الملف الإضافي ==========
        // محاولة استدعاء دالة التحديث من الملف الإضافي (إذا وجدت) - خاص باضافة قسم التحميل
        // ده اللي بيربط تغيير اللغة بصفحة downloads.js عشان تغير الروابط حسب اللغة
        if (typeof window.updateDownloadLinks === "function") {
            window.updateDownloadLinks(lang);
        } else if (typeof updateDownloadLinks === "function") {
            updateDownloadLinks(lang);
        }

      })    

      .catch(err => console.log("Language error:", err))
      .finally(() => {
        // إظهار الشريط بعد اكتمال ترجمة روابطه لمنع تحرك عناصره عند التحميل.
        if (document.documentElement.lang === lang) {
          document.documentElement.classList.add("navbar-ready");
        }
      });
 
// تحديث كلا العنصرين (النسخة العادية والموبايل)
    if (currentLangText) {    
      currentLangText.textContent = config.name;    
      currentLangText.classList.remove("en","ar","fr","de","es","zh","hi","ja","id","ko","ru"); 
      currentLangText.classList.add(lang); 
    }
    
    // نفس الشيء للنسخة الموبايل
    if (currentLangMobile) {    
      currentLangMobile.textContent = config.name;    
      currentLangMobile.classList.remove("en","ar","fr","de","es","zh","hi","ja","id","ko","ru"); 
      currentLangMobile.classList.add(lang); 
    }    

    // إظهار محدد اللغة بعد اكتمال ضبط الاتجاه والاسم حتى لا يقفز الشريط عند التحميل.
    document.documentElement.classList.add("language-ready");
  }       
 
  // ⭐ تعديل: تحديد اللغة من URL parameter أولاً
  const urlParams = new URLSearchParams(window.location.search);
  let urlLang = urlParams.get('lang');
  
  let savedLang = localStorage.getItem("lang");
  
  // إذا كان هناك لغة في URL، استخدمها وحدث localStorage
  if (urlLang && LANG_CONFIG[urlLang]) {
    savedLang = urlLang;
    localStorage.setItem("lang", savedLang);
  } 
  // إذا لم توجد لغة في URL ولا في localStorage، استخدم IP
  else if (!savedLang) { 
    savedLang = await detectLanguageByIP(); 
  }
 
  document.querySelectorAll("[data-set-lang]").forEach(btn => {    
    btn.addEventListener("click", (e) => {    
      e.preventDefault();    
      applyLanguage(btn.dataset.setLang);    
    });    
  });    
 
  applyLanguage(savedLang);    
});
