// ═══════════════════════════════════════════════════════════
// LICZNIK GRACZY I KOPIOWANIE IP
// ═══════════════════════════════════════════════════════════
const SERVER_IP = "Pixelmonia.pl";
const ipEl = document.getElementById('serverIp');
if (ipEl) ipEl.textContent = SERVER_IP;

function copyIp() {
  navigator.clipboard.writeText(SERVER_IP).then(() => {
    const btn = document.getElementById('copyBtn');
    if (!btn) return;
    const orig = btn.textContent;
    btn.textContent = '✓ Skopiowano!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove('copied');
    }, 1500);
  });
}

fetch(`https://api.mcstatus.io/v2/status/java/${SERVER_IP}`)
  .then(r => r.json())
  .then(data => {
    const dot = document.getElementById('statusDot');
    const text = document.getElementById('statusText');
    if (data.online) {
      dot.classList.add('online');
      text.textContent = `Online — ${data.players.online} graczy`;
    } else {
      dot.classList.add('offline');
      text.textContent = 'Serwer offline';
    }
  })
  .catch(() => {
    const text = document.getElementById('statusText');
    const dot = document.getElementById('statusDot');
    if (text) text.textContent = 'Status niedostępny';
    if (dot) dot.classList.add('offline');
  });

// ═══════════════════════════════════════════════════════════
// TYPEWRITER W HERO
// ═══════════════════════════════════════════════════════════
(function() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const fullText = el.dataset.text;
  let i = 0;
  el.innerHTML = '<span class="typed"></span><span class="cursor"></span>';
  const typed = el.querySelector('.typed');
  function type() {
    if (i < fullText.length) {
      typed.textContent += fullText.charAt(i);
      i++;
      setTimeout(type, 35);
    }
  }
  setTimeout(type, 800);
})();

// ═══════════════════════════════════════════════════════════
// ❄️ PADAJĄCY ŚNIEG W HERO (ulepszony)
// ═══════════════════════════════════════════════════════════
(function() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 50; i++) {
    const p = document.createElement('span');
    const depth = Math.random();
    const size = 2 + depth * 5;
    p.style.left = Math.random() * 100 + '%';
    p.style.width = p.style.height = size + 'px';
    p.style.animationDuration = (10 + (1 - depth) * 10) + 's';
    p.style.animationDelay = -(Math.random() * 15) + 's';
    p.style.setProperty('--sway', (Math.random() * 30 - 15).toFixed(1) + 'px');
    if (depth > 0.7) {
      p.style.filter = 'blur(' + (0.5 + depth) + 'px)';
      p.style.opacity = 0.9;
    } else if (depth > 0.35) {
      p.style.opacity = 0.65;
    } else {
      p.style.opacity = 0.4;
    }
    container.appendChild(p);
  }
})();

// ═══════════════════════════════════════════════════════════
// PARALLAX
// ═══════════════════════════════════════════════════════════
(function() {
  const layer = document.getElementById('parallaxLayer');
  if (!layer) return;
  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        layer.style.transform = `translateY(${window.scrollY * 0.3}px)`;
        ticking = false;
      });
      ticking = true;
    }
  });
})();

// ═══════════════════════════════════════════════════════════
// 3D TILT NA KARTACH
// ═══════════════════════════════════════════════════════════
(function() {
  const cards = document.querySelectorAll('.tilt');
  cards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', function() {
      card.style.transform = '';
    });
  });
})();

// ═══════════════════════════════════════════════════════════
// STICKY CTA
// ═══════════════════════════════════════════════════════════
(function() {
  const cta = document.getElementById('stickyCta');
  if (!cta) return;
  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) cta.classList.add('visible');
    else cta.classList.remove('visible');
  });
})();

// ═══════════════════════════════════════════════════════════
// CIEŃ POD NAWIGACJĄ
// ═══════════════════════════════════════════════════════════
(function() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', function() {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });
})();

// ═══════════════════════════════════════════════════════════
// ANIMACJE REVEAL PRZY SCROLLU
// ═══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', function() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => observer.observe(el));
});

