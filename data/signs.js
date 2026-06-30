/* =====================================================================
   Avusturya trafik işaretleri – satır içi SVG kütüphanesi + KATALOG
   ---------------------------------------------------------------------
   SIGNS        : { id: "<svg>" }  -> sorularda "img" alanı bunu kullanır
   SIGN_GROUPS  : katalog grupları (tehlike/yasak/emir/öncelik/bilgi)
   SIGN_CATALOG : [{ id, de (Almanca ad), tr (Türkçe ad), info (Türkçe anlam), group }]
   ---------------------------------------------------------------------
   Not: Trafik işaretleri işlevsel/standart sembollerdir. Renk ve biçim
   Avusturya (StVO) sistemine göre çizilmiştir.
   ===================================================================== */

/* ---- yardımcı şablonlar (string olarak) ---- */
const _TRI = (inner) => `<svg viewBox="0 0 100 100">
  <polygon points="50,7 95,90 5,90" fill="#fff" stroke="#c1121f" stroke-width="7" stroke-linejoin="round"/>
  ${inner}</svg>`;                                   // tehlike (üçgen)
const _RND_V = (inner) => `<svg viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="45" fill="#fff" stroke="#c1121f" stroke-width="8"/>
  ${inner}</svg>`;                                   // yasak (kırmızı çember)
const _RND_B = (inner) => `<svg viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="46" fill="#0353a4"/>
  ${inner}</svg>`;                                   // emir (mavi yuvarlak)
const _RECT_B = (inner) => `<svg viewBox="0 0 100 100">
  <rect x="6" y="14" width="88" height="72" rx="5" fill="#0353a4"/>
  ${inner}</svg>`;                                   // bilgi (mavi dikdörtgen)
const _SLASH = `<line x1="20" y1="20" x2="80" y2="80" stroke="#c1121f" stroke-width="8"/>`;

