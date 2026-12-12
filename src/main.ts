import './style.css';
import { PORTAL_DATA, SITE_CONFIG, type NewsItem } from './data';
import { openResumeModal } from './resumeModal';

let activeNewsCategory = 'Todas';
let activeBusinessCategory = 'Todos';
let isRadioPlaying = false;
let radioStatus = 'Transmissão digital 24h';
let radioVolume = 0.85;
let weatherInfo = { temp: '--°C', desc: 'Carregando...', humidity: '--%' };

const radioAudio = new Audio(SITE_CONFIG.radioStreamUrl);
radioAudio.preload = 'none';
radioAudio.volume = radioVolume;

const ICONS = {
  whatsapp: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  instagram: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
  facebook: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  youtube: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>`,
  radio: `<svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`,
  shieldCheck: `<svg class="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  newspaper: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>`,
  store: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg>`,
  clock: `<svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  sun: `<svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  phone: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mapPin: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  fileText: `<svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
  gift: `<svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>`,
  arrowDown: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>`,
  play: `<svg class="h-6 w-6 shrink-0 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  pause: `<svg class="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`,
  volume: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  close: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
};

function waLink(message: string, phone = SITE_CONFIG.whatsappNumber): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function getWeatherLabel(code: number): string {
  if (code === 0) return 'Céu limpo';
  if (code <= 3) return 'Parcialmente nublado';
  if (code <= 48) return 'Neblina';
  if (code <= 67) return 'Chuva';
  if (code <= 82) return 'Pancadas de chuva';
  return 'Trovoadas';
}

async function fetchIracemaWeather(): Promise<void> {
  try {
    const url =
      'https://api.open-meteo.com/v1/forecast?latitude=-5.8025&longitude=-38.3044&current=temperature_2m,relative_humidity_2m,weather_code&timezone=America%2FFortaleza';
    const res = await fetch(url);
    if (!res.ok) throw new Error('Falha clima');
    const json = await res.json();
    const current = json.current;
    weatherInfo = {
      temp: `${Math.round(current.temperature_2m)}°C`,
      desc: getWeatherLabel(current.weather_code),
      humidity: `${current.relative_humidity_2m}%`,
    };
  } catch {
    weatherInfo = { temp: '31°C', desc: 'Ensolarado', humidity: '52%' };
  }
  updateLiveWidgetsDOM();
}

function updateLiveWidgetsDOM(): void {
  const clockEl = document.getElementById('live-clock');
  const dateEl = document.getElementById('live-date');
  if (clockEl && dateEl) {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString('pt-BR', {
      timeZone: 'America/Fortaleza',
      hour: '2-digit',
      minute: '2-digit',
    });
    dateEl.textContent = now.toLocaleDateString('pt-BR', {
      timeZone: 'America/Fortaleza',
      weekday: 'short',
      day: '2-digit',
      month: 'short',
    });
  }

  const tempEl = document.getElementById('weather-temp');
  const descEl = document.getElementById('weather-desc');
  if (tempEl && descEl) {
    tempEl.textContent = weatherInfo.temp;
    descEl.textContent = `${weatherInfo.desc} • Umidade ${weatherInfo.humidity}`;
  }

  const radioStatusEl = document.getElementById('radio-status-text');
  const radioHeroLabel = document.getElementById('radio-hero-label');
  const radioNavLabel = document.getElementById('radio-nav-label');
  const cardRadioAction = document.getElementById('card-radio-action');
  const playerRadioStatus = document.getElementById('player-radio-status');
  const playerRadioIcon = document.getElementById('player-radio-icon');
  const playerLiveDot = document.getElementById('player-live-dot');
  if (radioStatusEl) radioStatusEl.textContent = radioStatus;
  if (radioHeroLabel) radioHeroLabel.textContent = isRadioPlaying ? 'Pausar Web Rádio' : 'Ouvir Web Rádio';
  if (radioNavLabel) radioNavLabel.textContent = isRadioPlaying ? 'Pausar Rádio' : 'Ouvir Rádio';
  if (cardRadioAction) cardRadioAction.textContent = isRadioPlaying ? 'Pausar transmissão' : 'Ouvir ao vivo';
  if (playerRadioStatus) playerRadioStatus.textContent = radioStatus;
  if (playerRadioIcon) playerRadioIcon.innerHTML = isRadioPlaying ? ICONS.pause : ICONS.play;
  if (playerLiveDot) {
    playerLiveDot.className = isRadioPlaying
      ? 'h-2.5 w-2.5 rounded-full bg-brand-bright animate-pulse'
      : 'h-2.5 w-2.5 rounded-full bg-white/40';
  }
}

async function toggleRadio(): Promise<void> {
  if (isRadioPlaying) {
    radioAudio.pause();
    isRadioPlaying = false;
    radioStatus = 'Transmissão pausada';
    updateLiveWidgetsDOM();
    return;
  }

  try {
    radioStatus = 'Conectando transmissão...';
    updateLiveWidgetsDOM();
    await radioAudio.play();
    isRadioPlaying = true;
    radioStatus = 'NO AR • Web Rádio Serrana';
  } catch {
    isRadioPlaying = false;
    radioStatus = 'Clique novamente para ouvir';
  }
  updateLiveWidgetsDOM();
}

function openNewsModal(item: NewsItem): void {
  const modal = document.getElementById('news-modal');
  const body = document.getElementById('news-modal-body');
  if (!modal || !body) return;

  const shareText = `${item.title} — Leia na Folha Serrana TV: ${SITE_CONFIG.website}`;
  body.innerHTML = `
    <div class="relative h-64 sm:h-80 w-full overflow-hidden rounded-t-3xl">
      <img src="${item.image}" alt="${item.title}" class="h-full w-full object-cover" />
      <div class="absolute inset-0 bg-linear-to-t from-brand-night/95 via-brand-night/30 to-transparent"></div>
      <span class="absolute top-5 left-5 rounded-lg bg-brand-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
        ${item.category}
      </span>
      <button id="close-news-modal" class="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md hover:bg-black/75 transition cursor-pointer" aria-label="Fechar">
        ${ICONS.close}
      </button>
      <div class="absolute bottom-5 left-6 right-6 text-white">
        <p class="text-xs font-medium text-brand-mint">${item.date} • Iracema-CE</p>
        <h3 class="mt-1 font-display text-xl sm:text-2xl font-extrabold leading-snug">${item.title}</h3>
      </div>
    </div>
    <div class="p-6 sm:p-8 space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 text-xs">
        <div class="flex items-center gap-2.5">
          <img src="${SITE_CONFIG.reporterImage}" alt="${SITE_CONFIG.reporterName}" class="h-9 w-9 rounded-full object-cover object-top ring-2 ring-brand-primary/30" />
          <span class="font-semibold text-brand-ink">${SITE_CONFIG.reporterSignature}</span>
        </div>
        <a href="${waLink(shareText)}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-brand-primary px-4 py-2 font-bold text-white hover:bg-brand-forest transition">
          ${ICONS.whatsapp}
          <span>Compartilhar</span>
        </a>
      </div>
      <div class="space-y-4 text-brand-muted leading-relaxed text-[15px]">
        ${item.content
      .split('\n\n')
      .map((p) => `<p>${p}</p>`)
      .join('')}
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.getElementById('close-news-modal')?.addEventListener('click', closeNewsModal);
}

