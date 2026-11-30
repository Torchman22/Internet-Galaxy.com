document.addEventListener("DOMContentLoaded", () => {
  const normalNavbar = document.querySelector(".normal_navbar");
  const mobileNavbar = document.querySelector(".mobile_navbar");
  const progress = document.querySelector(".progress");
  const referenceNavbar = mobileNavbar || normalNavbar;
  if (!referenceNavbar) return;

  // Reserve the visible navbar's exact height in normal document flow.
  const navbarSpace = document.createElement("div");
  navbarSpace.className = "navbar-space";
  referenceNavbar.insertAdjacentElement("afterend", navbarSpace);

  let navbarHidden = false;
  let lastScrollY = window.scrollY;
  let pendingScrollFrame = false;
  let lastDirection = 0;
  let directionDistance = 0;
  let lastToggleAt = 0;

  const getActiveNavbar = () => {
    if (normalNavbar && getComputedStyle(normalNavbar).display !== "none") return normalNavbar;
    if (mobileNavbar && getComputedStyle(mobileNavbar).display !== "none") return mobileNavbar;
    return null;
  };

  const updateNavbarSpace = () => {
    const activeNavbar = getActiveNavbar();
    navbarSpace.style.height = activeNavbar && !navbarHidden ? `${activeNavbar.offsetHeight}px` : "0px";
  };

  const setNavbarHidden = (hidden) => {
    if (navbarHidden === hidden) return;
    navbarHidden = hidden;
    [normalNavbar, mobileNavbar].filter(Boolean).forEach((navbar) => {
      navbar.style.transform = hidden ? `translateY(-${navbar.offsetHeight}px)` : "translateY(0px)";
    });
    updateNavbarSpace();
    if (progress) {
      const activeNavbar = getActiveNavbar();
      progress.style.transform = hidden || !activeNavbar ? "translateY(0px)" : `translateY(${activeNavbar.offsetHeight}px)`;
    }
  };

  updateNavbarSpace();
  window.addEventListener("resize", updateNavbarSpace);

  window.addEventListener("scroll", () => {
    if (pendingScrollFrame) return;
    pendingScrollFrame = true;

    requestAnimationFrame(() => {
      pendingScrollFrame = false;
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (currentScrollY <= 0) {
        lastDirection = 0;
        directionDistance = 0;
        setNavbarHidden(false);
      } else if (delta !== 0) {
        const direction = Math.sign(delta);
        if (direction !== lastDirection) {
          lastDirection = direction;
          directionDistance = 0;
        }
        directionDistance += Math.abs(delta);

        // Ignore tiny reversals from touchpad, wheel, and scroll anchoring noise.
        const threshold = direction > 0 ? 14 : 10;
        if (directionDistance >= threshold) {
          const desiredHidden = direction > 0;
          const now = performance.now();
          if (desiredHidden !== navbarHidden && now - lastToggleAt >= 140) {
            setNavbarHidden(desiredHidden);
            lastToggleAt = now;
          }
          directionDistance = 0;
        }
      }

      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? Math.floor((currentScrollY / docHeight) * 100) : 0;
        progress.style.width = `${scrollPercent}%`;
      }
    });
  }, { passive: true });

  [normalNavbar, mobileNavbar].filter(Boolean).forEach((navbar) => {
    navbar.style.transition = "transform 0.3s ease";
  });
  if (progress) progress.style.transition = "transform 0.3s ease, width 0.2s ease";
});

//كود التعديل على navbar في الحالة الطبيعية بدون وجود قائمة لغات 
document.addEventListener("DOMContentLoaded", () => {
  const normal_navbar = document.querySelector(".navbar");
  const progress = document.querySelector(".progress");
  if (!normal_navbar) return;

  // ✅ أضف هذا الجزء لعمل إزاحة للمحتوى
  const contentBelow = normal_navbar.nextElementSibling;
  if (contentBelow) {
    const navbarHeight = normal_navbar.offsetHeight;
    contentBelow.style.marginTop = `${navbarHeight}px`;
  }

  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    const scrollingDown = currentScrollY > lastScrollY;
    const scrollingUp = currentScrollY < lastScrollY;

    if (scrollingDown) {
      normal_navbar.style.transform = `translateY(-${normal_navbar.offsetHeight}px)`;
      if (progress) progress.style.transform = `translateY(0px)`;
    } else if (scrollingUp) {
      normal_navbar.style.transform = `translateY(0px)`;
      if (progress) progress.style.transform = `translateY(${normal_navbar.offsetHeight}px)`;
    }

    lastScrollY = currentScrollY;

    // تحديث شريط التقدم
    if (progress) {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.floor((scrollTop / docHeight) * 100);
      progress.style.width = `${scrollPercent}%`;
    }
  });

  // عند تحميل الصفحة، اضبط مكان progress
  if (progress) {
    progress.style.transition = "transform 0.3s ease, width 0.2s ease";
    progress.style.transform = `translateY(${normal_navbar.offsetHeight}px)`;
  }

  normal_navbar.style.transition = "transform 0.3s ease";
});


