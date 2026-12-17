(() => {
  const RELEASE_FALLBACK_VERSION = 'v1.0.81';
  const LATEST_RELEASE_DOWNLOAD_BASE = 'https://github.com/wertyy111/Vesper-Launcher-Releases/releases/latest/download';
  const LATEST_MANIFEST_URL = `${LATEST_RELEASE_DOWNLOAD_BASE}/manifest.json`;
  const RELEASES_LIST_API = 'https://api.github.com/repos/wertyy111/Vesper-Launcher-Releases/releases?per_page=6';

  const fallbackAssets = {
    'windows-exe': `${LATEST_RELEASE_DOWNLOAD_BASE}/VesperLauncher-windows-amd64.exe`,
    'windows-zip': `${LATEST_RELEASE_DOWNLOAD_BASE}/VesperLauncher-windows-amd64.zip`,
    'darwin-arm64': `${LATEST_RELEASE_DOWNLOAD_BASE}/VesperLauncher-darwin-arm64.dmg`,
    'darwin-amd64': `${LATEST_RELEASE_DOWNLOAD_BASE}/VesperLauncher-darwin-amd64.dmg`,
    'darwin-zip': `${LATEST_RELEASE_DOWNLOAD_BASE}/VesperLauncher-darwin-arm64.zip`,
    'linux-appimage': `${LATEST_RELEASE_DOWNLOAD_BASE}/VesperLauncher-linux-amd64.AppImage`,
    'linux-deb': `${LATEST_RELEASE_DOWNLOAD_BASE}/vesper-launcher_1.0.81_amd64.deb`,
    'linux-bin': `${LATEST_RELEASE_DOWNLOAD_BASE}/VesperLauncher-linux-amd64`,
    'linux-tgz': `${LATEST_RELEASE_DOWNLOAD_BASE}/VesperLauncher-linux-amd64.tar.gz`,
  };

  let activeReleaseTag = RELEASE_FALLBACK_VERSION;
  let activeReleaseDate = '';
  let cachedNewsItems = null;

  const translations = {
    ru: {
      pageTitle: 'Vesper Launcher — Минималистичный лаунчер для Minecraft',
      'a11y.skip': 'Перейти к содержимому',
      'nav.overview': 'Обзор',
      'nav.features': 'Возможности',
      'nav.news': 'Новости',
      'nav.download': 'Скачать',
      'hero.platforms': 'Windows, macOS и Linux',
      'hero.title': 'Minecraft,\nбез лишнего шума.',
      'hero.subtitle':
        'Лёгкий лаунчер на Go с интерфейсом Liquid Glass, автообновлением перед запуском, облачными скинами и поддержкой модов в один клик.',
      'hero.cta': 'Скачать для',
      'hero.preview': 'Смотреть интерфейс',
      'preview.profiles': 'ПРОФИЛИ',
      'preview.ready': 'ГОТОВ',
      'preview.running': 'ЗАПУЩЕН',
      'preview.version': 'ВЕРСИЯ',
      'preview.mods': 'МОДЫ',
      'preview.ram': 'ПАМЯТЬ',
      'preview.java': 'JAVA',
      'preview.idle': 'Ожидание запуска...',
      'preview.launch': 'Запустить',
      'preview.launching': 'Запуск...',
      'preview.step1': 'Проверка окружения JVM...',
      'preview.step2': 'Синхронизация скина и модов...',
      'preview.step3': 'Игра запущена. Приятной сессии.',
      'features.heading': 'Ничего лишнего. Только суть.',
      'features.f1.title': 'Ядро на Go & автообновление',
      'features.f1.desc':
        'Лёгкий бинарный файл без .NET-рантайма и тяжёлого Electron. Быстрый старт и проверка обновлений прямо перед открытием лаунчера.',
      'features.f2.title': 'Все загрузчики и патчер 1.16.5',
      'features.f2.desc':
        'Автоустановка Vanilla, Fabric, Forge, NeoForge и OptiFine, включая встроенный патчер OptiFine 1.16.5 и подбор нужной версии Java.',
      'features.f3.title': 'Аккаунты, скины и друзья',
      'features.f3.desc':
        'Облачный профиль Vesper на Cloudflare Workers с синхронизацией скинов, системой друзей, подключением к миру и входом через Microsoft OAuth.',
      'features.f4.title': 'Моды и сборки',
      'features.f4.desc':
        'Встроенный каталог Modrinth и CurseForge для модов, ресурс-паков и шейдеров. Автоматический подбор зависимостей и импорт готовых сборок.',
      'news.heading': 'Новости и обновления',
      'news.subtitle':
        'Актуальный журнал релизов и изменений — обновляется автоматически из официального канала Vesper.',
      'news.syncing': 'Синхронизация релизов…',
      'news.synced': 'Актуально',
      'specs.s1.kicker': 'Архитектура',
      'specs.s1.title': 'Нативный Go + WebView',
      'specs.s1.desc':
        'Никакого Electron и лишних мегабайт в оперативной памяти. Лаунчер стартует за доли секунды и не нагружает систему во время игры.',
      'specs.s2.kicker': 'Java и библиотеки',
      'specs.s2.title': 'Автоподбор окружения',
      'specs.s2.desc':
        'Автоматическая загрузка нужной версии Java (8, 17, 21) под выбранную версию Minecraft и проверка целостности файлов перед запуском.',
      'specs.s3.kicker': 'Сеть и скины',
      'specs.s3.title': 'Совместная игра',
      'specs.s3.desc':
        'Список друзей, быстрое подключение к миру и собственная система скинов Vesper без сторонних костылей.',
      'download.title': 'Готовы к запуску?',
      'download.desc':
        'Выберите свою платформу и удобный формат. Автоматические обновления и встроенная проверка Java уже внутри.',
      'download.allReleases': 'Все релизы на GitHub →',
      'download.btn.download': 'Скачать',
      'footer.disclaimer': 'Не является официальным продуктом Mojang.',
      'footer.mist': 'Эффект:',
      'footer.mistOn': 'вкл',
      'footer.mistOff': 'выкл',
    },
    en: {
      pageTitle: 'Vesper Launcher — Minimalist Minecraft Launcher',
      'a11y.skip': 'Skip to content',
      'nav.overview': 'Overview',
      'nav.features': 'Features',
      'nav.news': 'News',
      'nav.download': 'Download',
      'hero.platforms': 'Windows, macOS & Linux',
      'hero.title': 'Minecraft,\nstripped to essentials.',
      'hero.subtitle':
        'Lightweight Go launcher with Liquid Glass visuals, startup auto-updates, cloud skins, and one-click mod installation.',
      'hero.cta': 'Download for',
      'hero.preview': 'Preview interface',
      'preview.profiles': 'PROFILES',
      'preview.ready': 'READY',
      'preview.running': 'RUNNING',
      'preview.version': 'VERSION',
      'preview.mods': 'MODS',
      'preview.ram': 'MEMORY',
      'preview.java': 'JAVA',
      'preview.idle': 'Waiting to launch...',
      'preview.launch': 'Launch',
      'preview.launching': 'Launching...',
      'preview.step1': 'Verifying JVM runtime...',
      'preview.step2': 'Syncing skin & mods...',
      'preview.step3': 'Instance running. Enjoy your session.',
      'features.heading': 'Nothing extra. Just the core.',
      'features.f1.title': 'Go core & auto-updater',
      'features.f1.desc':
        'Single native binary without heavy .NET or Electron overhead. Instant startup with background update check before opening the launcher.',
      'features.f2.title': 'All loaders & 1.16.5 patcher',
      'features.f2.desc':
        'Built-in Vanilla, Fabric, Forge, NeoForge, and OptiFine installer, including an automated OptiFine 1.16.5 patcher and Java version matching.',
      'features.f3.title': 'Accounts, skins & friends',
      'features.f3.desc':
        'Vesper cloud profiles backed by Cloudflare Workers with skin sync, friends list, world join, and Microsoft OAuth login.',
      'features.f4.title': 'Mods & modpacks',
      'features.f4.desc':
        'Built-in Modrinth and CurseForge browser for mods, resource packs, and shaders with automatic dependency resolution.',
      'news.heading': 'News & updates',
      'news.subtitle':
        'Live release changelog and announcements — automatically synced from the official Vesper release channel.',
      'news.syncing': 'Syncing releases…',
      'news.synced': 'Up to date',
      'specs.s1.kicker': 'Architecture',
      'specs.s1.title': 'Native Go + WebView',
      'specs.s1.desc':
        'Zero Electron bloat in RAM. The launcher starts in a fraction of a second and stays light while you play.',
      'specs.s2.kicker': 'Java & runtime',
      'specs.s2.title': 'Automatic environment',
      'specs.s2.desc':
        'Automatically fetches the required Java version (8, 17, 21) for your Minecraft build and verifies file integrity.',
      'specs.s3.kicker': 'Multiplayer & skins',
      'specs.s3.title': 'Play with friends',
      'specs.s3.desc':
        'Friends list, quick world join, and Vesper native skin system built directly into the launcher.',
      'download.title': 'Ready to launch?',
      'download.desc':
        'Choose your platform and preferred package format. Automatic updates and built-in Java runtime detection included.',
      'download.allReleases': 'All GitHub releases →',
      'download.btn.download': 'Download',
      'footer.disclaimer': 'Not an official Mojang product.',
      'footer.mist': 'Effect:',
      'footer.mistOn': 'on',
      'footer.mistOff': 'off',
    },
  };

  let currentLang = 'ru';

  function formatCleanVersion(tag) {
    return String(tag || RELEASE_FALLBACK_VERSION).replace(/^v/i, '');
  }

  function syncReleaseTagText() {
    const heroBadge = document.getElementById('release-version-badge');
    const downloadTag = document.getElementById('download-release-tag');
    const syncStatus = document.getElementById('news-sync-status');
    const updatedAtEl = document.getElementById('download-updated-at');
    const cleanVer = formatCleanVersion(activeReleaseTag);

    if (heroBadge) {
      heroBadge.textContent = currentLang === 'ru' ? `Версия ${cleanVer}` : `Version ${cleanVer}`;
    }
    if (downloadTag) {
      downloadTag.textContent = currentLang === 'ru' ? `Версия ${cleanVer}` : `Version ${cleanVer}`;
    }
    if (syncStatus && syncStatus.dataset.synced === '1') {
      syncStatus.textContent = `${translations[currentLang]['news.synced']} · ${cleanVer}`;
    }
    if (updatedAtEl && activeReleaseDate) {
      updatedAtEl.textContent =
        currentLang === 'ru'
          ? `Обновлено: ${activeReleaseDate}`
          : `Updated: ${activeReleaseDate}`;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (key === 'hero.title') {
          el.style.whiteSpace = 'pre-line';
        }
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.classList.toggle('is-active', opt.dataset.lang === lang);
    });

    syncReleaseTagText();
    renderNews(cachedNewsItems);
    syncMistLabel();
  }

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'ru' ? 'en' : 'ru');
    });
  }

  // OS & Architecture Detection -> direct download link
  function detectOS() {
    const ua = navigator.userAgent.toLowerCase();
    const platform = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
    if (platform.includes('mac') || ua.includes('macintosh')) return 'macOS';
    if (platform.includes('linux') || ua.includes('linux')) return 'Linux';
    return 'Windows';
  }

  function getPrimaryAssetKeyForOS(os) {
    if (os === 'Linux') return 'linux-appimage';
    if (os === 'macOS') {
      const arch = String(navigator.userAgentData?.architecture || '').toLowerCase();
      return arch === 'x86' ? 'darwin-amd64' : 'darwin-arm64';
    }
    return 'windows-exe';
  }

  const detectedOS = detectOS();
  const osLabel = document.getElementById('detected-os-label');
  const heroDownloadBtn = document.getElementById('hero-download-btn');
  const primaryHeroKey = getPrimaryAssetKeyForOS(detectedOS);

  if (osLabel) osLabel.textContent = detectedOS;
  if (heroDownloadBtn && fallbackAssets[primaryHeroKey]) {
    heroDownloadBtn.href = fallbackAssets[primaryHeroKey];
  }

  document.querySelectorAll('.platform-card').forEach((card) => {
    if (card.dataset.os === detectedOS) {
      card.classList.add('is-highlighted');
    }
  });

  function formatMb(bytes) {
    if (!bytes || bytes <= 0) return '';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function renderNews(items) {
    const grid = document.getElementById('news-grid');
    if (!grid || !Array.isArray(items) || items.length === 0) return;

    grid.textContent = '';
    items.slice(0, 3).forEach((item) => {
      const card = document.createElement('article');
      card.className = 'news-card';

      const meta = document.createElement('div');
      meta.className = 'news-card-meta';

      const tag = document.createElement('span');
      tag.className = 'news-tag';
      tag.textContent = item.tag || (currentLang === 'ru' ? 'Релиз' : 'Release');

      const date = document.createElement('span');
      date.className = 'news-date';
      date.textContent = item.date || '';

      meta.append(tag, date);

      const title = document.createElement('h3');
      title.className = 'news-card-title';
      title.textContent = item.title || '';

      const desc = document.createElement('p');
      desc.className = 'news-card-desc';
      desc.textContent = item.desc || '';

      card.append(meta, title, desc);
      grid.appendChild(card);
    });
  }

  function extractReleaseSummary(body) {
    if (!body) return '';
    const lines = body
      .split(/\r?\n/)
      .map((l) => l.replace(/^[-*•#\s]+/, '').trim())
      .filter((l) => l.length > 8 && !/^https?:\/\//i.test(l));
    return lines.slice(0, 2).join(' · ').slice(0, 190);
  }

  async function hydrateLatestRelease() {
    try {
      const [releasesResp, manifestResp] = await Promise.allSettled([
        fetch(RELEASES_LIST_API, { headers: { Accept: 'application/vnd.github+json' } }),
        fetch(LATEST_MANIFEST_URL, { cache: 'no-store' }),
      ]);

      let releases = [];
      if (releasesResp.status === 'fulfilled' && releasesResp.value.ok) {
        const parsed = await releasesResp.value.json();
        if (Array.isArray(parsed)) {
          releases = parsed.filter((r) => !r.draft);
        }
      }

      let manifest = null;
      if (manifestResp.status === 'fulfilled' && manifestResp.value.ok) {
        manifest = await manifestResp.value.json();
      }

      const latestRelease = releases[0] || null;
      if (manifest?.version) {
        activeReleaseTag = manifest.version;
      } else if (latestRelease?.tag_name) {
        activeReleaseTag = latestRelease.tag_name;
      }

      if (manifest?.release_date) {
        activeReleaseDate = manifest.release_date;
      } else if (latestRelease?.published_at) {
        activeReleaseDate = latestRelease.published_at.slice(0, 10);
      }

      const syncStatus = document.getElementById('news-sync-status');
      if (syncStatus) syncStatus.dataset.synced = '1';
      syncReleaseTagText();

      // Resolve each OS/format from the newest release that contains it (prevents 404s if a release omitted a platform)
      const matchers = {
        'windows-exe': (name) => /^VesperLauncher-windows-amd64\.exe$/i.test(name),
        'windows-zip': (name) => /^VesperLauncher-windows-amd64\.zip$/i.test(name),
        'darwin-arm64': (name) => /^VesperLauncher-darwin-arm64\.dmg$/i.test(name),
        'darwin-amd64': (name) => /^VesperLauncher-darwin-amd64\.dmg$/i.test(name),
        'darwin-zip': (name) => /^VesperLauncher-darwin.*\.zip$/i.test(name),
        'linux-appimage': (name) => /\.AppImage$/i.test(name),
        'linux-deb': (name) => /\.deb$/i.test(name),
        'linux-tgz': (name) => /^VesperLauncher-linux-amd64\.tar\.gz$/i.test(name),
        'linux-bin': (name) => /^VesperLauncher-linux-amd64$/i.test(name),
      };

      Object.entries(matchers).forEach(([key, testFn]) => {
        let foundAsset = null;
        let foundTag = '';
        for (const rel of releases) {
          const hit = (rel.assets || []).find((a) => a?.name && testFn(a.name));
          if (hit?.browser_download_url) {
            foundAsset = hit;
            foundTag = rel.tag_name || '';
            break;
          }
        }

        const links = document.querySelectorAll(`[data-asset="${key}"]`);
        const sizeBadges = document.querySelectorAll(`[data-asset-size="${key}"]`);

        if (foundAsset) {
          links.forEach((link) => {
            link.href = foundAsset.browser_download_url;
            link.classList.remove('is-unavailable');
            link.removeAttribute('aria-disabled');
          });
          if (key === primaryHeroKey && heroDownloadBtn) {
            heroDownloadBtn.href = foundAsset.browser_download_url;
          }
          const mb = formatMb(foundAsset.size);
          const tagSuffix =
            foundTag && latestRelease?.tag_name && foundTag !== latestRelease.tag_name
              ? `${formatCleanVersion(foundTag)} · `
              : '';
          sizeBadges.forEach((el) => {
            el.textContent = `${tagSuffix}${mb}`.trim();
          });
        } else if (releases.length > 0) {
          // Checked recent releases and this package format isn't published yet
          links.forEach((link) => {
            link.classList.add('is-unavailable');
            link.setAttribute('aria-disabled', 'true');
            link.removeAttribute('href');
          });
          sizeBadges.forEach((el) => {
            el.textContent = currentLang === 'ru' ? 'Скоро' : 'Soon';
          });
        }
      });

      // Build auto-updated News cards from manifest.news + GitHub releases
      const newsItems = [];
      if (Array.isArray(manifest?.news)) {
        manifest.news.forEach((n) => {
          if (n?.title || n?.text) {
            newsItems.push({
              tag: n.tag || (currentLang === 'ru' ? 'Новость' : 'News'),
              date: n.date || activeReleaseDate || formatCleanVersion(activeReleaseTag),
              title: n.title || `Vesper ${formatCleanVersion(activeReleaseTag)}`,
              desc: n.text || '',
            });
          }
        });
      }

      releases.forEach((rel) => {
        if (newsItems.length >= 3) return;
        const summary = extractReleaseSummary(rel.body);
        newsItems.push({
          tag: currentLang === 'ru' ? 'Релиз' : 'Release',
          date: formatCleanVersion(rel.tag_name),
          title: rel.name || `Vesper ${formatCleanVersion(rel.tag_name)}`,
          desc:
            summary ||
            (currentLang === 'ru'
              ? 'Обновление стабильности, оптимизация запуска и актуальные сборки для поддерживаемых ОС.'
              : 'Stability improvements, launch optimizations, and updated builds for supported platforms.'),
        });
      });

      if (newsItems.length > 0) {
        cachedNewsItems = newsItems;
        renderNews(cachedNewsItems);
      }
    } catch {
      // Static fallback content and latest redirect URLs stay active if offline.
    }
  }

  // Interactive Launcher Preview
  const profiles = {
    vanilla: {
      title: 'Vanilla+',
      loader: 'FABRIC 0.16.10',
      version: '1.21.4',
      mods: '14',
      ram: '4096 MB',
      java: 'Temurin 21',
    },
    optifine1165: {
      title: 'ForgeOptiFine',
      loader: 'FORGE 36.2.42 + OPTIFINE G6',
      version: '1.16.5',
      mods: '32',
      ram: '4096 MB',
      java: 'Temurin 8',
    },
    create: {
      title: 'Create: NeoForge',
      loader: 'NEOFORGE 21.1',
      version: '1.21.1',
      mods: '86',
      ram: '6144 MB',
      java: 'Temurin 21',
    },
  };

  const previewTitle = document.getElementById('preview-title');
  const previewLoader = document.getElementById('preview-loader');
  const previewVersion = document.getElementById('preview-version');
  const previewMods = document.getElementById('preview-mods');
  const previewRam = document.getElementById('preview-ram');
  const previewJava = document.getElementById('preview-java');
  const previewLog = document.getElementById('preview-log');
  const previewStatus = document.getElementById('preview-status');
  const launchBtn = document.getElementById('preview-launch-btn');

  let launchTimers = [];

  function resetLaunchState() {
    launchTimers.forEach(clearTimeout);
    launchTimers = [];
    if (!launchBtn || !previewLog || !previewStatus) return;
    launchBtn.disabled = false;
    launchBtn.querySelector('span').textContent = translations[currentLang]['preview.launch'];
    previewStatus.textContent = translations[currentLang]['preview.ready'];
    previewLog.textContent = translations[currentLang]['preview.idle'];
  }

  document.querySelectorAll('.profile-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = profiles[btn.dataset.profile];
      if (!data) return;

      document.querySelectorAll('.profile-item').forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });

      previewTitle.textContent = data.title;
      previewLoader.textContent = data.loader;
      previewVersion.textContent = data.version;
      previewMods.textContent = data.mods;
      previewRam.textContent = data.ram;
      previewJava.textContent = data.java;

      resetLaunchState();
    });
  });

  if (launchBtn) {
    launchBtn.addEventListener('click', () => {
      const dict = translations[currentLang];
      launchBtn.disabled = true;
      launchBtn.querySelector('span').textContent = dict['preview.launching'];
      previewLog.textContent = dict['preview.step1'];

      launchTimers.push(
        setTimeout(() => {
          previewLog.textContent = translations[currentLang]['preview.step2'];
        }, 650)
      );

      launchTimers.push(
        setTimeout(() => {
          previewStatus.textContent = translations[currentLang]['preview.running'];
          previewLog.textContent = translations[currentLang]['preview.step3'];
        }, 1400)
      );

      launchTimers.push(
        setTimeout(() => {
          resetLaunchState();
        }, 4200)
      );
    });
  }

  // Mist Toggle
  const mistToggle = document.getElementById('mist-toggle');
  const mistState = document.getElementById('mist-state');

  function syncMistLabel() {
    if (!mistState || !window.VesperMist) return;
    const paused = window.VesperMist.isPaused();
    const dict = translations[currentLang];
    mistState.textContent = paused ? dict['footer.mistOff'] : dict['footer.mistOn'];
    mistToggle.setAttribute('aria-pressed', String(paused));
  }

  if (mistToggle) {
    mistToggle.addEventListener('click', () => {
      if (window.VesperMist) {
        window.VesperMist.toggle();
        syncMistLabel();
      }
    });
  }

  // Reveal sections on scroll (respecting reduced motion)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Subtle 3D tilt on launcher window
  const motionReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const spotlightEls = document.querySelectorAll('.launcher-window');
  spotlightEls.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);

      if (el.classList.contains('launcher-window') && !motionReduce.matches) {
        const rx = ((y / rect.height) - 0.5) * -3.5;
        const ry = ((x / rect.width) - 0.5) * 3.5;
        el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
    });

    if (el.classList.contains('launcher-window')) {
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    }
  });

  // Full-width header curtain on scroll (zero layout jump)
  const siteHeader = document.getElementById('site-header');
  if (siteHeader) {
    const onScroll = () => {
      siteHeader.classList.toggle('is-curtain', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  applyLanguage('ru');
  void hydrateLatestRelease();
})();