const SIGNS = {
  /* ===== ÖNCELİK ===== */
  stop: `<svg viewBox="0 0 100 100">
    <polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="#c1121f" stroke="#fff" stroke-width="4"/>
    <text x="50" y="60" font-size="26" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">STOP</text></svg>`,
  vorrang_geben: `<svg viewBox="0 0 100 100">
    <polygon points="50,90 5,12 95,12" fill="#fff" stroke="#c1121f" stroke-width="10"/></svg>`,
  vorrangstrasse: `<svg viewBox="0 0 100 100">
    <polygon points="50,5 95,50 50,95 5,50" fill="#fff" stroke="#000" stroke-width="3"/>
    <polygon points="50,22 78,50 50,78 22,50" fill="#ffd400"/></svg>`,
  ende_vorrangstrasse: `<svg viewBox="0 0 100 100">
    <polygon points="50,5 95,50 50,95 5,50" fill="#fff" stroke="#000" stroke-width="3"/>
    <polygon points="50,22 78,50 50,78 22,50" fill="#ffd400"/>
    <line x1="22" y1="22" x2="78" y2="78" stroke="#111" stroke-width="6"/></svg>`,
  gegenverkehr_vorrang: _RND_V(`<rect x="40" y="20" width="9" height="60" fill="#c1121f"/>
    <polygon points="44,16 35,30 53,30" fill="#c1121f"/>
    <rect x="55" y="20" width="9" height="60" fill="#111"/>
    <polygon points="60,84 51,70 69,70" fill="#111"/>`),
  vorrang_vor_gegenverkehr: _RECT_B(`<rect x="40" y="26" width="9" height="50" fill="#fff"/>
    <polygon points="44,20 35,34 53,34" fill="#fff"/>
    <rect x="55" y="26" width="9" height="50" fill="#ff2b2b"/>
    <polygon points="60,82 51,68 69,68" fill="#ff2b2b"/>`),

  /* ===== TEHLİKE (üçgen) ===== */
  gefahr_allgemein: _TRI(`<rect x="45" y="32" width="10" height="30" fill="#111"/><circle cx="50" cy="73" r="6" fill="#111"/>`),
  kurve_rechts: _TRI(`<path d="M40 80 C40 55 60 50 60 35 L60 28" fill="none" stroke="#111" stroke-width="9"/>
    <polygon points="60,20 50,34 70,34" fill="#111"/>`),
  kurve_links: _TRI(`<path d="M60 80 C60 55 40 50 40 35 L40 28" fill="none" stroke="#111" stroke-width="9"/>
    <polygon points="40,20 30,34 50,34" fill="#111"/>`),
  doppelkurve: _TRI(`<path d="M40 82 C40 64 60 60 60 46 C60 36 44 34 44 24" fill="none" stroke="#111" stroke-width="8"/>
    <polygon points="44,18 35,31 53,31" fill="#111"/>`),
  kreuzung: _TRI(`<rect x="45" y="30" width="10" height="50" fill="#111"/><rect x="28" y="50" width="44" height="9" fill="#111"/>`),
  schleudergefahr: _TRI(`<path d="M30 78 q20 -18 40 0" stroke="#111" stroke-width="7" fill="none"/>
    <path d="M34 56 q8 -14 22 -6 q12 7 4 -8" stroke="#111" stroke-width="6" fill="none"/>`),
  kinder: _TRI(`<circle cx="44" cy="36" r="6" fill="#111"/><path d="M44 42 l-2 18 M40 48 l-8 6 M48 48 l8 4 M42 60 l-6 18 M46 60 l4 18" stroke="#111" stroke-width="4" fill="none"/>`),
  radfahrer: _TRI(`<circle cx="36" cy="68" r="11" fill="none" stroke="#111" stroke-width="5"/>
    <circle cx="66" cy="68" r="11" fill="none" stroke="#111" stroke-width="5"/>
    <path d="M36 68 L52 68 L60 50 M52 68 L66 68" stroke="#111" stroke-width="4" fill="none"/><circle cx="58" cy="40" r="4" fill="#111"/>`),
  tiere: _TRI(`<path d="M30 74 l6 -20 8 -6 14 0 8 8 -2 18 M44 48 l-6 -14 M60 50 l4 -16" stroke="#111" stroke-width="5" fill="none"/>`),
  baustelle: _TRI(`<circle cx="50" cy="30" r="5" fill="#111"/><path d="M50 35 l-4 14 8 0 z" fill="#111"/>
    <rect x="38" y="50" width="24" height="6" fill="#111"/><path d="M40 78 l8 -18 M60 78 l-8 -18" stroke="#111" stroke-width="5"/>`),
  ampel_voraus: _TRI(`<rect x="42" y="28" width="16" height="44" rx="4" fill="#111"/>
    <circle cx="50" cy="38" r="5" fill="#ff4136"/><circle cx="50" cy="50" r="5" fill="#ffd400"/><circle cx="50" cy="62" r="5" fill="#2ecc40"/>`),
  engstelle: _TRI(`<path d="M36 80 L44 40 M64 80 L56 40" stroke="#111" stroke-width="7" fill="none"/>`),
  gefaelle: _TRI(`<path d="M22 40 L78 80" stroke="#111" stroke-width="7"/><text x="58" y="50" font-size="16" font-weight="700" fill="#111" font-family="Arial">10%</text>`),
  steigung: _TRI(`<path d="M22 80 L78 40" stroke="#111" stroke-width="7"/><text x="30" y="52" font-size="16" font-weight="700" fill="#111" font-family="Arial">10%</text>`),
  bahnuebergang: _TRI(`<path d="M20 60 L80 60 M30 70 L70 70 M28 48 L72 72 M72 48 L28 72" stroke="#111" stroke-width="4" fill="none"/>`),
  steinschlag: _TRI(`<path d="M30 30 L62 78" stroke="#111" stroke-width="4"/><circle cx="50" cy="52" r="5" fill="#111"/><circle cx="58" cy="68" r="7" fill="#111"/><circle cx="42" cy="72" r="4" fill="#111"/>`),
  schnee_glaette: _TRI(`<path d="M50 28 L50 78 M30 40 L70 66 M70 40 L30 66 M50 28 l-6 8 M50 28 l6 8 M30 40 l10 1 M70 66 l-10 -1" stroke="#111" stroke-width="3.5" fill="none"/>`),

  /* ===== YASAK (kırmızı çember) ===== */
  einfahrt_verboten: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#c1121f"/><rect x="22" y="43" width="56" height="14" fill="#fff"/></svg>`,
  fahrverbot_beide: _RND_V(``),
  ueberholverbot: _RND_V(`<rect x="20" y="40" width="28" height="20" rx="3" fill="#111"/><rect x="52" y="40" width="28" height="20" rx="3" fill="#c1121f"/>`),
  halten_verboten: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#0353a4" stroke="#c1121f" stroke-width="8"/>
    <line x1="22" y1="22" x2="78" y2="78" stroke="#c1121f" stroke-width="8"/>
    <line x1="78" y1="22" x2="22" y2="78" stroke="#c1121f" stroke-width="8"/></svg>`,
  parken_verboten: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#0353a4" stroke="#c1121f" stroke-width="8"/>
    <line x1="22" y1="22" x2="78" y2="78" stroke="#c1121f" stroke-width="8"/></svg>`,
  wenden_verboten: _RND_V(`<path d="M38 64 L38 46 a12 12 0 0 1 24 0 L62 60" fill="none" stroke="#111" stroke-width="6"/>
    <polygon points="62,66 56,54 68,54" fill="#111"/>${_SLASH}`),
  links_verboten: _RND_V(`<path d="M62 64 L46 48 M46 48 L46 60 M46 48 L58 48" stroke="#111" stroke-width="7" fill="none"/>${_SLASH}`),
  hupverbot: _RND_V(`<path d="M30 44 h10 l14 -10 v32 l-14 -10 h-10 z" fill="#111"/><path d="M62 40 q8 10 0 20" stroke="#111" stroke-width="4" fill="none"/>${_SLASH}`),
  fahrverbot_lkw: _RND_V(`<rect x="22" y="42" width="34" height="18" fill="#111"/><rect x="56" y="48" width="18" height="12" fill="#111"/><circle cx="34" cy="64" r="5" fill="#111"/><circle cx="64" cy="64" r="5" fill="#111"/>`),
  tempo30: _RND_V(`<text x="50" y="66" font-size="42" font-weight="700" fill="#111" text-anchor="middle" font-family="Arial">30</text>`),
  tempo50: _RND_V(`<text x="50" y="66" font-size="42" font-weight="700" fill="#111" text-anchor="middle" font-family="Arial">50</text>`),
  tempo70: _RND_V(`<text x="50" y="66" font-size="42" font-weight="700" fill="#111" text-anchor="middle" font-family="Arial">70</text>`),
  tempo100: _RND_V(`<text x="50" y="64" font-size="34" font-weight="700" fill="#111" text-anchor="middle" font-family="Arial">100</text>`),
  tempo_ende: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#fff" stroke="#111" stroke-width="5"/>
    <text x="50" y="64" font-size="34" font-weight="700" fill="#777" text-anchor="middle" font-family="Arial">50</text>
    <line x1="24" y1="76" x2="76" y2="24" stroke="#111" stroke-width="4"/></svg>`,

  /* ===== EMİR (mavi yuvarlak) ===== */
  vorgeschrieben_rechts: _RND_B(`<path d="M30 50 H60" stroke="#fff" stroke-width="9"/><polygon points="56,35 80,50 56,65" fill="#fff"/>`),
  vorgeschrieben_links: _RND_B(`<path d="M70 50 H40" stroke="#fff" stroke-width="9"/><polygon points="44,35 20,50 44,65" fill="#fff"/>`),
  vorgeschrieben_gerade: _RND_B(`<path d="M50 72 V40" stroke="#fff" stroke-width="9"/><polygon points="35,44 50,20 65,44" fill="#fff"/>`),
  kreisverkehr: _RND_B(`<path d="M50 30 a20 20 0 1 1 -18 11" fill="none" stroke="#fff" stroke-width="6"/><polygon points="28,44 36,30 44,46" fill="#fff"/>`),
  radweg: _RND_B(`<circle cx="36" cy="60" r="10" fill="none" stroke="#fff" stroke-width="4"/><circle cx="64" cy="60" r="10" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M36 60 L50 60 L58 44 M50 60 L64 60" stroke="#fff" stroke-width="3.5" fill="none"/><circle cx="56" cy="36" r="4" fill="#fff"/>`),
  gehweg: _RND_B(`<circle cx="50" cy="32" r="6" fill="#fff"/><path d="M50 38 l-3 16 M46 44 l-8 4 M54 44 l8 2 M48 54 l-5 18 M52 54 l4 18" stroke="#fff" stroke-width="4" fill="none"/>`),
  mindestgeschwindigkeit: _RND_B(`<text x="50" y="64" font-size="34" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">30</text>`),

  /* ===== BİLGİ (mavi dikdörtgen) ===== */
  autobahn: _RECT_B(`<path d="M25 75 L40 32 L60 32 L75 75" fill="none" stroke="#fff" stroke-width="6"/>
    <line x1="50" y1="37" x2="50" y2="78" stroke="#fff" stroke-width="6"/><circle cx="25" cy="78" r="5" fill="#fff"/><circle cx="75" cy="78" r="5" fill="#fff"/>`),
  ende_autobahn: `<svg viewBox="0 0 100 100">
    <rect x="6" y="14" width="88" height="72" rx="5" fill="#0353a4"/>
    <path d="M25 75 L40 32 L60 32 L75 75" fill="none" stroke="#fff" stroke-width="6"/>
    <line x1="50" y1="37" x2="50" y2="78" stroke="#fff" stroke-width="6"/><circle cx="25" cy="78" r="5" fill="#fff"/><circle cx="75" cy="78" r="5" fill="#fff"/>
    <line x1="14" y1="82" x2="86" y2="20" stroke="#c1121f" stroke-width="5"/></svg>`,
  autostrasse: _RECT_B(`<rect x="40" y="24" width="20" height="14" rx="2" fill="#fff"/><circle cx="45" cy="42" r="3.5" fill="#fff"/><circle cx="55" cy="42" r="3.5" fill="#fff"/>
    <path d="M30 78 L42 56 L58 56 L70 78" stroke="#fff" stroke-width="5" fill="none"/>`),
  einbahn: `<svg viewBox="0 0 100 100">
    <rect x="5" y="30" width="90" height="40" fill="#0353a4"/>
    <polygon points="20,50 65,40 65,60" fill="#fff"/><rect x="60" y="46" width="22" height="8" fill="#fff"/></svg>`,
  ortstafel: `<svg viewBox="0 0 140 80">
    <rect x="2" y="2" width="136" height="76" fill="#0353a4" stroke="#fff" stroke-width="3"/>
    <text x="70" y="48" font-size="22" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">WIEN</text></svg>`,
  ortsende: `<svg viewBox="0 0 140 80">
    <rect x="2" y="2" width="136" height="76" fill="#0353a4" stroke="#fff" stroke-width="3"/>
    <text x="70" y="48" font-size="22" font-weight="700" fill="#cfe0f5" text-anchor="middle" font-family="Arial">WIEN</text>
    <line x1="10" y1="70" x2="130" y2="10" stroke="#c1121f" stroke-width="5"/></svg>`,
  parkplatz: _RECT_B(`<text x="50" y="68" font-size="52" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial">P</text>`),
  fussgaengerzone: _RECT_B(`<circle cx="44" cy="34" r="6" fill="#fff"/><path d="M44 40 l-2 16 -8 6 M44 40 l2 16 8 6 M42 48 l4 0" stroke="#fff" stroke-width="3.5" fill="none"/>
    <circle cx="62" cy="40" r="4" fill="#fff"/><path d="M62 44 l-1 12 M58 50 l8 2" stroke="#fff" stroke-width="3" fill="none"/>`),
  sackgasse: _RECT_B(`<rect x="46" y="50" width="8" height="30" fill="#fff"/><rect x="34" y="40" width="32" height="12" fill="#c1121f"/>`),
  krankenhaus: _RECT_B(`<rect x="30" y="28" width="40" height="44" rx="4" fill="#fff"/><rect x="45" y="38" width="10" height="24" fill="#c1121f"/><rect x="38" y="45" width="24" height="10" fill="#c1121f"/>`),
  schutzweg_hinweis: _RECT_B(`<circle cx="50" cy="30" r="6" fill="#fff"/><path d="M50 36 l-3 14 M46 42 l-7 4 M54 42 l7 3 M48 50 l-4 14 M52 50 l4 14" stroke="#fff" stroke-width="3.5" fill="none"/>
    <rect x="34" y="70" width="6" height="10" fill="#fff"/><rect x="46" y="70" width="6" height="10" fill="#fff"/><rect x="58" y="70" width="6" height="10" fill="#fff"/>`),

  /* eski sorularla uyum için takma adlar */
  fussgaenger: _TRI(`<rect x="40" y="60" width="20" height="20" fill="#111"/><circle cx="50" cy="45" r="7" fill="#111"/>`)
};