//the smart email click to open gmail in google chrome.
document.addEventListener("DOMContentLoaded", function () {
  const emailLink = document.getElementById("smartEmailLink");

  if (emailLink) {
    emailLink.addEventListener("click", function (e) {
      setTimeout(function () {
        window.open(
          "https://mail.google.com/mail/?view=cm&fs=1&to=af8026157@gmail.com",
          "_blank"
        );
      }, 2000);
    });
  }
});


//كود التبديل بين الكودان عند تغير حجم الشاشة 
function switchNavbar() {
  const normalNavbar = document.querySelector('.normal_navbar');
  const mobileNavbar = document.querySelector('.mobile_navbar');

  if (window.innerWidth <= 900) {
    if (normalNavbar) normalNavbar.style.display = 'none';
    if (mobileNavbar) mobileNavbar.style.display = 'block';
  } else {
    if (normalNavbar) normalNavbar.style.display = 'flex';
    if (mobileNavbar) mobileNavbar.style.display = 'none';
  }
}

// نفذها عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', switchNavbar);
// نفذها عند تغيير حجم الشاشة
window.addEventListener('resize', switchNavbar);


// تلميح التمرير الأفقي: يعمل مرة واحدة ويتوقف فور بدء تفاعل المستخدم.
(() => {
  const nav = document.querySelector(".navbar-scroll");
  if (!nav) return;

  const wasHintShown = () => {
    try {
      return localStorage.getItem("swipeDone") === "true";
    } catch (_) {
      return false;
    }
  };
  const markHintShown = () => {
    try {
      localStorage.setItem("swipeDone", "true");
    } catch (_) {}
  };
  if (wasHintShown()) return;

  let hintCanceled = false;
  let animationFrameId = null;
  let startTimer = null;
  let returnTimer = null;

  const cancelHint = () => {
    if (hintCanceled) return;
    hintCanceled = true;
    window.clearTimeout(startTimer);
    window.clearTimeout(returnTimer);
    if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    markHintShown();
  };

  // أي سحب أو عجلة أو مفتاح من المستخدم يلغي الحركة التلقائية ولا يعيد الشريط للخلف.
  ["pointerdown", "touchstart", "wheel", "keydown"].forEach((eventName) => {
    nav.addEventListener(eventName, cancelHint, { passive: true, once: true });
  });

  const waitForContent = (callback) => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      callback();
    };

    const images = Array.from(nav.querySelectorAll("img"));
    const pendingImages = images.filter((image) => !image.complete);
    if (!pendingImages.length) {
      finish();
      return;
    }

    let remainingImages = pendingImages.length;
    pendingImages.forEach((image) => {
      const onSettled = () => {
        remainingImages -= 1;
        if (remainingImages === 0) finish();
      };
      image.addEventListener("load", onSettled, { once: true });
      image.addEventListener("error", onSettled, { once: true });
    });
    window.setTimeout(finish, 500);
  };

  const smoothScrollBy = (deltaX, duration) => {
    const startTime = performance.now();
    const startScrollLeft = nav.scrollLeft;
    const animate = (currentTime) => {
      if (hintCanceled) {
        animationFrameId = null;
        return;
      }

      const progress = Math.min((currentTime - startTime) / duration, 1);
      const ease = 0.5 - Math.cos(progress * Math.PI) / 2;
      nav.scrollLeft = startScrollLeft + (deltaX * ease);

      if (progress < 1) animationFrameId = requestAnimationFrame(animate);
      else animationFrameId = null;
    };
    animationFrameId = requestAnimationFrame(animate);
  };

  window.addEventListener("load", () => {
    if (hintCanceled) return;
    waitForContent(() => {
      if (hintCanceled || nav.scrollWidth <= nav.clientWidth) return;

      const hiddenWidth = nav.scrollWidth - nav.clientWidth;
      const moveDistance = Math.max(Math.min(hiddenWidth * 0.8, 350), 80);
      const duration = 1200;
      const deltaX = document.documentElement.dir === "rtl" ? -moveDistance : moveDistance;

      markHintShown();
      startTimer = window.setTimeout(() => {
        if (hintCanceled) return;
        smoothScrollBy(deltaX, duration);
        returnTimer = window.setTimeout(() => {
          if (!hintCanceled) smoothScrollBy(-deltaX, duration);
        }, duration + 200);
      }, 800);
    });
  });
})();


                                                                                                 //end