// ═══════════════════════════════════════════════════════════
// 🎄 LICZNIK DO STARTU EDYCJI (28.12.2026 18:00 CET)
// ═══════════════════════════════════════════════════════════
(function() {
  const target = new Date('2026-12-28T18:00:00+01:00').getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const wrap = document.getElementById('countdown');
  if (!daysEl || !wrap) return;

  function tick() {
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      wrap.classList.add('started');
      return;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
})();

// ═══════════════════════════════════════════════════════════
// WŁASNY KALENDARZ
// ═══════════════════════════════════════════════════════════
(function() {
  const MONTHS_PL = [
    'Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec',
    'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'
  ];

    const events = [
    { date: '2026-12-06', title: 'Ogłoszenie startu edycji', description: 'Oficjalne ogłoszenie daty startu nowej edycji Pixelmonii! Szczegóły na Discordzie.' },
    { date: '2026-12-28', title: '🎄 Start Sezonu 6', description: 'Oficjalny start nowej edycji Pixelmonii! Serwer rusza 28.12.2026 o godzinie 18:00. Szczegóły na Discordzie.' },
    { date: '2027-01-01', title: '🔥 Nether odblokowany', description: 'Nether otwiera swoje wrota! Blaze rody, netherite, Nether Gauntlet czekają. Start o godz. 18:00.' },
    { date: '2027-01-02', title: '🏆 Turniej Pokémon #1', description: 'Sobotni turniej PvP na arenie! Zapisy na Discordzie (kanał #turnieje). Start o godz. 18:00.' },
    { date: '2027-01-08', title: '⬛ End odblokowany', description: 'End otwiera swoje wrota! Obsidilith, Ender Dragon (True Ending), elytra. Start o godz. 18:00.' },
    { date: '2027-01-09', title: '🏆 Turniej Pokémon #2', description: 'Sobotni turniej PvP na arenie! Zapisy na Discordzie (kanał #turnieje). Start o godz. 18:00.' },
    { date: '2027-01-15', title: '🎄 Wyniki konkursu na działkę', description: 'Ogłoszenie wyników konkursu na najlepszą świąteczną działkę! Nagrody dla top 3. Szczegóły na Discordzie.' },
    { date: '2027-01-16', title: '🏆 Turniej Pokémon #3', description: 'Sobotni turniej PvP na arenie! Zapisy na Discordzie (kanał #turnieje). Start o godz. 18:00.' },
    { date: '2027-01-23', title: '🏆 Turniej Pokémon #4', description: 'Sobotni turniej PvP na arenie! Zapisy na Discordzie (kanał #turnieje). Start o godz. 18:00.' },
  ];

  const calWrap = document.getElementById('calendar-wrap');
  const calGrid = document.getElementById('calGrid');
  const calTitle = document.getElementById('calTitle');
  if (!calGrid) return;

  let currentDate = new Date();
  currentDate.setDate(1);

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;

  const pageTurnSound = new Audio('page-turn.mp3');
  pageTurnSound.volume = 0.4;
  pageTurnSound.preload = 'auto';

  let isAnimating = false;

  function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    calTitle.textContent = `${MONTHS_PL[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const startOffset = (firstDay + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    let html = '';
    for (let i = 0; i < 42; i++) {
      let dayNum, cellMonth, cellYear, isOther = false;
      if (i < startOffset) {
        dayNum = daysInPrevMonth - (startOffset - i) + 1;
        cellMonth = month - 1; cellYear = year;
        if (cellMonth < 0) { cellMonth = 11; cellYear--; }
        isOther = true;
      } else if (i >= startOffset + daysInMonth) {
        dayNum = i - (startOffset + daysInMonth) + 1;
        cellMonth = month + 1; cellYear = year;
        if (cellMonth > 11) { cellMonth = 0; cellYear++; }
        isOther = true;
      } else {
        dayNum = i - startOffset + 1;
        cellMonth = month; cellYear = year;
      }
      const dateStr = `${cellYear}-${String(cellMonth+1).padStart(2,'0')}-${String(dayNum).padStart(2,'0')}`;
      const isToday = dateStr === todayStr;
      const dayEvents = events.filter(e => e.date === dateStr);

      let eventsHtml = '';
      const maxVisible = 3;
      dayEvents.slice(0, maxVisible).forEach(ev => {
        eventsHtml += `<div class="cal-event" data-title="${ev.title}" data-desc="${ev.description || ''}">${ev.title}</div>`;
      });
      if (dayEvents.length > maxVisible) {
        eventsHtml += `<div class="cal-event-more">+${dayEvents.length - maxVisible} więcej</div>`;
      }

      const classes = ['cal-day'];
      if (isOther) classes.push('other-month');
      if (isToday) classes.push('today');
      if (dayEvents.length > 0) classes.push('has-event');

      html += `<div class="${classes.join(' ')}" data-date="${dateStr}">
        <div class="cal-day-num">${dayNum}</div>
        ${eventsHtml}
      </div>`;
    }

    calGrid.innerHTML = html;
    calGrid.querySelectorAll('.cal-event').forEach(ev => {
      ev.addEventListener('click', function(e) {
        e.stopPropagation();
        const title = this.dataset.title;
        const desc = this.dataset.desc;
        alert(desc ? `📅 ${title}\n\n${desc}` : `📅 ${title}`);
      });
    });
  }

  function animateTurn(direction, callback) {
    if (isAnimating) return;
    isAnimating = true;
    try {
      pageTurnSound.currentTime = 0;
      pageTurnSound.play().catch(() => {});
    } catch (err) {}

    const outRotate = direction === -1 ? 100 : -100;
    const inRotate = direction === -1 ? -100 : 100;

    const outAnim = calWrap.animate([
      { transform: 'perspective(1800px) rotateX(0deg)', opacity: 1 },
      { transform: `perspective(1800px) rotateX(${outRotate}deg)`, opacity: 0 }
    ], { duration: 600, easing: 'cubic-bezier(0.4, 0.0, 0.2, 1)', fill: 'forwards' });

    outAnim.onfinish = () => {
      callback();
      requestAnimationFrame(() => {
        const inAnim = calWrap.animate([
          { transform: `perspective(1800px) rotateX(${inRotate}deg)`, opacity: 0 },
          { transform: 'perspective(1800px) rotateX(0deg)', opacity: 1 }
        ], { duration: 600, easing: 'cubic-bezier(0.4, 0.0, 0.2, 1)', fill: 'forwards' });
        inAnim.onfinish = () => {
          outAnim.cancel(); inAnim.cancel(); isAnimating = false;
        };
      });
    };
  }

  document.getElementById('calPrev').addEventListener('click', function() {
    animateTurn(-1, () => { currentDate.setMonth(currentDate.getMonth() - 1); renderCalendar(); });
  });
  document.getElementById('calNext').addEventListener('click', function() {
    animateTurn(1, () => { currentDate.setMonth(currentDate.getMonth() + 1); renderCalendar(); });
  });
  document.getElementById('calToday').addEventListener('click', function() {
    animateTurn(1, () => { currentDate = new Date(); currentDate.setDate(1); renderCalendar(); });
  });

  renderCalendar();
})();

// ═══════════════════════════════════════════════════════════
// LISTA MODÓW (282) — rozwijana, z wyszukiwarką
// ═══════════════════════════════════════════════════════════
(function() {
  const MOD_LIST_RAW = `accessories-fabric-1.1.0-beta.54+1.21.1
accessories_compat_layer-fabric-0.1.13+1.21.1
advancementdisable-fabric-1.0.1+1.21
AdvancementPlaques-1.21.1-fabric-1.6.8
ambiance-fabric-1.21-1.1.0
animatica-0.6.1+1.21
apexhosting-partner-link-fabric-1.21.1-1.1.1
appleskin-fabric-mc1.21-3.0.6
architectury-13.0.11-fabric
ArmorStatues-v21.1.0-1.21.1-Fabric
armor_hud-fabric-3.5.0+1.21.1
artifacts-fabric-13.2.4
async-fabric-0.2.0+alpha-1.21.1
athena-fabric-1.21.1-4.0.6
attributefix-fabric-1.21.1-21.1.3
automobility-0.5.0.h+1.21.1-fabric
Axiom-6.2.0-for-MC1.21.1
BadOptimizations-2.4.1-1.21.1
balm-fabric-1.21.1-21.0.67
beautify-3.7.0-fabric+1.21.1
BetterAdvancements-Fabric-1.21.1-0.4.3.21
betterbeds-fabric-1.4.0
BetterF1-Fabric-1.1+1.21.7
BetterF3-11.0.3-Fabric-1.21.1
BetterGrassify-1.8.7+fabric.1.21.1
bettermounthud-1.2.4
BetterPingDisplay-Fabric-1.21.1-1.1.1
bettersearch-fabric-1.21.1-1.6.4
betterstats-3.13.9+fabric-1.21
BetterThirdPerson-Fabric-1.21-1.9.0
bia-1.0.1-1.21-fabric
biomereplacer-2.1-hippo-fabric
birdsboids-1.3.1
boatiview-fabric-0.0.6-1.21.1
bobby-5.2.4.1+mc1.21
Boids-2.0.4+1.21
BOMD-1.10.2-1.21.1
bookshelf-fabric-1.21.1-21.1.81
bookshelfinspector-fabric-2.4+1.21.1
brb-1.10.0-rc5+1.21
c2me-fabric-mc1.21.1-0.4.0-alpha.0.30
capes-1.5.4+1.21-fabric
capturexp-fabric-1.8.4-1.3.0
cardinal-components-api-6.1.3
Carved Wood-fabric-1.21.1-1.9.8-B
casino-rocket-additions-1.0.2
casinorocket-1.0.0
catchindicator-fabric-3.1.1
catchrate-display-fabric-2.12.11
certain_questing_additions-fabric-1.2.1.1+mc1.21.1
cheeseguard-1.0.0
Chunky-Fabric-1.4.23
chunky-offline-v1.1.0
cicada-lib-0.14.3+1.21-1.21.1
citresewn-1.2.2+1.21
cloth-config-15.0.140-fabric
Clumps-fabric-1.21.1-19.0.0.1
cobblecuisine-2.2.0-1.8.4-alpha1
CobbleDollars-fabric-2.0.0+Beta-5.1+1.21.1
CobbleFurnies-fabric-1.2
cobblemon-additions-4.1.6
cobblemon-battle-extras-fabric-1.13.47
cobblemon-battle-positions-1.1.3
Cobblemon-fabric-1.8.4+1.21.1
cobblemonraiddens-fabric-0.13.5+1.21.1
CobblemonSizeVariationFabric-1.4.0+1.7.0
cobblemon_quests-reloaded-[1.21.1]-fabric-2.0.2+1.8
cobblenav-fabric-2.4.2
CobbleverseBadges-1.3
Cobbreeding-fabric-2.4.1
comforts-fabric-9.0.5+1.21.1
configurable-3.5.3+1.21.1-fabric
configuration-fabric-1.21.1-3.1.1
continuity-3.0.0+1.21
Controlling-fabric-1.21.1-19.0.5
convenientdecor-0.4.4
coolrain-1.4.0-1.21.1
coroutil-fabric-1.21.1-1.3.8
CrashAssistant-fabric-1.20.2-1.21.4-1.11.12
CreativeCore_FABRIC_v2.13.54_mc1.21.1
cri-fabric-1.10.1
ctrlq-fabric-mc1.19.3+-1.9
customsplashscreen-2.2.2
cwb-5.0.0+1.21.0.fabric
Debugify-1.21.1+1.1
deck_the_fir-fabric-1.21.1-1.0.0
deco_storage-2.0311-beta-1.21.1-fabric
defaultoptions-fabric-1.21.1-21.1.8
DetailArmorBar-2.6.3+1.21.1-fabric
diegesis-fabric-1.21.1-1.0.0-beta.27
DimensionAccess-1.0
durabilitytooltip-1.2.0-fabric-mc1.21
dynamic-fps-3.11.4+minecraft-1.21.0-fabric
dynamiccrosshair-9.11+1.21.1-fabric
dynamiccrosshaircompat-4.4+1.21.1-fabric
dynamicsurroundings-fabric-1.21.1-0.4.9
emf_compat_core_fabric_1.21.1_2.4.0
emotecraft-for-MC1.21.1-2.4.12-fabric
enchdesc-fabric-1.21.1-21.1.11
enhancedblockentities-0.10.2+1.21
entityculling-fabric-1.12.2-mc1.21.1
entity_model_features-3.3.12-1.21-fabric
entity_texture_features-7.2.7-1.21-fabric
envelope-fabric-1.21.1-0.8.2
EuphoriaPatcher-1.11.2-r5.10-fabric
exposure-fabric-1.21.1-1.9.21
fabric-api-0.116.18+1.21.1
fabric-language-kotlin-1.14.2+kotlin.2.4.21
fabrishot-1.14.1
FallingTree-1.21.1-1.21.1.11
fancymenu_fabric_3.10.0_MC_1.21.1
fastquit-3.0.0+1.20.6
ferritecore-7.0.3-fabric
flan-1.21.1-1.12.9-fabric
flan-cobblemon-extension-1.2.0-1.21.1
ForgeConfigAPIPort-v21.1.6-1.21.1-Fabric
forgivingvoid-fabric-1.21.1-21.1.7
formidulus-0.1.2-beta
ftb-library-fabric-2101.1.41
ftb-quests-fabric-2101.1.42
ftb-teams-fabric-2101.1.10
fusion-1.3.16-fabric-mc1.21
fzzy_config-0.7.7+1.21
geckolib-fabric-1.21.1-4.9.3
gipples_galore-1.21.1-1.1.2
globalpacks-fabric-1.21.1-21.0.6
gravestones-1.4.3+1.21+A
handcrafted-fabric-1.21.1-4.0.3
highlight-fabric-1.21-3.0.0
huge-structure-blocks-fabric-1.1.6
Iceberg-1.21.1-fabric-1.3.2
ImmediatelyFast-Fabric-1.6.15+1.21.1
immersive_melodies-fabric-0.8.6+1.21.1
infinite-music-0.4.6
instantgroup-fabric-1.21.1-1.7.0
interactic-0.2.3+1.21
iris-fabric-1.8.14-beta.1+mc1.21.1
Jade-1.21.1-Fabric-15.10.6
JadeAddons-1.21.1-Fabric-6.0.3
just-hammers-fabric-21.1.4
konkrete_fabric_1.9.9_MC_1.21
krypton-0.2.8
lambdynamiclights-4.8.12+1.21.1
language-reload-1.7.6+1.21.1
LegendaryMonuments-Cobbleverse
LegendaryTooltips-1.21.1-fabric-1.5.5
lenientdeath-1.2.5+1.21.1
letsdo-bakery-fabric-2.1.12
letsdo-brewery-fabric-2.1.15
letsdo-candlelight-fabric-2.1.17
letsdo-farm_and_charm-fabric-1.1.31
letsdo-foundation-fabric-1.1.0
letsdo-vinery-fabric-1.5.6
libjf-3.17.5
litematica-fabric-1.21-0.19.61
lithium-fabric-0.15.4+mc1.21.1
lootr-fabric-1.21.1-1.11.38.127
lootrmon-fabric-1.21.1-0.0.0.3
Luckys-Cozyhome-Refurnished-1.1.20
LumyMon-0.6.6
LumyREI-1.1.4
malilib-fabric-1.21-0.21.10
mega_showdown-fabric-1.3.3+1.8.4+1.21.1-release
melody_fabric_1.0.10_MC_1.21
midnightlib-fabric-1.10.0+1.21.1
minecells-2.0.4
minihud-fabric-1.21-0.32.60
mixintrace-1.1.1+1.17
moar-concrete-1.3.1
modefite_item_definitions-1.0.1+1.21.1
modelfix-1.21-1.6-fabric
modernfix-fabric-5.25.1+mc1.21.1
modmenu-11.0.5
moonlight-1.21.1-3.8.5-fabric
morechathistory-1.3.1
MoreCobblemonTweaks-fabric-1.3.6
moreculling-fabric-1.21.1-1.0.11
more_armor_trims-1.5.4-1.21.1
MouseTweaks-fabric-mc1.21-2.26
musicnotification-fabric-3.4.0+mc1.21.1
mythicupgrades-fabric-1.21.1-5.1.1
neruina-3.3.5+1.21.1-fabric
nethermap-4.0.0-1.21.1
netherportalfix-fabric-1.21.1-21.1.3
NoChatReports-FABRIC-1.21.1-v2.9.1
notenoughanimations-fabric-1.12.7-mc1.21.1
notenoughcrashes-fabric-4.4.9+1.21.1
nuit-fabric-1.0.0-beta.5+mc1.21.1
nuit-interop-fabric-1.0.0-beta.5+mc1.21.1
Only Bottle Caps-1.5.0-fabric
optigui-2.3.0-beta.9+1.21
os-cobblemon-library-fabric-1.5.2
owo-lib-0.12.15.4+1.21
packetfixer-3.3.1-1.20.5-1.21.X-merged
paginatedadvancements-2.5.1
particlerain-4.0.4+1.21.1-fabric
particle_core-0.3.3+1.21
particular-1.21.1-Fabric-1.6.1
PastureLoot-fabric-2.0.0+1.21.1
Patchouli-1.21.1-93-FABRIC
Ping-Wheel-1.12.2-fabric-1.21.1
placeholder-api-2.4.2+1.21
Platform-fabric-1.21.1-1.4.2
player-animation-lib-fabric-2.0.4+1.21.1
playerxp-fabric-1.1.2+1.21.1
pneumonocore-1.3.1+1.21+A
pokeblocks-1.4.0-1.21.1
polymorph-fabric-1.1.0+1.21.1
polytone-1.21-5.3.8-fabric
prickle-fabric-1.21.1-21.1.11
Prism-1.21.1-fabric-1.0.11
puzzle-fabric-2.3.0+1.21.1
puzzleslib-v21.1.66-mc1.21.1+fabric
ranged_weapon_api-fabric-3.0.0+1.21.1
rctapi-fabric-1.21.1-0.16.2-beta
rctmod-fabric-1.21.1-0.19.2-beta
rechiseled-1.2.6-fabric-mc1.21
reeses-sodium-options-fabric-2.2.4+mc1.21.1
relics-fabric-1.4.0+1.21.1
repurposed_structures-7.5.22+1.21.1-fabric
resourcefullib-fabric-1.21-3.0.12
ResourcePackOverrides-v21.1.0-1.21.1-Fabric
respackopts-4.14.0+1.21.1.4
RoughlyEnoughItems-16.0.799-fabric
rrls-5.0.11+mc1.21.1-fabric
SafePastures(Fabric)-1.1.2+1.21.1
Searchables-fabric-1.21.1-1.0.2
servercore-fabric-1.5.19+1.21.1
show-me-your-skin-1.11.3+1.21
simplebackups-fabric-4.0.30
skinlayers3d-fabric-1.12.0-mc1.21.1
sodium-extra-fabric-0.8.7+mc1.21.1
sodium-fabric-0.8.13+mc1.21.1
sophisticatedbackpacks-1.21.1-3.23.4.3.106
sophisticatedcore-1.21.1-1.2.9.21.168
SophisticatedSorter-fabric-1.21.1-1.1.1
sophisticatedstorage-1.21.1-1.3.7.9.139
soulslike-weaponry-1.4.8-1.21.1-fabric
sound-physics-remastered-fabric-1.21.1-1.5.2
soundcontroller-1.2.3-mc1.20.5
soundsbegone-fabric-1.6.0+mc1.21
spark-1.10.109-fabric
spawnnotification-fabric-1.8.4-2.3.0
spell_engine-fabric-1.10.9+1.21.1
spell_power-fabric-1.6.0+1.21.1
StackDeobfuscatorFabric-1.4.3+08e71cc
StorageDrawers-fabric-1.21.1-13.11.4
StreamsReflowing-1.21.1-fabric-2.17.5
SubtleEffects-fabric-1.21.1-1.15.3
supermartijn642configlib-1.1.8-fabric-mc1.21
supermartijn642corelib-1.1.26a-fabric-mc1.21
tcdcommons-3.12.7+fabric-1.21
TerraBlender-fabric-1.21.1-4.1.0.8
tia-fabric-1.21-1.2.1
timcore-fabric-1.8.4-1.38.0
tmcraft-1.4.19+1.8.4
toms_storage_fabric-1.21-2.4.2
tooltipfix-1.1.1-1.20
touch_n_motion_fabric_1.21.1_1.0.5
trinkets-3.10.0
true-ending-v1.1.2d
tweakeroo-fabric-1.21-0.21.61
VanillaBackport-fabric-1.21.1-1.2.2
villagerconfig-fabric-4.5.4+1.21.1
VisualWorkbench-v21.1.2-1.21.1-Fabric
voicechat-fabric-1.21.1-2.6.22
waterframes-FABRIC-mc1.21.1-v3.0.0-alpha.2
watermedia-3.0.4
watermedia_binaries-3.0.4
watut-fabric-1.21.0-1.2.7
waystones-fabric-1.21.1-21.1.46
weatherglass-0.6.2-1.21.1-fabric
windy-1.1.1+1.21-fabric
withering-heights-v1.1b
xaerominimap-fabric-1.21.1-26.6.0
xaeroworldmap-fabric-1.21.1-1.47.0
xlpackets-1.0.5-1.21
yet_another_config_lib_v3-3.8.2+1.21.1-fabric
yosbr-0.1.2
zamega-fabric-1.8.2+1.8.2
zfastnoise-1.0.13+1.21
zoomify-2.15.2+1.21.1`;

  const toggle = document.getElementById('modListToggle');
  const content = document.getElementById('modListContent');
  const grid = document.getElementById('modGrid');
  const search = document.getElementById('modSearch');
  const count = document.getElementById('modCount');

  if (!toggle || !grid) return;

  const mods = MOD_LIST_RAW.trim().split('\n').map(s => s.trim()).filter(Boolean);

  function render(filter) {
    const f = (filter || '').toLowerCase();
    const filtered = f ? mods.filter(m => m.toLowerCase().includes(f)) : mods;

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="no-results-msg">Nie znaleziono modów pasujących do wyszukiwania.</div>';
    } else {
      grid.innerHTML = filtered.map(m => `<div class="mod-item" title="${m}">${m}</div>`).join('');
    }
    count.textContent = `${filtered.length} ${filtered.length === 1 ? 'mod' : 'modów'}`;
  }

  toggle.addEventListener('click', function() {
    toggle.classList.toggle('active');
    content.classList.toggle('open');
    if (content.classList.contains('open') && grid.children.length === 0) {
      render('');
    }
  });

  search.addEventListener('input', function(e) {
    render(e.target.value);
  });

  count.textContent = `${mods.length} modów`;
})();

// ═══════════════════════════════════════════════════════════
// 🎄 DYNAMICZNE ELEMENTY ŚWIĄTECZNE 🎄
// ═══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', function() {

  // 1. Girlanda świetlna
  const lightsContainer = document.createElement('div');
  lightsContainer.className = 'christmas-lights';
  for (let i = 0; i < 50; i++) {
    const light = document.createElement('div');
    light.className = 'light';
    lightsContainer.appendChild(light);
  }
  document.body.appendChild(lightsContainer);

  // 2. Globalny padający śnieg (ulepszony)
  const globalSnow = document.createElement('div');
  globalSnow.className = 'global-snow';
  for (let i = 0; i < 100; i++) {
    const flake = document.createElement('span');
    const depth = Math.random();
    const size = 2 + depth * 6;
    flake.style.left = Math.random() * 100 + '%';
    flake.style.width = flake.style.height = size + 'px';
    flake.style.animationDuration = (8 + (1 - depth) * 12) + 's';
    flake.style.animationDelay = -(Math.random() * 20) + 's';
    flake.style.setProperty('--sway', (Math.random() * 40 - 20).toFixed(1) + 'px');
    if (depth > 0.75) {
      flake.style.filter = 'blur(' + (1 + depth * 1.5) + 'px)';
      flake.style.opacity = 0.9;
    } else if (depth > 0.4) {
      flake.style.filter = 'blur(0.5px)';
      flake.style.opacity = 0.7;
    } else {
      flake.style.opacity = 0.4;
    }
    globalSnow.appendChild(flake);
  }
  document.body.appendChild(globalSnow);

});