/* ---- katalog grupları ---- */
const SIGN_GROUPS = {
  vorrang:   { tr: "Öncelik İşaretleri",  de: "Vorrangzeichen",     hint: "Kavşakta kim geçer?" },
  gefahr:    { tr: "Tehlike İşaretleri",  de: "Gefahrenzeichen",    hint: "Üçgen, kırmızı kenar – uyarır" },
  verbot:    { tr: "Yasak İşaretleri",    de: "Verbotszeichen",     hint: "Yuvarlak, kırmızı – yasaklar" },
  gebot:     { tr: "Emir İşaretleri",     de: "Gebotszeichen",      hint: "Mavi yuvarlak – zorunlu kılar" },
  hinweis:   { tr: "Bilgi İşaretleri",    de: "Hinweiszeichen",     hint: "Mavi dikdörtgen – bilgilendirir" }
};

/* ---- katalog: her işaretin adı ve anlamı ---- */
const SIGN_CATALOG = [
  // ÖNCELİK
  { id:"stop",                 de:"Halt – Vorrang geben",        tr:"Dur",                       group:"vorrang", info:"Tam DUR ve yol ver. Tekerlekler tamamen durmalı." },
  { id:"vorrang_geben",        de:"Vorrang geben",               tr:"Yol ver",                   group:"vorrang", info:"Diğer trafiğe yol ver; gerekirse dur (tam duruş şart değil)." },
  { id:"vorrangstrasse",       de:"Vorrangstraße",               tr:"Ana yol (öncelikli)",       group:"vorrang", info:"Bu yolda geçiş önceliği sizdedir." },
  { id:"ende_vorrangstrasse",  de:"Ende der Vorrangstraße",      tr:"Ana yol sonu",              group:"vorrang", info:"Öncelikli yol burada biter; artık öncelik yok." },
  { id:"gegenverkehr_vorrang", de:"Vorrang des Gegenverkehrs",   tr:"Karşıdan gelene yol ver",   group:"vorrang", info:"Dar geçişte karşıdan gelen önceliklidir; bekleyin." },
  { id:"vorrang_vor_gegenverkehr", de:"Vorrang vor Gegenverkehr",tr:"Karşıya karşı önceliğiniz var", group:"vorrang", info:"Dar geçişte önce siz geçersiniz; karşı taraf bekler." },

  // TEHLİKE
  { id:"gefahr_allgemein", de:"Andere Gefahren",            tr:"Diğer tehlikeler",          group:"gefahr", info:"Genel tehlike uyarısı; dikkatli ve yavaş gidin." },
  { id:"kreuzung",         de:"Kreuzung",                   tr:"Kavşak",                    group:"gefahr", info:"İleride kavşak var; öncelik kurallarına dikkat." },
  { id:"kurve_rechts",     de:"Gefährliche Kurve (rechts)", tr:"Tehlikeli viraj (sağa)",    group:"gefahr", info:"Sağa keskin viraj; hızınızı azaltın." },
  { id:"kurve_links",      de:"Gefährliche Kurve (links)",  tr:"Tehlikeli viraj (sola)",    group:"gefahr", info:"Sola keskin viraj; hızınızı azaltın." },
  { id:"doppelkurve",      de:"Doppelkurve",                tr:"Çift viraj (S)",            group:"gefahr", info:"Arka arkaya virajlar; yavaşlayın." },
  { id:"schleudergefahr",  de:"Schleudergefahr",            tr:"Kayma tehlikesi",           group:"gefahr", info:"Yol kaygan olabilir; ani fren ve direksiyondan kaçının." },
  { id:"schnee_glaette",   de:"Schnee oder Glatteis",       tr:"Kar / buzlanma",            group:"gefahr", info:"Buz/kar nedeniyle kayganlık; çok dikkatli sürün." },
  { id:"kinder",           de:"Kinder",                     tr:"Çocuklar (okul vb.)",       group:"gefahr", info:"Okul/oyun alanı yakını; çocuklar aniden çıkabilir." },
  { id:"radfahrer",        de:"Radfahrer",                  tr:"Bisikletliler",             group:"gefahr", info:"Bisiklet geçişi olabilir; dikkat edin." },
  { id:"tiere",            de:"Tiere (Wildwechsel)",        tr:"Hayvan geçişi",             group:"gefahr", info:"Yola hayvan/yabani hayvan çıkabilir." },
  { id:"baustelle",        de:"Baustelle",                  tr:"Yol çalışması",             group:"gefahr", info:"İleride çalışma var; yavaşlayın, işçilere dikkat." },
  { id:"ampel_voraus",     de:"Lichtsignalanlage",          tr:"Trafik ışığı (ileride)",    group:"gefahr", info:"İleride ışıklı kavşak var; durmaya hazır olun." },
  { id:"engstelle",        de:"Fahrbahnverengung",          tr:"Yol daralması",             group:"gefahr", info:"Yol daralıyor; gerekirse yol verin." },
  { id:"gefaelle",         de:"Gefährliches Gefälle",       tr:"Tehlikeli iniş",            group:"gefahr", info:"Dik iniş; motor frenini kullanın, hız kontrolü." },
  { id:"steigung",         de:"Steigung",                   tr:"Dik yokuş (çıkış)",         group:"gefahr", info:"Dik çıkış; uygun vites seçin." },
  { id:"bahnuebergang",    de:"Bahnübergang",               tr:"Hemzemin geçit",            group:"gefahr", info:"Tren geçidi yaklaşıyor; bariyer/ışığa uyun." },
  { id:"steinschlag",      de:"Steinschlag",                tr:"Kaya/taş düşmesi",          group:"gefahr", info:"Yola taş düşebilir; dikkatli geçin." },
  { id:"fussgaenger",      de:"Achtung Schutzweg",          tr:"Dikkat yaya geçidi",        group:"gefahr", info:"İleride yaya geçidi; yavaşlayıp yayalara dikkat." },

  // YASAK
  { id:"einfahrt_verboten", de:"Einfahrt verboten",         tr:"Girişi yasak",              group:"verbot", info:"Bu yöne giremezsiniz (genelde tek yönün ters ağzı)." },
  { id:"fahrverbot_beide",  de:"Fahrverbot (beide Richtungen)", tr:"Trafiğe kapalı",        group:"verbot", info:"Her iki yönde araç trafiğine kapalı." },
  { id:"ueberholverbot",    de:"Überholverbot",             tr:"Sollama yasak",             group:"verbot", info:"Çok izli araçları sollamak yasak." },
  { id:"halten_verboten",   de:"Halten und Parken verboten",tr:"Durmak ve park yasak",      group:"verbot", info:"Ne durabilir ne park edebilirsiniz (iki çizgi)." },
  { id:"parken_verboten",   de:"Parken verboten",           tr:"Park yasak",                group:"verbot", info:"Park yasak; kısa durma (Halten) serbest (tek çizgi)." },
  { id:"wenden_verboten",   de:"Umkehren verboten",         tr:"U dönüşü yasak",            group:"verbot", info:"Geri dönüş (U dönüşü) yapamazsınız." },
  { id:"links_verboten",    de:"Linksabbiegen verboten",    tr:"Sola dönüş yasak",          group:"verbot", info:"Sola dönemezsiniz." },
  { id:"hupverbot",         de:"Hupverbot",                 tr:"Korna yasak",               group:"verbot", info:"Tehlike dışında korna çalmak yasak." },
  { id:"fahrverbot_lkw",    de:"Fahrverbot für LKW",        tr:"Kamyona kapalı",            group:"verbot", info:"Belirtilen ağırlık üstü kamyonlara kapalı." },
  { id:"tempo30",           de:"Höchstgeschwindigkeit 30",  tr:"Azami hız 30",              group:"verbot", info:"30 km/sa'ı aşamazsınız." },
  { id:"tempo50",           de:"Höchstgeschwindigkeit 50",  tr:"Azami hız 50",              group:"verbot", info:"50 km/sa'ı aşamazsınız." },
  { id:"tempo70",           de:"Höchstgeschwindigkeit 70",  tr:"Azami hız 70",              group:"verbot", info:"70 km/sa'ı aşamazsınız." },
  { id:"tempo100",          de:"Höchstgeschwindigkeit 100", tr:"Azami hız 100",             group:"verbot", info:"100 km/sa'ı aşamazsınız." },
  { id:"tempo_ende",        de:"Ende der Geschw.beschränkung", tr:"Hız sınırı sonu",        group:"verbot", info:"Önceki hız sınırı burada biter." },

  // EMİR
  { id:"vorgeschrieben_rechts",  de:"Vorgeschrieben: rechts",  tr:"Zorunlu yön: sağa",     group:"gebot", info:"Sağa gitmek zorunludur." },
  { id:"vorgeschrieben_links",   de:"Vorgeschrieben: links",   tr:"Zorunlu yön: sola",     group:"gebot", info:"Sola gitmek zorunludur." },
  { id:"vorgeschrieben_gerade",  de:"Vorgeschrieben: geradeaus", tr:"Zorunlu yön: düz",    group:"gebot", info:"Düz devam etmek zorunludur." },
  { id:"kreisverkehr",           de:"Kreisverkehr",            tr:"Dönel kavşak",          group:"gebot", info:"Ada etrafında ok yönünde dönülür; içeridekiler öncelikli." },
  { id:"radweg",                 de:"Radweg",                  tr:"Bisiklet yolu",         group:"gebot", info:"Bisikletliler için ayrılmış zorunlu yol." },
  { id:"gehweg",                 de:"Gehweg",                  tr:"Yaya yolu",             group:"gebot", info:"Yayalar için ayrılmış yol." },
  { id:"mindestgeschwindigkeit", de:"Mindestgeschwindigkeit",  tr:"Asgari (en az) hız",    group:"gebot", info:"Belirtilen hızın ALTINA inemezsiniz (mavi = emir)." },

  // BİLGİ
  { id:"autobahn",          de:"Autobahn",                  tr:"Otoyol başlangıcı",         group:"hinweis", info:"Otoyol kuralları başlar (Vignette, 130 km/sa vb.)." },
  { id:"ende_autobahn",     de:"Ende der Autobahn",         tr:"Otoyol sonu",               group:"hinweis", info:"Otoyol biter; otoyol kuralları sona erer." },
  { id:"autostrasse",       de:"Autostraße",                tr:"Hızlı yol",                 group:"hinweis", info:"Otoyola benzer hızlı yol; azami 100 km/sa." },
  { id:"einbahn",           de:"Einbahn",                   tr:"Tek yön",                   group:"hinweis", info:"Trafik yalnızca ok yönünde akar." },
  { id:"ortstafel",         de:"Ortstafel",                 tr:"Yerleşim yeri başı",        group:"hinweis", info:"Yerleşim yeri başlar; azami 50 km/sa." },
  { id:"ortsende",          de:"Ortsende",                  tr:"Yerleşim yeri sonu",        group:"hinweis", info:"Yerleşim yeri biter; genelde 100 km/sa'a izin." },
  { id:"parkplatz",         de:"Parkplatz",                 tr:"Park yeri",                 group:"hinweis", info:"Park etmenin serbest olduğu alan." },
  { id:"fussgaengerzone",   de:"Fußgängerzone",             tr:"Yaya bölgesi",              group:"hinweis", info:"Sadece yayalara ait alan; araç girişi kısıtlı." },
  { id:"sackgasse",         de:"Sackgasse",                 tr:"Çıkmaz sokak",              group:"hinweis", info:"Yol ileride biter, çıkış yok." },
  { id:"krankenhaus",       de:"Krankenhaus",               tr:"Hastane",                   group:"hinweis", info:"Yakında hastane; gürültüye dikkat." },
  { id:"schutzweg_hinweis", de:"Schutzweg",                 tr:"Yaya geçidi (bilgi)",       group:"hinweis", info:"Burada yaya geçidi vardır; yayalara yol verin." }
];

if (typeof module !== 'undefined') module.exports = { SIGNS, SIGN_GROUPS, SIGN_CATALOG };
