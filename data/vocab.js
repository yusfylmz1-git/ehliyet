/* =====================================================================
   TRAFİK TERİMLERİ SÖZLÜĞÜ – Almanca ⇄ Türkçe
   ---------------------------------------------------------------------
   Sınav metinlerinde en sık geçen Almanca trafik kelimeleri.
   Almancası zayıf olan kullanıcı önce bu kartları çalışırsa
   soruları çok daha kolay anlar.
   Her terim: de (Almanca), tr (Türkçe), bsp (örnek/açıklama)
   ===================================================================== */

const VOCAB = [
  { de: "der Vorrang",            tr: "geçiş önceliği",            bsp: "Wer hat Vorrang? = Kimin önceliği var?" },
  { de: "Vorrang geben",         tr: "yol vermek",                bsp: "Sie müssen Vorrang geben = Yol vermelisiniz." },
  { de: "die Kreuzung",          tr: "kavşak",                    bsp: "an der Kreuzung = kavşakta" },
  { de: "der Kreisverkehr",      tr: "dönel kavşak (göbek)",      bsp: "im Kreisverkehr = dönel kavşakta" },
  { de: "die Ampel",             tr: "trafik ışığı",              bsp: "Die Ampel ist rot = Işık kırmızı." },
  { de: "das Verkehrszeichen",   tr: "trafik işareti/levhası",    bsp: "Was bedeutet dieses Verkehrszeichen? = Bu işaret ne demek?" },
  { de: "der Lenker / der Fahrer",tr: "sürücü",                   bsp: "der PKW-Lenker = otomobil sürücüsü" },
  { de: "der PKW",               tr: "binek otomobil",            bsp: "PKW = Personenkraftwagen" },
  { de: "der LKW",               tr: "kamyon",                    bsp: "LKW = Lastkraftwagen" },
  { de: "die Geschwindigkeit",   tr: "hız",                       bsp: "Höchstgeschwindigkeit = azami hız" },
  { de: "die Höchstgeschwindigkeit",tr: "azami (en yüksek) hız",  bsp: "Höchstgeschwindigkeit 50 km/h" },
  { de: "das Ortsgebiet",        tr: "yerleşim yeri (şehir içi)", bsp: "im Ortsgebiet = yerleşim yerinde" },
  { de: "die Freilandstraße",    tr: "şehir dışı yol",            bsp: "auf der Freilandstraße = şehir dışı yolda" },
  { de: "die Autobahn",          tr: "otoyol",                    bsp: "auf der Autobahn = otoyolda" },
  { de: "die Vignette",          tr: "otoyol pulu/etiketi",       bsp: "gültige Vignette = geçerli vignette" },
  { de: "die Rettungsgasse",     tr: "kurtarma koridoru",         bsp: "Rettungsgasse bilden = koridor oluşturmak" },
  { de: "überholen",             tr: "sollamak, geçmek",          bsp: "Überholen verboten = sollama yasak" },
  { de: "das Überholverbot",     tr: "sollama yasağı",            bsp: "Hier gilt Überholverbot." },
  { de: "halten",                tr: "(kısa süre) durmak",        bsp: "Halten verboten = durmak yasak" },
  { de: "parken",                tr: "park etmek",                bsp: "Parken verboten = park yasak" },
  { de: "verboten",              tr: "yasak",                     bsp: "Einfahrt verboten = giriş yasak" },
  { de: "erlaubt",               tr: "izinli, serbest",           bsp: "Das ist erlaubt = Bu serbest." },
  { de: "der Sicherheitsabstand",tr: "güvenlik mesafesi",         bsp: "Abstand halten = mesafe bırakmak" },
  { de: "der Bremsweg",          tr: "fren mesafesi",             bsp: "Der Bremsweg wird länger = Fren mesafesi uzar." },
  { de: "der Anhalteweg",        tr: "durma mesafesi (toplam)",   bsp: "Reaktionsweg + Bremsweg" },
  { de: "bremsen",               tr: "fren yapmak",               bsp: "stark bremsen = sert fren yapmak" },
  { de: "der Gurt / Sicherheitsgurt",tr: "emniyet kemeri",        bsp: "Gurt anlegen = kemer takmak" },
  { de: "der Kindersitz",        tr: "çocuk koltuğu",             bsp: "Kinder brauchen einen Kindersitz." },
  { de: "der Fußgänger",         tr: "yaya",                      bsp: "Fußgänger queren = yayalar geçiyor" },
  { de: "der Schutzweg",         tr: "yaya geçidi",               bsp: "am Schutzweg anhalten = geçitte durmak" },
  { de: "die Sicht",             tr: "görüş",                     bsp: "schlechte Sicht = kötü görüş" },
  { de: "der Nebel",             tr: "sis",                       bsp: "bei Nebel = siste" },
  { de: "das Abblendlicht",      tr: "kısa far",                  bsp: "Abblendlicht einschalten = kısa farı açmak" },
  { de: "das Fernlicht",         tr: "uzun far",                  bsp: "Fernlicht blendet = uzun far göz alır." },
  { de: "die Warnweste",         tr: "reflektörlü yelek",         bsp: "Warnweste anziehen = yelek giymek" },
  { de: "das Warndreieck / Pannendreieck",tr: "üçgen reflektör",  bsp: "Warndreieck aufstellen = üçgeni koymak" },
  { de: "der Verbandskasten",    tr: "ilk yardım çantası",        bsp: "Verbandskasten mitführen = çanta bulundurmak" },
  { de: "die Panne",             tr: "arıza",                     bsp: "eine Panne haben = arızalanmak" },
  { de: "der Pannenstreifen",    tr: "emniyet şeridi",            bsp: "auf den Pannenstreifen fahren" },
  { de: "der Unfall",            tr: "kaza",                      bsp: "ein Unfall mit Personenschaden = yaralanmalı kaza" },
  { de: "die Erste Hilfe",       tr: "ilk yardım",                bsp: "Erste Hilfe leisten = ilk yardım yapmak" },
  { de: "der Notruf",            tr: "acil çağrı/numara",         bsp: "Notruf 144 / 112" },
  { de: "die Rettung",           tr: "ambulans/cankurtaran",      bsp: "die Rettung rufen = ambulans çağırmak" },
  { de: "das Einsatzfahrzeug",   tr: "acil durum aracı",          bsp: "Blaulicht = mavi ışık" },
  { de: "der Führerschein",      tr: "ehliyet",                   bsp: "Führerschein auf Probe = deneme ehliyeti" },
  { de: "die Probezeit",         tr: "deneme süresi",             bsp: "3 Jahre Probezeit" },
  { de: "der Zulassungsschein",  tr: "araç ruhsatı",              bsp: "Zulassungsschein mitführen" },
  { de: "die Promillegrenze",    tr: "alkol sınırı",              bsp: "0,5 Promille" },
  { de: "müde / die Übermüdung", tr: "yorgun / aşırı yorgunluk",  bsp: "Übermüdung am Steuer = direksiyonda yorgunluk" },
  { de: "der Reifen",            tr: "lastik",                    bsp: "Winterreifen = kış lastiği" },
  { de: "die Profiltiefe",       tr: "diş derinliği",             bsp: "Mindestprofiltiefe = asgari diş derinliği" },
  { de: "der Reifendruck",       tr: "lastik basıncı",            bsp: "Reifendruck prüfen = basıncı kontrol etmek" },
  { de: "abbiegen",              tr: "dönmek (sağa/sola)",        bsp: "links abbiegen = sola dönmek" },
  { de: "blinken / der Blinker", tr: "sinyal vermek / sinyal",    bsp: "Blinker setzen = sinyal vermek" },
  { de: "die Einbahn",           tr: "tek yön",                   bsp: "Einbahnstraße = tek yönlü yol" },
  { de: "geradeaus",             tr: "düz (ileri)",               bsp: "geradeaus fahren = düz gitmek" },
  { de: "entgegenkommend",       tr: "karşıdan gelen",            bsp: "entgegenkommender Verkehr = karşı yönden gelen trafik" },
  { de: "die Schrittgeschwindigkeit",tr: "yürüme hızı",           bsp: "mit Schrittgeschwindigkeit fahren" }
];

if (typeof module !== 'undefined') module.exports = VOCAB;