function closeNewsModal(): void {
  const modal = document.getElementById('news-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderApp(): void {
  const app = document.getElementById('app');
  if (!app) return;

  const newsCategories = ['Todas', ...Array.from(new Set(PORTAL_DATA.news.map((n) => n.category)))];
  const filteredNews =
    activeNewsCategory === 'Todas'
      ? PORTAL_DATA.news
      : PORTAL_DATA.news.filter((n) => n.category === activeNewsCategory);

  const bizCategories = ['Todos', ...Array.from(new Set(PORTAL_DATA.businesses.map((b) => b.category)))];
  const filteredBusinesses =
    activeBusinessCategory === 'Todos'
      ? PORTAL_DATA.businesses
      : PORTAL_DATA.businesses.filter((b) => b.category === activeBusinessCategory);

  const reelsSpots = PORTAL_DATA.tourism.slice(0, 4);

  app.innerHTML = `
    <div class="font-sans text-brand-ink print:hidden">

      <!-- NAVBAR ESCURA FIXA AMPLIADA E ALINHADA À LARGURA TOTAL -->
      <header class="fixed top-0 inset-x-0 z-40 bg-brand-night/95 backdrop-blur-md border-b border-white/10">
        <div class="mx-auto flex max-w-[1480px] items-center justify-between px-6 sm:px-10 lg:px-14 py-3">
          <a href="#inicio" class="flex items-center gap-4">
            <img src="/logo.webp" alt="Folha Serrana TV" class="h-18 w-18 sm:h-22 sm:w-22 rounded-full object-contain bg-white/95 p-0.5 shadow-lg" />
            <div class="leading-none">
              <span class="block font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                FOLHA <span class="text-brand-mint">SERRANA</span>
              </span>
              <span class="mt-1.5 block text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-white/65">
                TV & WEB RÁDIO
              </span>
            </div>
          </a>

          <nav class="hidden lg:flex items-center gap-9 text-sm xl:text-base font-semibold text-white/85">
            <a href="#sobre" class="hover:text-brand-mint transition">Sobre Nós</a>
            <a href="#noticias" class="hover:text-brand-mint transition">Notícias</a>
            <a href="#guia" class="hover:text-brand-mint transition">Guia Comercial</a>
            <a href="#galeria" class="hover:text-brand-mint transition">Na Prática</a>
            <a href="#servicos" class="hover:text-brand-mint transition">Serviços</a>
          </nav>

          <button
            id="nav-radio-btn"
            class="inline-flex items-center gap-2.5 rounded-full bg-brand-bright px-7 py-3 text-sm sm:text-base font-bold text-white shadow-[0_0_26px_rgba(34,197,94,0.45)] hover:bg-brand-primary transition cursor-pointer"
          >
            ${ICONS.radio}
            <span id="radio-nav-label">${isRadioPlaying ? 'Pausar Rádio' : 'Ouvir Rádio'}</span>
          </button>
        </div>
      </header>

      <!-- HERO COM FOTO REAL DE IRACEMA-CE E CONTEÚDO ALINHADO À ESQUERDA -->
      <section id="inicio" class="relative min-h-[92vh] flex items-center pt-36 pb-28 overflow-hidden bg-brand-night text-white">
        <!-- Foto aérea real de Iracema-CE -->
        <img
          src="${SITE_CONFIG.heroImage}"
          alt="Vista aérea de Iracema-CE com Igreja Matriz e açude"
          fetchpriority="high"
          decoding="async"
          class="absolute inset-0 h-full w-full object-cover object-center"
        />

        <!-- Degradê suave para leitura sem esconder a cidade -->
        <div class="absolute inset-0 bg-linear-to-r from-brand-night/85 via-brand-night/45 to-brand-night/15"></div>
        <div class="absolute inset-0 bg-linear-to-t from-brand-night/55 via-transparent to-brand-night/35"></div>

        <!-- Faixa diagonal verde na esquerda -->
        <div class="pointer-events-none absolute inset-y-0 left-0 hidden sm:block sm:w-[34%] lg:w-[29%] bg-linear-to-b from-brand-primary/95 to-brand-forest/95 [clip-path:polygon(0_0,100%_0,74%_100%,0_100%)]"></div>

        <div class="relative z-10 mx-auto max-w-[1480px] w-full px-6 sm:px-10 lg:px-14">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-2.5 rounded-full bg-brand-night/85 px-5 py-2 text-xs font-bold uppercase tracking-wider text-brand-mint ring-1 ring-brand-mint/35 backdrop-blur-sm">
              ${ICONS.radio}
              <span>Iracema-CE • Um Canal a Serviço do Povo</span>
            </div>

            <h1 class="mt-6 font-display text-4xl sm:text-6xl lg:text-[68px] font-black leading-[1.04] tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
              <span class="block text-white">Notícias, Rádio e</span>
              <span class="block text-brand-light">Negócios de Iracema</span>
            </h1>

            <p class="mt-6 max-w-xl text-base sm:text-lg text-white/95 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              Informação diária de Iracema e do Vale do Jaguaribe, transmissão ao vivo da Web Rádio Serrana, guia do comércio local e serviços gratuitos para a comunidade.
            </p>

            <div class="mt-9 flex flex-wrap items-center gap-4">
              <button
                id="hero-radio-btn"
                class="inline-flex items-center gap-2.5 rounded-xl bg-brand-bright px-7 py-4 text-sm sm:text-base font-bold text-white shadow-[0_0_28px_rgba(34,197,94,0.45)] hover:bg-brand-primary transition cursor-pointer"
              >
                ${ICONS.radio}
                <span id="radio-hero-label">${isRadioPlaying ? 'Pausar Web Rádio' : 'Ouvir Web Rádio'}</span>
              </button>

              <a
                href="#noticias"
                class="inline-flex items-center gap-2.5 rounded-xl bg-brand-night/75 px-7 py-4 text-sm sm:text-base font-bold text-white ring-1 ring-white/25 backdrop-blur-md hover:bg-brand-night transition"
              >
                <span>Ver Últimas Notícias</span>
                ${ICONS.arrowDown}
              </a>
            </div>
          </div>
        </div>

        <!-- CURVA SUAVE NA BASE DO HERO -->
        <div class="pointer-events-none absolute bottom-0 inset-x-0 leading-none text-white">
          <svg viewBox="0 0 1440 70" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-10 sm:h-16" preserveAspectRatio="none">
            <path d="M0 28C420 75 1020 -10 1440 28V70H0V28Z" fill="currentColor" />
          </svg>
        </div>
      </section>

      <!-- PLAYER DA WEB RÁDIO LOGO ABAIXO DO HERO -->
      <section id="radio-player" class="bg-white pt-10 pb-4 px-6">
        <div class="mx-auto max-w-5xl">
          <div class="flex flex-col md:flex-row items-center justify-between gap-6 rounded-3xl bg-brand-night p-5 sm:p-6 text-white shadow-xl ring-1 ring-brand-primary/30">
            <div class="flex items-center gap-4 w-full md:w-auto">
              <button
                id="player-radio-btn"
                aria-label="Tocar ou pausar Web Rádio Serrana"
                class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-bright text-white shadow-[0_0_24px_rgba(34,197,94,0.45)] hover:bg-brand-primary hover:scale-105 transition cursor-pointer"
              >
                <span id="player-radio-icon">${isRadioPlaying ? ICONS.pause : ICONS.play}</span>
              </button>

              <div class="min-w-0">
                <div class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-mint">
                  <span id="player-live-dot" class="h-2.5 w-2.5 rounded-full ${isRadioPlaying ? 'bg-brand-bright animate-pulse' : 'bg-white/40'}"></span>
                  <span>Web Rádio Serrana • Ao Vivo</span>
                </div>
                <p id="player-radio-status" class="mt-1 truncate font-display text-base sm:text-lg font-extrabold text-white">
                  ${radioStatus}
                </p>
              </div>
            </div>

            <div class="flex flex-wrap sm:flex-nowrap items-center justify-between md:justify-end gap-4 w-full md:w-auto border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
              <div class="flex items-center gap-2.5 text-white/80">
                <span class="text-brand-mint">${ICONS.volume}</span>
                <input
                  id="player-volume"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value="${radioVolume}"
                  aria-label="Volume da rádio"
                  class="h-1.5 w-28 sm:w-32 cursor-pointer accent-brand-bright"
                />
              </div>

              <a
                href="${waLink('Olá Web Rádio Serrana! Gostaria de pedir uma música.')}"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white ring-1 ring-white/15 hover:bg-brand-primary transition"
              >
                ${ICONS.whatsapp}
                <span>Pedir Música</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- SEÇÃO SOBRE + BARRA AO VIVO (Hora Certa, Clima, Rádio, Redação) -->
      <section id="sobre" class="bg-white pt-14 pb-20 px-6">
        <div class="mx-auto max-w-5xl text-center">
          <div class="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-light text-brand-primary">
            ${ICONS.shieldCheck}
          </div>

          <h2 class="mt-5 font-display text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight">
            Informação com Credibilidade
          </h2>

          <div class="mx-auto mt-3.5 h-1 w-14 rounded-full bg-brand-primary"></div>

          <p class="mx-auto mt-5 max-w-2xl text-sm sm:text-base text-brand-muted leading-relaxed">
            A <strong class="font-bold text-brand-ink">Folha Serrana TV</strong> conecta a sede, os distritos e as comunidades rurais de Iracema-CE com jornalismo comunitário, programação ao vivo na Web Rádio, guia comercial completo e utilidade pública para toda a população.
          </p>

          <!-- 4 Indicadores em Tempo Real (limpo, só verde e branco) -->
          <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            <div class="rounded-2xl border border-brand-primary/15 bg-brand-soft p-5">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold uppercase tracking-wider text-brand-primary">Hora Certa</span>
                <span class="text-brand-primary">${ICONS.clock}</span>
              </div>
              <p id="live-clock" class="mt-2 font-display text-2xl font-extrabold text-brand-ink">--:--</p>
              <p id="live-date" class="mt-0.5 text-xs text-brand-muted capitalize">Iracema • Ceará</p>
            </div>

            <div class="rounded-2xl border border-brand-primary/15 bg-brand-soft p-5">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold uppercase tracking-wider text-brand-primary">Tempo Real</span>
                <span class="text-brand-primary">${ICONS.sun}</span>
              </div>
              <p id="weather-temp" class="mt-2 font-display text-2xl font-extrabold text-brand-ink">${weatherInfo.temp}</p>
              <p id="weather-desc" class="mt-0.5 text-xs text-brand-muted">${weatherInfo.desc}</p>
            </div>

            <div class="rounded-2xl border border-brand-primary/15 bg-brand-soft p-5">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold uppercase tracking-wider text-brand-primary">Web Rádio</span>
                <span class="text-brand-primary">${ICONS.radio}</span>
              </div>
              <p id="radio-status-text" class="mt-2 truncate text-sm font-bold text-brand-ink">${radioStatus}</p>
              <button
                id="card-radio-btn"
                class="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-forest transition cursor-pointer"
              >
                <span id="card-radio-action">${isRadioPlaying ? 'Pausar transmissão' : 'Ouvir ao vivo'}</span>
              </button>
            </div>

            <div class="rounded-2xl border border-brand-primary/15 bg-brand-soft p-5">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold uppercase tracking-wider text-brand-primary">Redação</span>
                <span class="text-brand-primary">${ICONS.phone}</span>
              </div>
              <a
                href="${waLink('Olá Folha Serrana TV! Gostaria de falar com a redação.')}"
                target="_blank"
                rel="noopener"
                class="mt-2 block font-display text-lg font-extrabold text-brand-forest hover:text-brand-primary transition"
              >
                ${SITE_CONFIG.whatsappDisplay}
              </a>
              <p class="mt-0.5 text-xs text-brand-muted">Envie pautas ou anuncie</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ÚLTIMAS NOTÍCIAS (padrão "Excelência em Serviços" com cards de foto full-bleed) -->
      <section id="noticias" class="bg-brand-soft py-20 px-6 border-y border-brand-primary/10">
        <div class="mx-auto max-w-6xl">
          <div class="text-center max-w-2xl mx-auto">
            <p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Jornalismo Regional
            </p>
            <h2 class="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight">
              Últimas Notícias de Iracema
            </h2>
            <p class="mt-3 text-sm text-brand-muted">
              Acompanhe tudo o que acontece na sede, nos distritos, na zona rural e no Vale do Jaguaribe.
            </p>
          </div>

          <div class="mt-8 flex flex-wrap justify-center gap-2">
            ${newsCategories
      .map(
        (cat) => `
              <button
                data-news-cat="${cat}"
                class="rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${activeNewsCategory === cat
            ? 'bg-brand-primary text-white shadow-sm'
            : 'bg-white text-brand-muted ring-1 ring-brand-primary/15 hover:text-brand-forest'
          }"
              >
                ${cat}
              </button>
            `
      )
      .join('')}
          </div>

          <div class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filteredNews
      .map(
        (item) => `
              <article
                data-read-news="${item.id}"
                class="group relative h-[360px] overflow-hidden rounded-2xl bg-brand-night shadow-md cursor-pointer"
              >
                <img
                  src="${item.image}"
                  alt="${item.title}"
                  loading="lazy"
                  decoding="async"
                  class="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div class="absolute inset-0 bg-linear-to-t from-brand-night/95 via-brand-night/45 to-transparent"></div>

                <span class="absolute top-4 right-4 rounded-full bg-brand-night/80 px-3 py-1 text-[11px] font-semibold text-brand-mint backdrop-blur-sm">
                  ${item.date}
                </span>

                <div class="absolute bottom-5 left-5 right-5 text-white">
                  <div class="flex items-start gap-3">
                    <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-bright text-brand-night shadow-sm">
                      ${ICONS.newspaper}
                    </div>
                    <div class="min-w-0">
                      <span class="text-[10px] font-bold uppercase tracking-wider text-brand-mint">${item.category}</span>
                      <h3 class="mt-0.5 font-display text-base font-bold leading-snug line-clamp-2 group-hover:text-brand-mint transition">
                        ${item.title}
                      </h3>
                    </div>
                  </div>
                  <p class="mt-3 text-xs text-white/80 line-clamp-2 leading-relaxed">
                    ${item.summary}
                  </p>
                </div>
              </article>
            `
      )
      .join('')}
          </div>
        </div>
      </section>

      <!-- GUIA COMERCIAL DE IRACEMA (mesmo padrão visual limpo) -->
      <section id="guia" class="bg-white py-20 px-6">
        <div class="mx-auto max-w-6xl">
          <div class="text-center max-w-2xl mx-auto">
            <p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Comércio & Empresas Locais
            </p>
            <h2 class="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight">
              Guia Comercial de Iracema
            </h2>
            <p class="mt-3 text-sm text-brand-muted">
              Encontre restaurantes, mercados, farmácias, pousadas e serviços locais com contato direto no WhatsApp.
            </p>
          </div>

          <div class="mt-8 flex flex-wrap justify-center gap-2">
            ${bizCategories
      .map(
        (cat) => `
              <button
                data-biz-cat="${cat}"
                class="rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${activeBusinessCategory === cat
            ? 'bg-brand-primary text-white shadow-sm'
            : 'bg-brand-soft text-brand-muted ring-1 ring-brand-primary/15 hover:text-brand-forest'
          }"
              >
                ${cat}
              </button>
            `
      )
      .join('')}
          </div>

          <div class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filteredBusinesses
      .map(
        (biz) => `
              <div class="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-lg transition">
                <div class="relative h-52 overflow-hidden">
                  <img src="${biz.image}" alt="${biz.name}" loading="lazy" decoding="async" class="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                  <div class="absolute inset-0 bg-linear-to-t from-brand-night/85 via-transparent to-transparent"></div>
                  <div class="absolute bottom-3.5 left-4 right-4 flex items-center gap-2.5 text-white">
                    <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-bright text-brand-night">
                      ${ICONS.store}
                    </div>
                    <div class="min-w-0">
                      <p class="text-[10px] font-bold uppercase tracking-wider text-brand-mint">${biz.category}</p>
                      <h3 class="truncate font-display text-sm font-bold">${biz.name}</h3>
                    </div>
                  </div>
                  ${biz.badge
            ? `<span class="absolute top-3.5 right-3.5 rounded-lg bg-brand-primary px-2.5 py-1 text-[10px] font-bold uppercase text-white">${biz.badge}</span>`
            : ''
          }
                </div>
                <div class="flex flex-1 flex-col p-5">
                  <p class="text-xs text-brand-muted leading-relaxed flex-1">${biz.description}</p>
                  <div class="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-brand-muted">
                    <p class="flex items-center gap-1.5">${ICONS.mapPin}<span>${biz.address}</span></p>
                    <p class="flex items-center gap-1.5">${ICONS.clock}<span>${biz.hours}</span></p>
                  </div>
                  <a
                    href="${waLink(`Olá! Encontrei a empresa ${biz.name} no Guia Comercial da Folha Serrana TV.`, biz.whatsapp)}"
                    target="_blank"
                    rel="noopener"
                    class="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary py-2.5 text-xs font-bold text-white hover:bg-brand-forest transition"
                  >
                    ${ICONS.whatsapp}
                    <span>Chamar no WhatsApp</span>
                  </a>
                </div>
              </div>
            `
      )
      .join('')}
          </div>
        </div>
      </section>

      <!-- SEÇÃO ESCURA "IRACEMA NA PRÁTICA" (4 cards verticais estilo Stories/Reels) -->
      <section id="galeria" class="bg-brand-night py-24 px-6 text-white">
        <div class="mx-auto max-w-6xl">
          <div class="text-center max-w-2xl mx-auto">
            <p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-mint">
              Acompanhe
            </p>
            <h2 class="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Iracema & Serra na Prática
            </h2>
            <p class="mt-3 text-sm text-white/70">
              Confira os registros reais da Serra dos Bastiões, sede de Iracema, estradas e comunidades rurais cobertas pela nossa equipe.
            </p>
          </div>

          <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${reelsSpots
      .map(
        (spot) => `
              <div class="group relative h-[430px] overflow-hidden rounded-3xl border border-white/10 bg-brand-dark shadow-xl">
                <img
                  src="${spot.image}"
                  alt="${spot.name}"
                  loading="lazy"
                  decoding="async"
                  class="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                />
                <div class="absolute inset-0 bg-linear-to-b from-black/65 via-transparent to-black/75"></div>

                <!-- Cabeçalho estilo Story -->
                <div class="absolute top-4 left-4 right-4 flex items-center gap-2.5">
                  <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white p-1 ring-2 ring-brand-mint">
                    <img src="/logo.webp" alt="Folha Serrana TV" loading="lazy" decoding="async" class="h-full w-full object-contain" />
                  </div>
                  <div class="min-w-0 leading-tight">
                    <p class="truncate text-xs font-bold text-white">folhaserranatv</p>
                    <p class="truncate text-[11px] text-brand-mint">${spot.name}</p>
                  </div>
                </div>

                <!-- Rodapé do Story com legenda + botão translúcido -->
                <div class="absolute bottom-5 inset-x-4 text-center">
                  <p class="mb-3 text-xs text-white/85 line-clamp-2">${spot.description}</p>
                  <a
                    href="${waLink(`Olá Francisco! Vi o destaque de ${spot.name} no portal Folha Serrana TV.`)}"
                    target="_blank"
                    rel="noopener"
                    class="inline-flex items-center justify-center gap-2 rounded-full bg-white/20 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-md ring-1 ring-white/30 hover:bg-brand-primary hover:ring-brand-primary transition"
                  >
                    ${ICONS.whatsapp}
                    <span>Enviar Pauta</span>
                  </a>
                </div>
              </div>
            `
      )
      .join('')}
          </div>
        </div>
      </section>

      <!-- SEÇÃO "O PADRÃO FOLHA SERRANA" (2 colunas: 3 cards à esquerda + foto com selo à direita) -->
      <section id="servicos" class="bg-white py-24 px-6">
        <div class="mx-auto max-w-6xl">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <!-- Coluna esquerda: título + 3 cards horizontais -->
            <div class="lg:col-span-6 space-y-6">
              <div>
                <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight">
                  O Padrão Folha Serrana
                </h2>
                <p class="mt-3 text-sm text-brand-muted leading-relaxed">
                  Muito mais do que notícias: oferecemos ferramentas gratuitas, sorteios com o comércio local e informação de utilidade pública todos os dias.
                </p>
              </div>

              <div class="space-y-4">
                <!-- Card 1: Gerador de Currículo -->
                <button
                  id="open-resume-btn"
                  class="w-full text-left flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:border-brand-primary hover:bg-brand-soft/60 transition cursor-pointer"
                >
                  <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white">
                    ${ICONS.fileText}
                  </div>
                  <div>
                    <h3 class="text-sm font-bold text-brand-ink">Gerador de Currículo Gratuito</h3>
                    <p class="mt-1 text-xs text-brand-muted leading-relaxed">
                      Preencha seus dados na hora, baixe em PDF para imprimir ou envie formatado pelo WhatsApp para empresas de Iracema.
                    </p>
                    <span class="mt-2 inline-block text-xs font-bold text-brand-primary">Criar meu currículo agora →</span>
                  </div>
                </button>

                <!-- Card 2: Sorteio dos Comerciantes -->
                <a
                  href="${waLink(PORTAL_DATA.raffle.whatsappMessage)}"
                  target="_blank"
                  rel="noopener"
                  class="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:border-brand-primary hover:bg-brand-soft/60 transition"
                >
                  <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white">
                    ${ICONS.gift}
                  </div>
                  <div>
                    <h3 class="text-sm font-bold text-brand-ink">${PORTAL_DATA.raffle.title}</h3>
                    <p class="mt-1 text-xs text-brand-muted leading-relaxed">
                      ${PORTAL_DATA.raffle.description} (${PORTAL_DATA.raffle.date}).
                    </p>
                    <span class="mt-2 inline-block text-xs font-bold text-brand-primary">Participar pelo WhatsApp →</span>
                  </div>
                </a>

                <!-- Card 3: Utilidade Pública -->
                <a
                  href="#utilidade"
                  class="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:border-brand-primary hover:bg-brand-soft/60 transition"
                >
                  <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white">
                    ${ICONS.phone}
                  </div>
                  <div>
                    <h3 class="text-sm font-bold text-brand-ink">Utilidade Pública & Telefones Úteis</h3>
                    <p class="mt-1 text-xs text-brand-muted leading-relaxed">
                      Acesso rápido aos telefones de emergência, Hospital Municipal, Defesa Civil, CRAS e atendimento ao cidadão em Iracema.
                    </p>
                    <span class="mt-2 inline-block text-xs font-bold text-brand-primary">Ver telefones úteis ↓</span>
                  </div>
                </a>
              </div>
            </div>

            <!-- Coluna direita: Foto do Repórter Francisco Filho com brilho verde suave + badge escuro sobreposto -->
            <div class="lg:col-span-6 relative">
              <div class="relative mx-auto max-w-lg">
                <div class="overflow-hidden rounded-3xl shadow-[0_20px_70px_-15px_rgba(22,163,74,0.35)] ring-1 ring-brand-primary/15">
                  <img
                    src="${SITE_CONFIG.reporterImage}"
                    alt="${SITE_CONFIG.reporterName}"
                    loading="lazy"
                    decoding="async"
                    class="h-[420px] w-full object-cover object-top"
                  />
                </div>

                <!-- Selo escuro sobreposto no canto inferior esquerdo (igual "+7 ANOS DE EXPERIÊNCIA") -->
                <div class="absolute -bottom-6 -left-3 sm:-left-6 rounded-2xl bg-brand-night px-6 py-5 text-center text-white shadow-2xl ring-2 ring-white">
                  <p class="font-display text-2xl font-black text-brand-mint leading-none">24H</p>
                  <p class="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-white/90 leading-tight">
                    A SERVIÇO<br />DE IRACEMA
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Grade de Utilidade Pública logo abaixo -->
          <div id="utilidade" class="mt-24 rounded-3xl border border-brand-primary/15 bg-brand-soft p-8 sm:p-10">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-brand-primary/10 pb-5">
              <div>
                <p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Serviços ao Cidadão</p>
                <h3 class="mt-1 font-display text-2xl font-extrabold text-brand-ink">Utilidade Pública de Iracema-CE</h3>
              </div>
              <p class="text-xs text-brand-muted">Emergência, saúde e órgãos municipais</p>
            </div>

            <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${PORTAL_DATA.utilities
      .map(
        (u) => `
                <div class="rounded-2xl bg-white p-5 border border-brand-primary/10">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-brand-primary">${u.category}</span>
                  <h4 class="mt-1 text-sm font-bold text-brand-ink">${u.title}</h4>
                  <p class="mt-1.5 font-display text-lg font-extrabold text-brand-forest">${u.phone}</p>
                  <p class="mt-1 text-xs text-brand-muted leading-relaxed">${u.details}</p>
                </div>
              `
      )
      .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- FAIXA CTA VERDE VIBRANTE COM PONTINHOS (substituindo o banner amarelo) -->
      <section class="relative overflow-hidden bg-brand-primary bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] bg-[length:20px_20px] py-20 px-6 text-center text-white">
        <div class="relative z-10 mx-auto max-w-3xl">
          <h2 class="font-display text-3xl sm:text-5xl font-black tracking-tight text-white">
            Divulgue sua empresa em Iracema.
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-sm sm:text-base font-medium text-white/90">
            Coloque sua marca no Guia Comercial, nos banners do portal e na programação ao vivo da Web Rádio Folha Serrana.
          </p>
          <div class="mt-8">
            <a
              href="${waLink('Olá Repórter Francisco Filho! Quero anunciar minha empresa na Folha Serrana TV.')}"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2.5 rounded-full bg-brand-night px-8 py-4 text-sm font-bold text-white shadow-xl hover:bg-brand-dark transition"
            >
              <span class="text-brand-mint">${ICONS.whatsapp}</span>
              <span>Falar com Francisco Filho</span>
            </a>
          </div>
        </div>
      </section>

      <!-- RODAPÉ ESCURO 3 COLUNAS (igual anexo 5 em verde-noite) -->
      <footer class="bg-brand-night text-white pt-16 pb-10 px-6">
        <div class="mx-auto max-w-6xl">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <!-- Coluna 1: Marca e redes -->
            <div class="md:col-span-5 space-y-4">
              <div class="flex items-center gap-3">
                <img src="/logo.webp" alt="Folha Serrana TV" loading="lazy" decoding="async" class="h-10 w-10 rounded-full bg-white p-0.5 object-contain" />
                <div>
                  <span class="font-display text-lg font-extrabold tracking-tight text-white">
                    FOLHA <span class="text-brand-mint">SERRANA TV</span>
                  </span>
                </div>
              </div>
              <p class="max-w-sm text-xs text-white/65 leading-relaxed">
                ${SITE_CONFIG.subtitle}. ${SITE_CONFIG.slogan} Levando informação, rádio ao vivo e visibilidade ao comércio de Iracema e Vale do Jaguaribe.
              </p>
              <div class="flex items-center gap-3 pt-1">
                <a href="${SITE_CONFIG.instagram}" target="_blank" rel="noopener" aria-label="Instagram" class="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-brand-primary hover:text-white transition">
                  ${ICONS.instagram}
                </a>
                <a href="${SITE_CONFIG.facebook}" target="_blank" rel="noopener" aria-label="Facebook" class="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-brand-primary hover:text-white transition">
                  ${ICONS.facebook}
                </a>
                <a href="${SITE_CONFIG.youtube}" target="_blank" rel="noopener" aria-label="YouTube" class="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-brand-primary hover:text-white transition">
                  ${ICONS.youtube}
                </a>
              </div>
            </div>

            <!-- Coluna 2: Acesso Rápido -->
            <div class="md:col-span-3">
              <h3 class="inline-block border-b-2 border-brand-primary pb-1.5 text-xs font-bold uppercase tracking-wider text-white">
                Acesso Rápido
              </h3>
              <ul class="mt-5 space-y-3 text-xs text-white/70">
                <li><a href="#sobre" class="hover:text-brand-mint transition">Sobre o Portal</a></li>
                <li><a href="#noticias" class="hover:text-brand-mint transition">Últimas Notícias</a></li>
                <li><a href="#guia" class="hover:text-brand-mint transition">Guia Comercial</a></li>
                <li><a href="#galeria" class="hover:text-brand-mint transition">Iracema na Prática</a></li>
                <li><a href="#servicos" class="hover:text-brand-mint transition">Currículo & Utilidade</a></li>
              </ul>
            </div>

            <!-- Coluna 3: Atendimento Direto -->
            <div class="md:col-span-4">
              <h3 class="inline-block border-b-2 border-brand-primary pb-1.5 text-xs font-bold uppercase tracking-wider text-white">
                Atendimento Direto
              </h3>
              <div class="mt-5 space-y-3">
                <a
                  href="${waLink('Olá Folha Serrana TV! Quero falar com a redação.')}"
                  target="_blank"
                  rel="noopener"
                  class="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-white/90 hover:border-brand-mint/50 transition"
                >
                  <span class="text-brand-mint">${ICONS.phone}</span>
                  <span>${SITE_CONFIG.whatsappDisplay} — Redação</span>
                </a>
                <button
                  id="footer-radio-btn"
                  class="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-white/90 hover:border-brand-mint/50 transition cursor-pointer"
                >
                  <span class="text-brand-mint">${ICONS.radio}</span>
                  <span>Web Rádio Serrana • Ao Vivo 24h</span>
                </button>
                <div class="flex items-start gap-2.5 pt-1 text-xs text-white/60">
                  <span class="mt-0.5 text-brand-mint">${ICONS.mapPin}</span>
                  <span>Iracema e Região do Vale do Jaguaribe — Ceará</span>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/50">
            <p>© 2026 ${SITE_CONFIG.name}. Todos os direitos reservados.</p>
            <p>${SITE_CONFIG.reporterSignature}</p>
          </div>
        </div>
      </footer>

      <!-- BOTÃO FLUTUANTE WHATSAPP -->
      <a
        href="${waLink('Olá! Vim pelo portal Folha Serrana TV.')}"
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp Folha Serrana TV"
        class="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-bright text-white shadow-[0_0_25px_rgba(34,197,94,0.5)] hover:scale-105 transition"
      >
        <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      </a>

      <!-- MODAL LEITURA DE NOTÍCIA -->
      <div id="news-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
        <div id="news-modal-body" class="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"></div>
      </div>
    </div>
  `;

  document.getElementById('nav-radio-btn')?.addEventListener('click', toggleRadio);
  document.getElementById('hero-radio-btn')?.addEventListener('click', toggleRadio);
  document.getElementById('player-radio-btn')?.addEventListener('click', toggleRadio);
  document.getElementById('card-radio-btn')?.addEventListener('click', toggleRadio);
  document.getElementById('footer-radio-btn')?.addEventListener('click', toggleRadio);
  document.getElementById('open-resume-btn')?.addEventListener('click', openResumeModal);

  document.getElementById('player-volume')?.addEventListener('input', (e) => {
    const val = Number((e.target as HTMLInputElement).value);
    radioVolume = val;
    radioAudio.volume = val;
  });

  document.querySelectorAll<HTMLButtonElement>('[data-news-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeNewsCategory = btn.dataset.newsCat ?? 'Todas';
      renderApp();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-biz-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBusinessCategory = btn.dataset.bizCat ?? 'Todos';
      renderApp();
    });
  });

  document.querySelectorAll<HTMLElement>('[data-read-news]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.readNews;
      const found = PORTAL_DATA.news.find((n) => n.id === id);
      if (found) openNewsModal(found);
    });
  });

  document.getElementById('news-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeNewsModal();
  });

  updateLiveWidgetsDOM();
}

renderApp();
fetchIracemaWeather();
setInterval(updateLiveWidgetsDOM, 15000);