// البحث الفوري في محتوى الموقع مع احترام لغة الصفحة واتجاهها.
document.addEventListener("DOMContentLoaded", () => {
  const searchInputs = Array.from(document.querySelectorAll('.search-box input[name="search"]'));
  if (!searchInputs.length) return;

  // تحديد مجلد الموقع من مسار هذا الملف حتى تعمل الروابط داخل الصفحات الفرعية.
  const searchScript = Array.from(document.scripts).find((script) => {
    try {
      return new URL(script.src, document.baseURI).pathname.toLowerCase().endsWith('/javascript/script.js');
    } catch {
      return false;
    }
  });
  const siteRoot = searchScript ? new URL('../', searchScript.src) : new URL('./', window.location.href);

  // يبدأ الفهرس من الصفحات الرئيسية ويتتبع روابط HTML الداخلية تلقائيًا.
  const searchPageSeeds = ['index.html', 'Articles.html', 'Programs.html', 'About.html'];

  // رسائل واجهة البحث مترجمة لتظل واضحة عند تبديل لغة الموقع.
  const searchMessages = {
    ar: { loading: 'جارٍ البحث…', empty: 'لم يتم العثور على نتائج', label: 'نتائج البحث' },
    en: { loading: 'Searching…', empty: 'No results found', label: 'Search results' },
    fr: { loading: 'Recherche…', empty: 'Aucun résultat trouvé', label: 'Résultats de recherche' },
    de: { loading: 'Suche läuft…', empty: 'Keine Ergebnisse gefunden', label: 'Suchergebnisse' },
    es: { loading: 'Buscando…', empty: 'No se encontraron resultados', label: 'Resultados de búsqueda' },
    zh: { loading: '正在搜索…', empty: '未找到结果', label: '搜索结果' },
    hi: { loading: 'खोज जारी है…', empty: 'कोई परिणाम नहीं मिला', label: 'खोज परिणाम' },
    ja: { loading: '検索中…', empty: '検索結果が見つかりません', label: '検索結果' },
    id: { loading: 'Mencari…', empty: 'Tidak ada hasil ditemukan', label: 'Hasil pencarian' },
    ko: { loading: '검색 중…', empty: '검색 결과가 없습니다', label: '검색 결과' },
    ru: { loading: 'Идёт поиск…', empty: 'Ничего не найдено', label: 'Результаты поиска' }
  };

  // إنشاء قائمة نتائج مشتركة للحقلين العادي والهاتف.
  const resultsPanel = document.createElement('div');
  resultsPanel.className = 'search-result-panel';
  resultsPanel.id = 'navbar-search-results';
  resultsPanel.setAttribute('role', 'listbox');
  document.body.appendChild(resultsPanel);
  searchInputs.forEach((input) => {
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-controls', resultsPanel.id);
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('autocomplete', 'off');
  });

  const localeCache = new Map();
  const searchIndexCache = new Map();
  let activeSearchInput = null;
  let activeResults = [];
  let activeResultIndex = -1;
  let searchRequestId = 0;
  let searchTimer = 0;

  const getLanguage = () => {
    const language = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
    return searchMessages[language] ? language : 'en';
  };

  const getLocale = (language) => {
    if (!localeCache.has(language)) {
      const localeUrl = new URL(`locales/${language}.json`, siteRoot);
      localeCache.set(language, fetch(localeUrl).then((response) => {
        if (!response.ok) throw new Error('تعذر تحميل ملف ترجمة البحث.');
        return response.json();
      }).catch((error) => {
        localeCache.delete(language);
        throw error;
      }));
    }
    return localeCache.get(language);
  };

  const getLocaleValue = (locale, key) => key.split('.').reduce((value, part) => value && value[part], locale);

  // توحيد الحروف العربية وإزالة التشكيل لتسهيل العثور على الكلمة.
  const normalizeSearchText = (value) => String(value || '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');

  const buildSearchIndex = async (language) => {
    if (searchIndexCache.has(language)) return searchIndexCache.get(language);

    const indexPromise = (async () => {
      const locale = await getLocale(language);
      const rootPath = siteRoot.pathname.endsWith('/') ? siteRoot.pathname : `${siteRoot.pathname}/`;
      const excludedFolders = ['css/', 'javascript/', 'locales/', 'images/', 'downloads/', '.vscode/'];
      const queue = searchPageSeeds.map((path) => new URL(path, siteRoot));
      const visited = new Set();
      const items = [];
      const maxPages = 200;

      const getPageUrl = (href, baseUrl) => {
        try {
          const url = new URL(href, baseUrl);
          if (url.origin !== siteRoot.origin || !url.pathname.startsWith(rootPath)) return null;

          const relativePath = url.pathname.slice(rootPath.length);
          if (!/\.html?$/i.test(relativePath)) return null;
          if (excludedFolders.some((folder) => relativePath.toLowerCase().startsWith(folder))) return null;

          url.search = '';
          url.hash = '';
          return url;
        } catch (_) {
          return null;
        }
      };

      // تحميل عدة صفحات بالتوازي مع منع تكرار الروابط وحصر الفهرسة بصفحات HTML.
      while (queue.length && visited.size < maxPages) {
        const batch = [];
        while (queue.length && batch.length < 6 && visited.size < maxPages) {
          const candidate = queue.shift();
          const pageUrl = getPageUrl(candidate.href, siteRoot);
          if (!pageUrl || visited.has(pageUrl.href)) continue;
          visited.add(pageUrl.href);
          batch.push(pageUrl);
        }

        const pages = await Promise.all(batch.map(async (url) => {
          try {
            const response = await fetch(url.href);
            if (!response.ok) return null;
            const contentType = response.headers.get('content-type') || '';
            if (contentType && !contentType.toLowerCase().includes('html')) return null;
            const markup = await response.text();
            return { url, document: new DOMParser().parseFromString(markup, 'text/html') };
          } catch (_) {
            return null;
          }
        }));

        pages.forEach((page) => {
          if (!page) return;
          const { url, document: pageDocument } = page;

          // اكتشاف المقالات والصفحات المرتبطة من داخل كل صفحة تمت زيارتها.
          pageDocument.querySelectorAll('a[href]').forEach((link) => {
            const linkedPage = getPageUrl(link.getAttribute('href'), url);
            if (linkedPage && !visited.has(linkedPage.href)) queue.push(linkedPage);
          });

          const relativePath = url.pathname.slice(rootPath.length);
          const normalizedPath = relativePath.toLowerCase();
          // صفحات الفهرسة تُستخدم لاكتشاف المقالات ولا تظهر كنسخ مكررة في النتائج.
          if (normalizedPath === 'index.html' || normalizedPath === 'articles.html') return;

          const articleId = pageDocument.querySelector('meta[name="article-id"]')?.content.trim();
          const articleData = articleId ? getLocaleValue(locale, articleId) : null;
          const localizedText = (element) => {
            if (!element) return '';
            const key = element.getAttribute('data-lang');
            const translation = key ? getLocaleValue(locale, key) : '';
            return typeof translation === 'string' ? translation : element.textContent.trim();
          };

          const title = articleData?.title
            || localizedText(pageDocument.querySelector('h1, h2'))
            || pageDocument.querySelector('meta[property="og:title"]')?.content
            || pageDocument.title
            || relativePath;
          const metaDescription = pageDocument.querySelector('meta[name="description"]')?.content || '';
          const metaKeywords = articleData?.keywords
            || pageDocument.querySelector('meta[name="keywords"]')?.content
            || '';

          const contentDocument = pageDocument.body.cloneNode(true);
          contentDocument.querySelectorAll(
            'script, style, noscript, nav, footer, .normal_navbar, .mobile_navbar, .lang-menu, .lang-menu2, .mobile-language-menu, .search-box, .search-result-panel'
          ).forEach((element) => element.remove());
          contentDocument.querySelectorAll('[data-lang]').forEach((element) => {
            const translation = getLocaleValue(locale, element.dataset.lang);
            if (typeof translation === 'string') element.textContent = translation;
          });
          const pageText = (contentDocument.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 24000);
          const description = articleData?.description || metaDescription || pageText.slice(0, 220);
          const categoryKey = normalizedPath === 'about.html'
            ? 'about'
            : (normalizedPath === 'programs.html' || normalizedPath.toLowerCase().includes('/programs/'))
              ? 'programs'
              : 'articles';

          if (title && pageText) {
            items.push({
              title,
              description,
              searchText: normalizeSearchText([title, description, metaKeywords, pageText].join(' ')),
              url: url.href,
              category: getLocaleValue(locale, categoryKey) || ''
            });
          }
        });
      }

      return items;
    })();

    searchIndexCache.set(language, indexPromise);
    try {
      return await indexPromise;
    } catch (error) {
      searchIndexCache.delete(language);
      throw error;
    }
  };

  // وضع القائمة أسفل خانة البحث مع إبقائها داخل حدود الشاشة.
  const positionSearchPanel = () => {
    if (!activeSearchInput) return;
    const rect = activeSearchInput.getBoundingClientRect();
    const panelWidth = Math.min(360, Math.max(220, window.innerWidth - 16));
    const isRtl = document.documentElement.dir === 'rtl';
    const preferredLeft = isRtl ? rect.left : rect.right - panelWidth;
    const left = Math.max(8, Math.min(preferredLeft, window.innerWidth - panelWidth - 8));
    const topLimit = Math.max(8, window.innerHeight - resultsPanel.offsetHeight - 8);
    resultsPanel.style.width = `${panelWidth}px`;
    resultsPanel.style.left = `${left}px`;
    resultsPanel.style.top = `${Math.max(8, Math.min(rect.bottom + 8, topLimit))}px`;
  };

  const closeSearchPanel = () => {
    searchRequestId += 1;
    resultsPanel.classList.remove('is-visible');
    searchInputs.forEach((input) => {
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
    });
    activeSearchInput = null;
    activeResults = [];
    activeResultIndex = -1;
  };

  const selectSearchResult = (index) => {
    const options = Array.from(resultsPanel.querySelectorAll('[role="option"]'));
    if (!options.length) return;
    activeResultIndex = (index + options.length) % options.length;
    options.forEach((option, optionIndex) => {
      const selected = optionIndex === activeResultIndex;
      option.setAttribute('aria-selected', String(selected));
      if (selected) {
        activeSearchInput.setAttribute('aria-activedescendant', option.id);
        option.scrollIntoView({ block: 'nearest' });
      }
    });
  };

  const renderSearchResults = (items, query, language) => {
    const terms = normalizeSearchText(query).split(' ').filter(Boolean);
    const messages = searchMessages[language] || searchMessages.en;
    const matches = items.map((item) => {
      if (!terms.every((term) => item.searchText.includes(term))) return null;
      const title = normalizeSearchText(item.title);
      let score = terms.filter((term) => title.includes(term)).length * 3;
      if (title.startsWith(normalizeSearchText(query))) score += 8;
      else if (title.includes(normalizeSearchText(query))) score += 5;
      return { item, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 7);

    resultsPanel.replaceChildren();
    activeResults = matches.map((match) => match.item);
    activeResultIndex = -1;

    if (!matches.length) {
      const emptyMessage = document.createElement('div');
      emptyMessage.className = 'search-empty';
      emptyMessage.textContent = messages.empty;
      resultsPanel.appendChild(emptyMessage);
    } else {
      matches.forEach(({ item }, index) => {
        const option = document.createElement('div');
        option.className = 'search-result-option';
        option.id = `navbar-search-result-${index}`;
        option.setAttribute('role', 'option');
        option.setAttribute('aria-selected', 'false');
        option.dataset.resultIndex = String(index);

        const title = document.createElement('span');
        title.className = 'search-result-title';
        title.textContent = item.title;

        const category = document.createElement('span');
        category.className = 'search-result-category';
        category.textContent = item.category;

        const description = document.createElement('span');
        description.className = 'search-result-description';
        description.textContent = item.description;

        option.append(title, category, description);
        resultsPanel.appendChild(option);
      });
    }

    resultsPanel.setAttribute('aria-label', messages.label);
    resultsPanel.classList.add('is-visible');
    activeSearchInput.setAttribute('aria-expanded', 'true');
    positionSearchPanel();
  };

  const showSearchMessage = (message, input) => {
    resultsPanel.replaceChildren();
    const status = document.createElement('div');
    status.className = 'search-empty';
    status.textContent = message;
    resultsPanel.appendChild(status);
    resultsPanel.classList.add('is-visible');
    input.setAttribute('aria-expanded', 'true');
    positionSearchPanel();
  };

  // البحث بعد مهلة قصيرة لتقليل التحديثات أثناء الكتابة السريعة.
  const runNavbarSearch = async (input) => {
    const query = input.value.trim();
    activeSearchInput = input;
    const requestId = ++searchRequestId;
    if (!query) {
      closeSearchPanel();
      return [];
    }

    const language = getLanguage();
    showSearchMessage((searchMessages[language] || searchMessages.en).loading, input);
    try {
      const items = await buildSearchIndex(language);
      if (requestId !== searchRequestId || activeSearchInput !== input) return [];
      renderSearchResults(items, query, language);
      return activeResults;
    } catch (error) {
      if (requestId !== searchRequestId) return [];
      showSearchMessage((searchMessages[language] || searchMessages.en).empty, input);
      return [];
    }
  };

  // تنفيذ البحث من الأيقونة بنفس نتيجة Enter، بما في ذلك انتظار اكتمال البحث.
  const submitNavbarSearch = async (input) => {
    window.clearTimeout(searchTimer);
    input.focus();
    const results = await runNavbarSearch(input);
    if (!results.length || activeSearchInput !== input) return;
    const selectedIndex = activeResultIndex < 0 ? 0 : activeResultIndex;
    window.location.assign(results[selectedIndex].url);
  };

  searchInputs.forEach((input) => {
    const searchButton = input.closest('.search-box')?.querySelector('.search-icon');
    if (searchButton) {
      searchButton.setAttribute('aria-label', input.placeholder || 'Search');
      searchButton.addEventListener('click', () => submitNavbarSearch(input));
    }

    input.addEventListener('focus', () => {
      activeSearchInput = input;
      if (input.value.trim()) runNavbarSearch(input);
    });
    input.addEventListener('input', () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => runNavbarSearch(input), 120);
    });
    input.addEventListener('keydown', (event) => {
      const options = resultsPanel.querySelectorAll('[role="option"]');
      if (event.key === 'ArrowDown' && options.length) {
        event.preventDefault();
        selectSearchResult(activeResultIndex + 1);
      } else if (event.key === 'ArrowUp' && options.length) {
        event.preventDefault();
        selectSearchResult(activeResultIndex < 0 ? options.length - 1 : activeResultIndex - 1);
      } else if (event.key === 'Enter' && options.length) {
        event.preventDefault();
        const selectedIndex = activeResultIndex < 0 ? 0 : activeResultIndex;
        window.location.assign(activeResults[selectedIndex].url);
      } else if (event.key === 'Escape') {
        closeSearchPanel();
      }
    });
  });

  resultsPanel.addEventListener('pointermove', (event) => {
    const option = event.target.closest('[role="option"]');
    if (option) selectSearchResult(Number(option.dataset.resultIndex));
  });
  resultsPanel.addEventListener('click', (event) => {
    const option = event.target.closest('[role="option"]');
    if (!option) return;
    const result = activeResults[Number(option.dataset.resultIndex)];
    if (result) window.location.assign(result.url);
  });
  document.addEventListener('pointerdown', (event) => {
    if (!resultsPanel.contains(event.target) && !searchInputs.some((input) => input === event.target)) closeSearchPanel();
  });
  window.addEventListener('scroll', closeSearchPanel, { passive: true });
  window.addEventListener('resize', closeSearchPanel);
});
