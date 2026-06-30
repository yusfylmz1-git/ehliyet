/* =====================================================================
   SORU BANKASI – Avusturya Ehliyet Teori Sınavı (Führerschein Klasse B)
   ---------------------------------------------------------------------
   Her soru:
     id      : benzersiz numara
     cat     : kategori anahtarı (CATEGORIES içinde tanımlı)
     img     : (opsiyonel) signs.js içindeki işaret id'si
     q       : Almanca soru metni
     qTr     : Türkçe çevirisi
     answers : [{ de: Almanca şık, tr: Türkçe şık, ok: doğru mu? }]
               -> Birden fazla doğru şık olabilir (gerçek sınavdaki gibi).
     exp     : Türkçe açıklama (NEDEN doğru/yanlış)
     diff    : zorluk 1..3
   ---------------------------------------------------------------------
   ÖNEMLİ NOT: Bu sorular gerçek Avusturya trafik kurallarına (StVO,
   KFG, FSG) dayalı ÖZGÜN alıştırma sorularıdır. Resmî sınav sorularının
   birebir kopyası DEĞİLDİR; amaç kuralları kavratmaktır.
   ===================================================================== */

const CATEGORIES = {
  verkehrszeichen: { tr: "Trafik İşaretleri",       de: "Verkehrszeichen",        icon: "🚸" },
  vorrang:         { tr: "Geçiş Önceliği",          de: "Vorrang",                icon: "🔀" },
  geschwindigkeit: { tr: "Hız Limitleri",           de: "Geschwindigkeit",        icon: "🚗" },
  alkohol:         { tr: "Alkol ve Uyuşturucu",     de: "Alkohol & Drogen",       icon: "🍺" },
  ueberholen:      { tr: "Sollama",                 de: "Überholen",              icon: "↔️" },
  parken:          { tr: "Durma ve Park Etme",      de: "Halten & Parken",        icon: "🅿️" },
  autobahn:        { tr: "Otoyol",                  de: "Autobahn",               icon: "🛣️" },
  technik:         { tr: "Araç Tekniği & Donanım",  de: "Fahrzeugtechnik",        icon: "🔧" },
  umwelt:          { tr: "Çevre & Ekonomik Sürüş",  de: "Umwelt & Ökonomie",      icon: "🌿" },
  verhalten:       { tr: "Davranış & Özel Durumlar",de: "Verhalten im Verkehr",   icon: "⚠️" },
  dokumente:       { tr: "Belgeler & Yasal Konular",de: "Dokumente & Recht",      icon: "📄" }
};

const QUESTIONS = [
  /* ---------------- HIZ LİMİTLERİ ---------------- */
  {
    id: 1, cat: "geschwindigkeit", img: "ortstafel", diff: 1,
    q: "Sie fahren mit einem PKW. Welche Höchstgeschwindigkeit gilt im Ortsgebiet?",
    qTr: "Bir otomobille gidiyorsunuz. Yerleşim yerinde (Ortsgebiet) azami hız nedir?",
    answers: [
      { de: "50 km/h", tr: "50 km/sa", ok: true },
      { de: "70 km/h", tr: "70 km/sa", ok: false },
      { de: "30 km/h", tr: "30 km/sa", ok: false },
      { de: "100 km/h", tr: "100 km/sa", ok: false }
    ],
    exp: "Ortsgebiet (yerleşim yeri) mavi 'Ortstafel' levhasıyla başlar. Aksi belirtilmedikçe azami hız 50 km/sa'tir. Levha bittiğinde (üzeri çizili) yerleşim yeri sona erer."
  },
  {
    id: 2, cat: "geschwindigkeit", diff: 1,
    q: "Welche Höchstgeschwindigkeit gilt für einen PKW auf der Freilandstraße?",
    qTr: "Şehir dışı yolda (Freilandstraße) otomobil için azami hız nedir?",
    answers: [
      { de: "100 km/h", tr: "100 km/sa", ok: true },
      { de: "130 km/h", tr: "130 km/sa", ok: false },
      { de: "80 km/h", tr: "80 km/sa", ok: false },
      { de: "50 km/h", tr: "50 km/sa", ok: false }
    ],
    exp: "Freilandstraße = yerleşim yeri dışındaki normal kara yolu. Otomobil için azami hız 100 km/sa'tir. (Otoyol 'Autobahn' 130, hızlı yol 'Autostraße' 100 km/sa.)"
  },
  {
    id: 3, cat: "geschwindigkeit", img: "autobahn", diff: 1,
    q: "Welche Höchstgeschwindigkeit gilt für einen PKW auf der Autobahn?",
    qTr: "Otoyolda (Autobahn) otomobil için azami hız nedir?",
    answers: [
      { de: "130 km/h", tr: "130 km/sa", ok: true },
      { de: "100 km/h", tr: "100 km/sa", ok: false },
      { de: "160 km/h", tr: "160 km/sa", ok: false },
      { de: "Keine Begrenzung", tr: "Sınırsız", ok: false }
    ],
    exp: "Avusturya otoyollarında genel azami hız 130 km/sa'tir. Bazı kesimlerde levhayla 100 veya gece daha düşük (örn. IG-L çevre bölgeleri) olabilir. Almanya'dan farklı olarak 'sınırsız' bölge yoktur."
  },
  {
    id: 4, cat: "geschwindigkeit", diff: 2,
    q: "Mit einem Probeführerschein (Führerschein auf Probe) – gilt für Sie eine besondere Geschwindigkeitsbegrenzung?",
    qTr: "Deneme süreli ehliyetle (Probeführerschein) sizin için özel bir hız sınırı var mı?",
    answers: [
      { de: "Nein, es gelten die normalen Geschwindigkeiten", tr: "Hayır, normal hız limitleri geçerlidir", ok: true },
      { de: "Ja, höchstens 80 km/h überall", tr: "Evet, her yerde en fazla 80 km/sa", ok: false },
      { de: "Ja, höchstens 100 km/h auf der Autobahn", tr: "Evet, otoyolda en fazla 100 km/sa", ok: false },
      { de: "Ja, nur tagsüber fahren", tr: "Evet, sadece gündüz sürmek", ok: false }
    ],
    exp: "Deneme süresinde (3 yıl) hız limitleri normal sürücülerle AYNIDIR. Özel kısıtlama hız değil ALKOL'dür: deneme sürücüsü için sınır 0,1 promildir (neredeyse sıfır)."
  },

  /* ---------------- ALKOL & UYUŞTURUCU ---------------- */
  {
    id: 5, cat: "alkohol", diff: 1,
    q: "Wie hoch ist die allgemeine Promillegrenze für PKW-Lenker in Österreich?",
    qTr: "Avusturya'da otomobil sürücüleri için genel alkol (promil) sınırı kaçtır?",
    answers: [
      { de: "0,5 Promille", tr: "0,5 promil", ok: true },
      { de: "0,8 Promille", tr: "0,8 promil", ok: false },
      { de: "0,0 Promille", tr: "0,0 promil", ok: false },
      { de: "0,3 Promille", tr: "0,3 promil", ok: false }
    ],
    exp: "Avusturya'da genel sınır 0,5 promildir (0,5 g/l kandaki alkol). Ancak deneme sürücüleri (Probeführerschein), L17 öğrenci sürücüler ve profesyonel sürücüler için sınır 0,1 promildir."
  },
  {
    id: 6, cat: "alkohol", diff: 2,
    q: "Welche Promillegrenze gilt für Lenker mit Probeführerschein?",
    qTr: "Deneme süreli ehliyeti (Probeführerschein) olan sürücüler için hangi alkol sınırı geçerlidir?",
    answers: [
      { de: "0,1 Promille", tr: "0,1 promil", ok: true },
      { de: "0,5 Promille", tr: "0,5 promil", ok: false },
      { de: "0,3 Promille", tr: "0,3 promil", ok: false },
      { de: "0,0 Promille", tr: "0,0 promil", ok: false }
    ],
    exp: "Deneme süresindeki sürücüler için sınır 0,1 promildir. Bu pratikte 'hiç alkol alma' anlamına gelir. Aşılırsa deneme süresi uzar ve zorunlu eğitim (Nachschulung) gerekir."
  },
  {
    id: 7, cat: "alkohol", diff: 2,
    q: "Was sind typische Auswirkungen von Alkohol auf das Fahren?",
    qTr: "Alkolün sürüş üzerindeki tipik etkileri nelerdir?",
    answers: [
      { de: "Die Reaktionszeit wird länger", tr: "Tepki süresi uzar", ok: true },
      { de: "Die Selbstüberschätzung steigt", tr: "Kişi kendini olduğundan yetenekli sanır (özgüven artar)", ok: true },
      { de: "Das Sehvermögen wird schlechter", tr: "Görme yeteneği kötüleşir", ok: true },
      { de: "Die Fahrfähigkeit verbessert sich", tr: "Sürüş becerisi gelişir", ok: false }
    ],
    exp: "Alkol tepki süresini uzatır, görmeyi ve mesafe algısını bozar, riskli davranışı ve aşırı özgüveni artırır. Sürüşü ASLA iyileştirmez. Birden fazla doğru şık vardır."
  },
  {
    id: 8, cat: "alkohol", diff: 2,
    q: "Sie haben Medikamente eingenommen, die müde machen können. Wie verhalten Sie sich?",
    qTr: "Uyku yapabilen ilaçlar aldınız. Nasıl davranırsınız?",
    answers: [
      { de: "Ich lese den Beipackzettel und frage im Zweifel den Arzt/Apotheker", tr: "Prospektüsü okurum, şüphe varsa doktora/eczacıya sorarım", ok: true },
      { de: "Ich verzichte aufs Fahren, wenn ich mich beeinträchtigt fühle", tr: "Kendimi etkilenmiş hissedersem araç kullanmaktan vazgeçerim", ok: true },
      { de: "Ich fahre trotzdem schnell, um es hinter mich zu bringen", tr: "Yine de bir an önce bitirmek için hızlı sürerim", ok: false },
      { de: "Medikamente haben nie Einfluss auf das Fahren", tr: "İlaçların sürüşe asla etkisi olmaz", ok: false }
    ],
    exp: "Bazı ilaçlar (uyku, alerji, ağrı kesici vb.) tepkiyi ve dikkati azaltır. Prospektüse bakın, gerekirse doktora danışın ve etkilendiğinizi hissederseniz araç kullanmayın."
  },

  /* ---------------- GEÇİŞ ÖNCELİĞİ ---------------- */
  {
    id: 9, cat: "vorrang", diff: 2,
    q: "Eine ungeregelte Kreuzung (keine Schilder, keine Ampel). Wer hat Vorrang?",
    qTr: "İşaretsiz ve ışıksız (düzenlenmemiş) bir kavşak. Kimin geçiş önceliği vardır?",
    answers: [
      { de: "Der von rechts kommende Verkehr (Rechtsregel)", tr: "Sağdan gelen araç (sağ kuralı / Rechtsregel)", ok: true },
      { de: "Der von links kommende Verkehr", tr: "Soldan gelen araç", ok: false },
      { de: "Der schnellere Fahrer", tr: "Daha hızlı olan sürücü", ok: false },
      { de: "Der größere Fahrzeug", tr: "Daha büyük araç", ok: false }
    ],
    exp: "İşaret veya ışık yoksa 'Rechtsregel' geçerlidir: SAĞDAN gelene yol verilir. 'Rechts vor Links' = sağdaki önceliklidir."
  },
  {
    id: 10, cat: "vorrang", img: "stop", diff: 1,
    q: "Was bedeutet dieses Verkehrszeichen?",
    qTr: "Bu trafik işareti ne anlama gelir?",
    answers: [
      { de: "Anhalten und Vorrang geben", tr: "Tam durmak ve yol vermek (zorunlu)", ok: true },
      { de: "Nur langsamer fahren", tr: "Sadece yavaşlamak", ok: false },
      { de: "Vorrangstraße", tr: "Ana yol (öncelikli yol)", ok: false },
      { de: "Einfahrt verboten", tr: "Girişi yasak", ok: false }
    ],
    exp: "STOP işareti: aracı tam DURDURMAK (tekerlekler dönmeyecek) ve diğer trafiğe yol vermek zorunludur. Sadece yavaşlamak yeterli değildir."
  },
  {
    id: 11, cat: "vorrang", img: "vorrang_geben", diff: 1,
    q: "Was bedeutet das umgekehrte Dreieck (rot-weiß)?",
    qTr: "Ters duran kırmızı-beyaz üçgen ne anlama gelir?",
    answers: [
      { de: "Vorrang geben", tr: "Yol ver (geçiş hakkını ver)", ok: true },
      { de: "Vorrangstraße", tr: "Ana yol", ok: false },
      { de: "Halt, Zollkontrolle", tr: "Dur, gümrük kontrolü", ok: false },
      { de: "Überholverbot", tr: "Sollama yasağı", ok: false }
    ],
    exp: "Ters üçgen 'Vorrang geben' = yol ver demektir. Mutlaka durmak şart değildir ama gerekirse durup diğerlerine yol vermelisiniz. STOP'tan farkı: zorunlu tam duruş yoktur."
  },
  {
    id: 12, cat: "vorrang", img: "vorrangstrasse", diff: 1,
    q: "Sie fahren auf einer Straße mit diesem Schild (gelbes Quadrat). Was gilt für Sie?",
    qTr: "Üzerinde bu işaret (sarı baklava) olan bir yolda gidiyorsunuz. Sizin için ne geçerlidir?",
    answers: [
      { de: "Ich habe Vorrang (Vorrangstraße)", tr: "Geçiş önceliğim var (öncelikli/ana yol)", ok: true },
      { de: "Ich muss überall anhalten", tr: "Her yerde durmak zorundayım", ok: false },
      { de: "Ich darf nicht überholen", tr: "Sollama yapamam", ok: false },
      { de: "Hier ist Einbahn", tr: "Burası tek yön", ok: false }
    ],
    exp: "Sarı baklava (Vorrangstraße) öncelikli yol demektir: kavşaklarda geçiş önceliği sizdedir. İşaretin üzeri siyah çizgiyle çizilirse öncelik sona erer."
  },
  {
    id: 13, cat: "vorrang", img: "kreisverkehr", diff: 2,
    q: "Wer hat im Kreisverkehr (mit Vorschriftszeichen) Vorrang?",
    qTr: "Dönel kavşakta (işaretli) kimin geçiş önceliği vardır?",
    answers: [
      { de: "Die Fahrzeuge, die bereits im Kreis fahren", tr: "Hâlihazırda dönel kavşağın içinde olan araçlar", ok: true },
      { de: "Die Fahrzeuge, die einfahren wollen", tr: "Kavşağa girmek isteyen araçlar", ok: false },
      { de: "Immer der von rechts", tr: "Her zaman sağdan gelen", ok: false },
      { de: "Wer zuerst hupt", tr: "İlk korna çalan", ok: false }
    ],
    exp: "İşaretli dönel kavşakta (Kreisverkehr) içerideki araçlar önceliklidir; girerken onlara yol verirsiniz. Çıkışta normalde sinyal verilir, içeride dönerken kural olarak sinyal verilmez."
  },

  /* ---------------- TRAFİK İŞARETLERİ ---------------- */
  {
    id: 14, cat: "verkehrszeichen", img: "ueberholverbot", diff: 1,
    q: "Was bedeutet dieses Schild?",
    qTr: "Bu işaret ne anlama gelir?",
    answers: [
      { de: "Überholen verboten", tr: "Sollama (geçme) yasak", ok: true },
      { de: "Parken verboten", tr: "Park yasak", ok: false },
      { de: "Einbahnstraße", tr: "Tek yön", ok: false },
      { de: "Mindestabstand halten", tr: "Asgari mesafe bırak", ok: false }
    ],
    exp: "İki araç sembollü kırmızı çemberli işaret 'Überholverbot' = sollama yasağı demektir. Çok şeritli araçları sollamak yasaktır (motosiklet vb. tek izli araçlar hariç tutulabilir)."
  },
  {
    id: 15, cat: "verkehrszeichen", img: "einbahn", diff: 1,
    q: "Was bedeutet das blaue Schild mit weißem Pfeil ('Einbahn')?",
    qTr: "Beyaz oklu mavi işaret ('Einbahn') ne anlama gelir?",
    answers: [
      { de: "Einbahnstraße – Fahren nur in Pfeilrichtung", tr: "Tek yön – sadece ok yönünde gidilir", ok: true },
      { de: "Vorgeschriebene Fahrtrichtung für alle", tr: "Herkes için zorunlu dönüş yönü", ok: false },
      { de: "Autobahnbeginn", tr: "Otoyol başlangıcı", ok: false },
      { de: "Sackgasse", tr: "Çıkmaz sokak", ok: false }
    ],
    exp: "'Einbahn' tek yönlü yolu gösterir; trafik yalnızca ok yönünde akar. Karşı yönden bu yola girilmez (girişte 'Einfahrt verboten' kırmızı işareti bulunur)."
  },
  {
    id: 16, cat: "verkehrszeichen", img: "fussgaenger", diff: 1,
    q: "Was zeigt dieses dreieckige Gefahrenzeichen?",
    qTr: "Bu üçgen tehlike işareti neyi gösterir?",
    answers: [
      { de: "Achtung Schutzweg / Fußgängerübergang", tr: "Dikkat, yaya geçidi yaklaşıyor", ok: true },
      { de: "Spielende Kinder", tr: "Oynayan çocuklar", ok: false },
      { de: "Fußgängerzone", tr: "Yaya bölgesi (sadece yayalar)", ok: false },
      { de: "Hier dürfen keine Fußgänger gehen", tr: "Burada yayalar yürüyemez", ok: false }
    ],
    exp: "Kırmızı kenarlı üçgen = TEHLİKE/uyarı işareti. Bu işaret yaklaşan bir yaya geçidini (Schutzweg) haber verir; hızınızı azaltıp yayalara dikkat etmelisiniz."
  },
  {
    id: 17, cat: "verkehrszeichen", diff: 2,
    q: "Welche Form/Farbe haben Gefahrenzeichen (Warnzeichen) in Österreich?",
    qTr: "Avusturya'da tehlike (uyarı) işaretleri hangi şekil/renktedir?",
    answers: [
      { de: "Dreieckig mit roter Umrandung", tr: "Üçgen, kırmızı kenarlı", ok: true },
      { de: "Rund mit blauer Fläche", tr: "Yuvarlak, mavi zeminli", ok: false },
      { de: "Achteckig und rot", tr: "Sekizgen ve kırmızı", ok: false },
      { de: "Quadratisch und grün", tr: "Kare ve yeşil", ok: false }
    ],
    exp: "Üçgen + kırmızı kenar = tehlike/uyarı (Gefahrenzeichen). Yuvarlak = emir/yasak işareti. Mavi yuvarlak = zorunluluk/bilgi. Sekizgen kırmızı = sadece STOP."
  },

  /* ---------------- SOLLAMA ---------------- */
  {
    id: 18, cat: "ueberholen", diff: 2,
    q: "Auf welcher Seite überholen Sie in Österreich normalerweise?",
    qTr: "Avusturya'da normalde hangi taraftan sollama yaparsınız?",
    answers: [
      { de: "Links", tr: "Soldan", ok: true },
      { de: "Rechts", tr: "Sağdan", ok: false },
      { de: "Egal, beide Seiten", tr: "Fark etmez, iki taraftan da", ok: false },
      { de: "Nur über den Pannenstreifen", tr: "Sadece emniyet şeridinden", ok: false }
    ],
    exp: "Kural: solladığınız aracın SOLUNDAN geçersiniz. Sağdan geçmek genelde yasaktır. İstisna: trafiğin şeritler halinde ilerlediği durum, sola dönmek için sıraya geçmiş araç vb."
  },
  {
    id: 19, cat: "ueberholen", diff: 2,
    q: "Wann dürfen Sie NICHT überholen?",
    qTr: "Hangi durumlarda sollama yapamazsınız?",
    answers: [
      { de: "Bei unklarer Verkehrslage / unübersichtlicher Stelle", tr: "Görüşün kapalı / belirsiz olduğu yerlerde", ok: true },
      { de: "Vor und auf Schutzwegen (Zebrastreifen)", tr: "Yaya geçidi öncesi ve üzerinde", ok: true },
      { de: "Bei Überholverbotszeichen", tr: "Sollama yasağı işareti olan yerde", ok: true },
      { de: "Wenn die Strecke gerade und gut einsehbar ist", tr: "Yol düz ve görüş açıkken", ok: false }
    ],
    exp: "Görüşün kapalı olduğu (tepe, viraj, sis), yaya geçitlerinde, sollama yasağı levhasında ve karşı trafiğin engelleneceği her durumda sollama YASAKTIR. Yol düz ve açıksa ise sollama yapılabilir."
  },
  {
    id: 20, cat: "ueberholen", diff: 2,
    q: "Sie wollen überholen. Was tun Sie unmittelbar vor dem Überholen?",
    qTr: "Sollama yapmak istiyorsunuz. Sollamadan hemen önce ne yaparsınız?",
    answers: [
      { de: "Blinken (Fahrtrichtungsanzeiger) setzen", tr: "Sinyal veririm", ok: true },
      { de: "Den Schulterblick / Spiegel kontrollieren", tr: "Aynaları ve omuz üstü (kör nokta) kontrolü yaparım", ok: true },
      { de: "Ausreichenden Sicherheitsabstand sicherstellen", tr: "Yeterli güvenlik mesafesinin olduğundan emin olurum", ok: true },
      { de: "Sofort ohne Blick ausscheren", tr: "Bakmadan hemen şerit değiştiririm", ok: false }
    ],
    exp: "Sollama sırası: ayna kontrolü → kör nokta (Schulterblick) → sinyal → güvenli mesafe varsa şerit değişimi. 'Bakmadan' çıkmak en tehlikeli ve yanlış davranıştır."
  },

  /* ---------------- DURMA & PARK ---------------- */
  {
    id: 21, cat: "parken", img: "halten_verboten", diff: 2,
    q: "Was bedeutet das blaue runde Schild mit zwei roten Querstrichen (X)?",
    qTr: "İki kırmızı çapraz çizgili (X) mavi yuvarlak işaret ne anlama gelir?",
    answers: [
      { de: "Halten und Parken verboten", tr: "Durmak ve park etmek yasak", ok: true },
      { de: "Nur Parken verboten", tr: "Sadece park etmek yasak", ok: false },
      { de: "Halten erlaubt, Parken verboten", tr: "Durmak serbest, park yasak", ok: false },
      { de: "Waschanlage", tr: "Yıkama alanı", ok: false }
    ],
    exp: "İki çapraz çizgi (X) = 'Halten und Parken verboten' = durmak da park etmek de yasak. Tek çapraz çizgi ise yalnızca park yasağıdır (kısa durma serbest)."
  },
  {
    id: 22, cat: "parken", img: "parken_verboten", diff: 1,
    q: "Was bedeutet das blaue runde Schild mit einem roten Querstrich?",
    qTr: "Tek kırmızı çapraz çizgili mavi yuvarlak işaret ne anlama gelir?",
    answers: [
      { de: "Parken verboten (kurzes Halten erlaubt)", tr: "Park yasak (kısa süreli durma serbest)", ok: true },
      { de: "Halten und Parken verboten", tr: "Durmak ve park yasak", ok: false },
      { de: "Einbahn", tr: "Tek yön", ok: false },
      { de: "Vorrang geben", tr: "Yol ver", ok: false }
    ],
    exp: "Tek çizgi = sadece park (Parken) yasak; yolcu indirip bindirmek gibi kısa 'Halten' (durma) serbesttir. İki çizgi olsaydı durma da yasak olurdu."
  },
  {
    id: 23, cat: "parken", diff: 2,
    q: "Wo ist das Parken (oder Halten) grundsätzlich verboten?",
    qTr: "Park etmek (ya da durmak) prensip olarak nerede yasaktır?",
    answers: [
      { de: "Auf Schutzwegen und 5 m davor", tr: "Yaya geçidi üzerinde ve 5 m öncesinde", ok: true },
      { de: "In Kreuzungen und zu nah daran", tr: "Kavşaklarda ve çok yakınında", ok: true },
      { de: "Vor Feuerwehrzufahrten", tr: "İtfaiye giriş yollarının önünde", ok: true },
      { de: "Auf einem gekennzeichneten Parkplatz", tr: "İşaretli bir park yerinde", ok: false }
    ],
    exp: "Yaya geçidi, kavşak, itfaiye girişi, dar yerler, görüşü kapatan noktalar = durma/park yasağı. İşaretli/izinli park yerinde park etmek elbette serbesttir."
  },

  /* ---------------- OTOYOL ---------------- */
  {
    id: 24, cat: "autobahn", diff: 2,
    q: "Bei stockendem Verkehr / Stau auf der Autobahn: Was müssen Sie bilden?",
    qTr: "Otoyolda sıkışık trafik / trafik tıkanması olduğunda ne oluşturmanız gerekir?",
    answers: [
      { de: "Eine Rettungsgasse", tr: "Bir kurtarma koridoru (Rettungsgasse)", ok: true },
      { de: "Eine Pannengasse zum Wenden", tr: "Geri dönmek için bir koridor", ok: false },
      { de: "Nichts, einfach warten", tr: "Hiçbir şey, sadece beklerim", ok: false },
      { de: "Auf dem Pannenstreifen weiterfahren", tr: "Emniyet şeridinden devam ederim", ok: false }
    ],
    exp: "Otoyol/hızlı yolda trafik durunca DERHAL 'Rettungsgasse' oluşturulur: en sol şerittekiler sola, diğerleri sağa çekilir; ortada acil araçlara yol açılır. Yasal zorunluluktur."
  },
  {
    id: 25, cat: "autobahn", diff: 1,
    q: "Was brauchen Sie, um mit dem PKW auf österreichischen Autobahnen zu fahren?",
    qTr: "Avusturya otoyollarında otomobille gitmek için neye ihtiyacınız var?",
    answers: [
      { de: "Eine gültige Vignette (Klebe- oder digitale Vignette)", tr: "Geçerli bir Vignette (etiket veya dijital otoyol pulu)", ok: true },
      { de: "Nichts Besonderes", tr: "Özel bir şey gerekmez", ok: false },
      { de: "Nur einen Reisepass", tr: "Sadece pasaport", ok: false },
      { de: "Eine Sondergenehmigung der Polizei", tr: "Polisten özel izin", ok: false }
    ],
    exp: "Avusturya otoyolları ücretlidir; geçerli 'Vignette' (yıllık/aylık/10 günlük) zorunludur. Bazı tüneller/geçitler için ayrıca özel ücret (Maut) alınır. Vignettesiz girmek cezalıdır."
  },
  {
    id: 26, cat: "autobahn", diff: 2,
    q: "Sie haben eine Panne auf der Autobahn. Was tun Sie?",
    qTr: "Otoyolda aracınız arızalandı. Ne yaparsınız?",
    answers: [
      { de: "Warnblinkanlage einschalten und auf den Pannenstreifen fahren", tr: "Dörtlüleri yakıp emniyet şeridine çekerim", ok: true },
      { de: "Warnweste anziehen, bevor ich aussteige", tr: "Aracı terk etmeden ÖNCE reflektörlü yelek giyerim", ok: true },
      { de: "Pannendreieck aufstellen und hinter die Leitschiene gehen", tr: "Üçgen reflektör koyar ve bariyerin arkasına geçerim", ok: true },
      { de: "Auf der Fahrbahn stehen bleiben und telefonieren", tr: "Yolun üstünde durup telefonla konuşurum", ok: false }
    ],
    exp: "Arızada: dörtlüler → emniyet şeridi → reflektörlü yelek (inmeden önce) → üçgeni yeterli mesafeye koy → yolcuları güvenli yere (bariyer arkası) al → yardım çağır. Şerit üzerinde durmak ölümcüldür."
  },

  /* ---------------- ARAÇ TEKNİĞİ & DONANIM ---------------- */
  {
    id: 27, cat: "technik", diff: 1,
    q: "Welche Ausrüstung muss in Österreich im PKW mitgeführt werden?",
    qTr: "Avusturya'da otomobilde bulundurulması zorunlu donanım nedir?",
    answers: [
      { de: "Warndreieck (Pannendreieck)", tr: "Üçgen reflektör", ok: true },
      { de: "Verbandskasten (Erste-Hilfe-Material)", tr: "İlk yardım çantası", ok: true },
      { de: "Warnweste", tr: "Reflektörlü yelek", ok: true },
      { de: "Ein Ersatzmotor", tr: "Yedek motor", ok: false }
    ],
    exp: "Zorunlu donanım: üçgen reflektör, ilk yardım çantası ve reflektörlü yelek. Yelek arıza durumunda inmeden önce giyilmelidir. 'Yedek motor' diye bir zorunluluk yoktur."
  },
  {
    id: 28, cat: "technik", diff: 2,
    q: "Wann müssen Sie tagsüber das Abblendlicht oder Tagfahrlicht verwenden?",
    qTr: "Gündüz kısa farları veya gündüz farını (Tagfahrlicht) ne zaman kullanmalısınız?",
    answers: [
      { de: "Bei schlechter Sicht (Regen, Nebel, Schneefall)", tr: "Görüşün kötü olduğu durumlarda (yağmur, sis, kar)", ok: true },
      { de: "In Tunneln", tr: "Tünellerde (kısa far)", ok: true },
      { de: "Bei Dämmerung und Dunkelheit", tr: "Alacakaranlıkta ve karanlıkta", ok: true },
      { de: "Nie, Licht ist bei Tag verboten", tr: "Asla, gündüz far yasaktır", ok: false }
    ],
    exp: "Görüş kötüyse, tünelde, alacakaranlık ve gecede aydınlatma kullanılır. Tünelde ve kötü görüşte 'Abblendlicht' (kısa far) gerekir; gündüz farı (Tagfahrlicht) yalnızca iyi görüşte yeterlidir."
  },
  {
    id: 29, cat: "technik", diff: 2,
    q: "Wie erkennen Sie, dass die Profiltiefe Ihrer Reifen zu gering ist?",
    qTr: "Lastiklerinizin diş derinliğinin yetersiz olduğunu nasıl anlarsınız?",
    answers: [
      { de: "Die Mindestprofiltiefe wird unterschritten (z. B. unter 1,6 mm bei Sommerreifen)", tr: "Asgari diş derinliğinin altına inilmiştir (örn. yaz lastiğinde 1,6 mm altı)", ok: true },
      { de: "Der Bremsweg wird länger, vor allem bei Nässe", tr: "Özellikle ıslak zeminde fren mesafesi uzar", ok: true },
      { de: "Reifen sind nie ein Problem", tr: "Lastikler asla sorun olmaz", ok: false },
      { de: "Nur die Farbe des Reifens zählt", tr: "Sadece lastiğin rengi önemlidir", ok: false }
    ],
    exp: "Yaz lastiklerinde yasal asgari diş 1,6 mm'dir (kış lastiğinde pratik tavsiye daha yüksek). Az dişli lastik özellikle ıslakta tutuşu azaltır, fren mesafesini uzatır ve kayma (aquaplaning) riskini artırır."
  },
  {
    id: 30, cat: "technik", diff: 2,
    q: "Was gilt in Österreich bei winterlichen Fahrbahnverhältnissen für PKW?",
    qTr: "Avusturya'da kışlık yol koşullarında otomobiller için ne geçerlidir?",
    answers: [
      { de: "Situative Winterausrüstungspflicht (z. B. Winterreifen) von 1. Nov. bis 15. April", tr: "Duruma bağlı kış donanımı zorunluluğu (örn. kış lastiği) 1 Kasım – 15 Nisan", ok: true },
      { de: "Alternativ Schneeketten auf ausreichender Schneefahrbahn", tr: "Alternatif olarak yeterli karlı yolda zincir takmak", ok: true },
      { de: "Im Winter darf man gar nicht fahren", tr: "Kışın hiç araç kullanılamaz", ok: false },
      { de: "Sommerreifen sind im Schnee immer erlaubt", tr: "Yaz lastiği karda her zaman serbesttir", ok: false }
    ],
    exp: "1 Kasım–15 Nisan arası, KAR/BUZ/ıslak-buzlu koşul varsa kış lastiği takılı olmalı (situative Winterausrüstung). Karlı yolda alternatif olarak tahrik tekerleklerine zincir takılabilir."
  },

  /* ---------------- ÇEVRE & EKONOMİK SÜRÜŞ ---------------- */
  {
    id: 31, cat: "umwelt", diff: 2,
    q: "Wie fahren Sie möglichst sparsam und umweltfreundlich?",
    qTr: "Mümkün olduğunca tasarruflu ve çevre dostu nasıl sürersiniz?",
    answers: [
      { de: "Früh hochschalten, niedertourig fahren", tr: "Erken vites yükseltir, düşük devirde giderim", ok: true },
      { de: "Vorausschauend fahren und Motorbremse nutzen", tr: "Önümü görerek sürer, motor frenini kullanırım", ok: true },
      { de: "Unnötigen Ballast und Dachträger entfernen", tr: "Gereksiz yükü ve tavan taşıyıcısını çıkarırım", ok: true },
      { de: "Immer mit Vollgas beschleunigen", tr: "Her zaman sonuna kadar gaz vererek hızlanırım", ok: false }
    ],
    exp: "Ekonomik sürüş: erken vites büyütme, düşük devir, yumuşak ve öngörülü sürüş, gereksiz ağırlık/rüzgâr direncini azaltma. Sürekli tam gaz yakıtı ve emisyonu artırır."
  },
  {
    id: 32, cat: "umwelt", diff: 1,
    q: "Sie stehen längere Zeit (z. B. bei einem geschlossenen Bahnübergang). Was ist umweltbewusst?",
    qTr: "Uzun süre bekliyorsunuz (örn. kapalı hemzemin geçit). Çevre açısından doğru olan nedir?",
    answers: [
      { de: "Den Motor abstellen", tr: "Motoru durdurmak", ok: true },
      { de: "Den Motor laufen lassen, um Sprit zu sparen", tr: "Yakıt tasarrufu için motoru çalışır bırakmak", ok: false },
      { de: "Mehrmals stark Gas geben", tr: "Defalarca sert gaz vermek", ok: false },
      { de: "Die Klimaanlage auf Maximum stellen", tr: "Klimayı sonuna açmak", ok: false }
    ],
    exp: "Uzun beklemelerde motoru kapatmak hem yakıt hem emisyon tasarrufu sağlar. Rölantide boşa çalışmak gereksiz yakıt yakar ve hava kirletir."
  },

  /* ---------------- DAVRANIŞ & ÖZEL DURUMLAR ---------------- */
  {
    id: 33, cat: "verhalten", diff: 1,
    q: "Ein Einsatzfahrzeug nähert sich mit Blaulicht und Folgetonhorn. Was tun Sie?",
    qTr: "Mavi ışık ve sirenle bir acil durum aracı (ambulans/itfaiye/polis) yaklaşıyor. Ne yaparsınız?",
    answers: [
      { de: "Platz machen / freie Bahn schaffen, notfalls anhalten", tr: "Yol açarım, gerekirse dururum", ok: true },
      { de: "Ruhig und vorhersehbar nach rechts ausweichen", tr: "Sakin ve öngörülebilir şekilde sağa çekilirim", ok: true },
      { de: "Einfach weiterfahren wie bisher", tr: "Hiçbir şey değiştirmeden devam ederim", ok: false },
      { de: "Abrupt und unkontrolliert bremsen", tr: "Ani ve kontrolsüz fren yaparım", ok: false }
    ],
    exp: "Mavi ışık + siren (Einsatzfahrzeug) olduğunda derhal yol açılır. Sakin biçimde sağa çekilip gerekirse durulur. Ani/kontrolsüz manevra başkalarını tehlikeye atar."
  },
  {
    id: 34, cat: "verhalten", img: "fussgaenger", diff: 1,
    q: "Sie nähern sich einem Schutzweg (Zebrastreifen). Ein Fußgänger will queren. Was tun Sie?",
    qTr: "Bir yaya geçidine yaklaşıyorsunuz. Bir yaya karşıya geçmek istiyor. Ne yaparsınız?",
    answers: [
      { de: "Anhalten und den Fußgänger queren lassen", tr: "Durur ve yayanın geçmesine izin veririm", ok: true },
      { de: "Hupen und schnell durchfahren", tr: "Korna çalıp hızla geçerim", ok: false },
      { de: "Nur langsamer werden, aber nicht anhalten", tr: "Sadece yavaşlarım ama durmam", ok: false },
      { de: "Auf dem Schutzweg überholen", tr: "Geçidin üzerinde sollama yaparım", ok: false }
    ],
    exp: "Yaya geçidinde, geçmek isteyen veya geçen yayaya yol vermek zorunludur; gerekirse durursunuz. Geçit üzerinde ve hemen öncesinde sollama yapmak yasaktır."
  },
  {
    id: 35, cat: "verhalten", diff: 2,
    q: "Wie groß sollte der Sicherheitsabstand zum vorderen Fahrzeug mindestens sein?",
    qTr: "Önünüzdeki araca olan güvenlik mesafesi en az ne kadar olmalı?",
    answers: [
      { de: "Etwa der Weg, den man in 2 Sekunden zurücklegt", tr: "Yaklaşık 2 saniyede alınan yol kadar", ok: true },
      { de: "Bei schlechter Witterung deutlich mehr", tr: "Kötü havada belirgin şekilde daha fazla", ok: true },
      { de: "Eine Handbreite reicht immer", tr: "Bir el genişliği her zaman yeter", ok: false },
      { de: "Abstand ist nicht wichtig", tr: "Mesafe önemli değildir", ok: false }
    ],
    exp: "Pratik kural: en az '2 saniye' kuralı (ıslak/sisli/buzlu yolda daha fazla). Yeterli mesafe, önemli bir tehlikede fren ve tepki için zaman kazandırır."
  },
  {
    id: 36, cat: "verhalten", diff: 1,
    q: "Wann müssen Sie den Sicherheitsgurt anlegen?",
    qTr: "Emniyet kemerini ne zaman takmanız gerekir?",
    answers: [
      { de: "Immer während der Fahrt – Fahrer und alle Mitfahrer", tr: "Sürüş boyunca her zaman – sürücü ve tüm yolcular", ok: true },
      { de: "Nur auf der Autobahn", tr: "Sadece otoyolda", ok: false },
      { de: "Nur der Fahrer", tr: "Sadece sürücü", ok: false },
      { de: "Nur bei langen Fahrten", tr: "Sadece uzun yolculuklarda", ok: false }
    ],
    exp: "Kemer takmak sürüş sırasında sürücü ve tüm yolcular için zorunludur. Çocuklar için ayrıca yaşa/boya uygun koltuk (genelde 14 yaş veya 135 cm'e kadar) gerekir."
  },
  {
    id: 37, cat: "verhalten", diff: 2,
    q: "Bis zu welchem Alter bzw. welcher Größe brauchen Kinder grundsätzlich einen Kindersitz?",
    qTr: "Çocuklar prensip olarak hangi yaşa/boya kadar çocuk koltuğuna ihtiyaç duyar?",
    answers: [
      { de: "Bis 14 Jahre und unter 135 cm Körpergröße", tr: "14 yaşına ve 135 cm boyun altına kadar", ok: true },
      { de: "Bis 6 Jahre, danach nie mehr", tr: "6 yaşa kadar, sonra asla", ok: false },
      { de: "Kinder brauchen nie einen Sitz", tr: "Çocuklara hiç koltuk gerekmez", ok: false },
      { de: "Nur Babys unter 1 Jahr", tr: "Sadece 1 yaş altı bebekler", ok: false }
    ],
    exp: "Avusturya'da 14 yaşından küçük VE 135 cm'den kısa çocuklar için uygun koruma sistemi (çocuk koltuğu/yükseltici) zorunludur. İkisinden biri aşılınca normal kemer kullanılabilir."
  },
  {
    id: 38, cat: "verhalten", diff: 1,
    q: "Dürfen Sie während der Fahrt ein Handy in der Hand benutzen?",
    qTr: "Sürüş sırasında elinizde telefon kullanabilir misiniz?",
    answers: [
      { de: "Nein, nur mit Freisprecheinrichtung", tr: "Hayır, sadece hands-free (eller serbest) ile", ok: true },
      { de: "Ja, beim langsamen Fahren", tr: "Evet, yavaş giderken", ok: false },
      { de: "Ja, an der roten Ampel", tr: "Evet, kırmızı ışıkta", ok: false },
      { de: "Ja, immer erlaubt", tr: "Evet, her zaman serbest", ok: false }
    ],
    exp: "Telefonu elde tutarak kullanmak yasaktır; yalnızca hands-free düzenekle konuşulabilir. Kırmızı ışıkta dahi elde telefon kullanımı cezalıdır, çünkü araç hâlâ trafiktedir."
  },

  /* ---------------- BELGELER & YASAL ---------------- */
  {
    id: 39, cat: "dokumente", diff: 1,
    q: "Welche Dokumente müssen Sie beim Fahren immer mitführen?",
    qTr: "Araç kullanırken hangi belgeleri her zaman yanınızda bulundurmalısınız?",
    answers: [
      { de: "Führerschein", tr: "Ehliyet (Führerschein)", ok: true },
      { de: "Zulassungsschein", tr: "Araç ruhsatı (Zulassungsschein)", ok: true },
      { de: "Nachweis der Kfz-Haftpflichtversicherung (falls verlangt)", tr: "Zorunlu trafik sigortası belgesi (istenirse)", ok: true },
      { de: "Geburtsurkunde", tr: "Doğum belgesi", ok: false }
    ],
    exp: "Sürerken ehliyet ve ruhsat yanınızda olmalı; sigortanın geçerli olması gerekir. Doğum belgesi gibi belgeler trafik için gerekmez."
  },
  {
    id: 40, cat: "dokumente", diff: 2,
    q: "Wie lange dauert die Probezeit (Führerschein auf Probe) in Österreich?",
    qTr: "Avusturya'da deneme süresi (Probeführerschein) ne kadardır?",
    answers: [
      { de: "3 Jahre ab Ausstellung", tr: "Belge tarihinden itibaren 3 yıl", ok: true },
      { de: "1 Jahr", tr: "1 yıl", ok: false },
      { de: "5 Jahre", tr: "5 yıl", ok: false },
      { de: "6 Monate", tr: "6 ay", ok: false }
    ],
    exp: "Deneme süresi ilk ehliyetten itibaren 3 yıldır. Bu sürede 0,1 promil alkol sınırı geçerlidir ve ciddi ihlallerde süre uzar + zorunlu eğitim (Nachschulung) verilir."
  },
  {
    id: 41, cat: "dokumente", diff: 2,
    q: "Sie sind in einen Verkehrsunfall mit Personenschaden verwickelt. Was müssen Sie tun?",
    qTr: "Yaralanmalı bir trafik kazasına karıştınız. Ne yapmalısınız?",
    answers: [
      { de: "Anhalten und Erste Hilfe leisten", tr: "Durmak ve ilk yardım uygulamak", ok: true },
      { de: "Die Rettung/Polizei verständigen (Notruf)", tr: "Acil servisi/polisi aramak (acil çağrı)", ok: true },
      { de: "Die Unfallstelle absichern", tr: "Kaza yerini emniyete almak", ok: true },
      { de: "Einfach weiterfahren", tr: "Hiçbir şey yapmadan yola devam etmek", ok: false }
    ],
    exp: "Yaralanmalı kazada: dur, kaza yerini emniyete al (dörtlü, üçgen, yelek), ilk yardım yap ve acil çağrı (112 / Rettung 144) yap. Olay yerini terk etmek suçtur (Fahrerflucht)."
  },
  {
    id: 42, cat: "dokumente", diff: 1,
    q: "Welche Notrufnummer wählen Sie in Österreich für die Rettung (Krankenwagen)?",
    qTr: "Avusturya'da ambulans (Rettung) için hangi acil numarayı ararsınız?",
    answers: [
      { de: "144", tr: "144", ok: true },
      { de: "133 (Polizei) oder 112 (Euro-Notruf)", tr: "133 (Polis) veya 112 (Avrupa acil)", ok: true },
      { de: "100", tr: "100", ok: false },
      { de: "Es gibt keinen Notruf", tr: "Acil numara yoktur", ok: false }
    ],
    exp: "Avusturya'da ambulans 144, itfaiye 122, polis 133'tür. 112 ise Avrupa geneli acil numarasıdır ve her yerden çalışır. Bu numaralar ücretsizdir."
  },

  /* ---------------- EK SORULAR (karışık) ---------------- */
  {
    id: 43, cat: "geschwindigkeit", img: "tempo50", diff: 1,
    q: "Sie sehen dieses runde Schild mit '50'. Was bedeutet es?",
    qTr: "Üzerinde '50' yazan bu yuvarlak işareti görüyorsunuz. Ne anlama gelir?",
    answers: [
      { de: "Erlaubte Höchstgeschwindigkeit 50 km/h", tr: "İzin verilen azami hız 50 km/sa", ok: true },
      { de: "Mindestgeschwindigkeit 50 km/h", tr: "Asgari (en az) hız 50 km/sa", ok: false },
      { de: "Empfohlene Geschwindigkeit", tr: "Tavsiye edilen hız", ok: false },
      { de: "Noch 50 km bis zur Ausfahrt", tr: "Çıkışa 50 km kaldı", ok: false }
    ],
    exp: "Kırmızı çemberli beyaz yuvarlakta sayı = AZAMİ hız sınırı. Asgari hız işareti mavi yuvarlak olurdu. Bu işaret geçildikten sonra 50 km/sa'i aşamazsınız."
  },
  {
    id: 44, cat: "verhalten", diff: 2,
    q: "Bei Nebel mit sehr schlechter Sicht – wie verhalten Sie sich?",
    qTr: "Görüşün çok kötü olduğu siste nasıl davranırsınız?",
    answers: [
      { de: "Geschwindigkeit deutlich reduzieren", tr: "Hızı belirgin şekilde azaltırım", ok: true },
      { de: "Abblendlicht (und ggf. Nebelschlussleuchte) einschalten", tr: "Kısa farı (gerekirse arka sis lambasını) açarım", ok: true },
      { de: "Größeren Abstand halten", tr: "Daha fazla mesafe bırakırım", ok: true },
      { de: "Fernlicht einschalten für bessere Sicht", tr: "Daha iyi görmek için uzun farı açarım", ok: false }
    ],
    exp: "Siste: yavaşla, kısa far kullan, mesafeyi artır. UZUN far siste işe yaramaz – ışık geri yansır ve görüşü daha da bozar. Arka sis lambası sadece görüş gerçekten çok düşükken (<50 m) kullanılır."
  },
  {
    id: 45, cat: "vorrang", img: "vorgeschrieben_rechts", diff: 1,
    q: "Was bedeutet das blaue runde Schild mit weißem Pfeil nach rechts?",
    qTr: "Sağa dönük beyaz oklu mavi yuvarlak işaret ne anlama gelir?",
    answers: [
      { de: "Vorgeschriebene Fahrtrichtung: rechts", tr: "Zorunlu gidiş yönü: sağa", ok: true },
      { de: "Rechts ist verboten", tr: "Sağa dönüş yasak", ok: false },
      { de: "Einbahn nach links", tr: "Sola tek yön", ok: false },
      { de: "Vorrang geben", tr: "Yol ver", ok: false }
    ],
    exp: "Mavi yuvarlak + ok = ZORUNLU gidiş yönü (Gebotszeichen). Bu işarette sağa gitmek zorunludur. Mavi işaretler genelde 'yapmalısın' (emir) anlamı taşır; kırmızı yuvarlak 'yapamazsın' (yasak)."
  },
  {
    id: 46, cat: "technik", diff: 2,
    q: "Das ABS (Antiblockiersystem) hat welche Funktion?",
    qTr: "ABS (kilitlenme önleyici fren sistemi) ne işe yarar?",
    answers: [
      { de: "Es verhindert das Blockieren der Räder beim starken Bremsen", tr: "Sert frende tekerleklerin kilitlenmesini önler", ok: true },
      { de: "Das Fahrzeug bleibt lenkbar während des Bremsens", tr: "Fren sırasında araç yönlendirilebilir kalır", ok: true },
      { de: "Es macht den Bremsweg auf Eis immer null", tr: "Buzda fren mesafesini her zaman sıfırlar", ok: false },
      { de: "Es ersetzt den Sicherheitsabstand", tr: "Güvenlik mesafesinin yerini tutar", ok: false }
    ],
    exp: "ABS, sert frende tekerlek kilitlenmesini önler; böylece araç yönlendirilebilir kalır ve engelden kaçınılabilir. Ama fizik kurallarını bozmaz – mesafe ve uygun hız yine şarttır."
  },
  {
    id: 47, cat: "verhalten", diff: 2,
    q: "Was erhöht das Risiko von Übermüdung am Steuer?",
    qTr: "Direksiyon başında aşırı yorgunluk (uyku) riskini ne artırır?",
    answers: [
      { de: "Lange Fahrten ohne Pause", tr: "Molasız uzun yolculuklar", ok: true },
      { de: "Fahren in der Nacht / zu gewohnten Schlafzeiten", tr: "Gece / normal uyku saatlerinde sürmek", ok: true },
      { de: "Schwere Mahlzeiten und stickige Luft im Auto", tr: "Ağır yemek ve araç içindeki havasızlık", ok: true },
      { de: "Regelmäßige Pausen alle 2 Stunden", tr: "Her 2 saatte bir düzenli mola", ok: false }
    ],
    exp: "Molasız uzun sürüş, gece sürmek, ağır yemek ve havasız ortam yorgunluğu artırır. Çözüm: yaklaşık 2 saatte bir mola, hava, kısa yürüyüş; yorgunsanız durup dinlenin – 'biraz daha dayanırım' tehlikelidir."
  },
  {
    id: 48, cat: "ueberholen", diff: 3,
    q: "Sie werden selbst überholt. Wie verhalten Sie sich richtig?",
    qTr: "Sizi başka bir araç solluyor. Doğru davranış nedir?",
    answers: [
      { de: "Geschwindigkeit beibehalten (nicht beschleunigen)", tr: "Hızımı korurum (hızlanmam)", ok: true },
      { de: "Eher etwas nach rechts halten, Platz lassen", tr: "Hafifçe sağa yaklaşıp yer açarım", ok: true },
      { de: "Beschleunigen, damit er es nicht schafft", tr: "Sollayamasın diye hızlanırım", ok: false },
      { de: "Nach links ziehen, um ihn zu blockieren", tr: "Onu engellemek için sola çekerim", ok: false }
    ],
    exp: "Sollanırken hızınızı sabit tutun, gerekirse hafif sağa çekilip kolaylaştırın. Hızlanmak veya bloke etmek hem yasak hem çok tehlikelidir."
  },
  {
    id: 49, cat: "parken", diff: 3,
    q: "Sie parken bergauf am Hang am rechten Fahrbahnrand. Was ist sinnvoll?",
    qTr: "Yokuş yukarı bir eğimde, yolun sağ kenarına park ediyorsunuz. Mantıklı olan nedir?",
    answers: [
      { de: "Handbremse anziehen und Gang einlegen", tr: "El frenini çeker ve vites takarım", ok: true },
      { de: "Räder so einschlagen, dass das Auto bei Wegrollen zum Randstein lenkt", tr: "Tekerlekleri, kayarsa araç kaldırıma yönelecek şekilde çeviririm", ok: true },
      { de: "Im Leerlauf ohne Handbremse stehen lassen", tr: "Boşta, el freni çekmeden bırakırım", ok: false },
      { de: "Auf dem Gehsteig parken", tr: "Kaldırıma park ederim", ok: false }
    ],
    exp: "Eğimde park: el freni + vites (yokuşta 1., inişte geri). Tekerlekleri kaldırıma doğru kırarsanız araç kayarsa bordüre dayanıp durur. Boşta bırakmak veya kaldırıma park tehlikeli/yasaktır."
  },
  {
    id: 50, cat: "umwelt", diff: 2,
    q: "Welche Aussagen zum Reifendruck sind richtig?",
    qTr: "Lastik basıncıyla ilgili hangi ifadeler doğrudur?",
    answers: [
      { de: "Zu niedriger Druck erhöht Verbrauch und Verschleiß", tr: "Düşük basınç tüketimi ve aşınmayı artırır", ok: true },
      { de: "Falscher Druck verschlechtert das Fahrverhalten", tr: "Yanlış basınç yol tutuşunu kötüleştirir", ok: true },
      { de: "Der Reifendruck ist völlig egal", tr: "Lastik basıncı tamamen önemsizdir", ok: false },
      { de: "Höherer Druck macht den Reifen unzerstörbar", tr: "Yüksek basınç lastiği yok edilemez yapar", ok: false }
    ],
    exp: "Doğru lastik basıncı önemlidir: düşük basınç yakıtı ve aşınmayı artırır, tutuşu ve güvenliği bozar. Basıncı üretici değerlerine göre düzenli kontrol edin (lastik soğukken)."
  },
  {
    id: 51, cat: "vorrang", diff: 3,
    q: "Sie wollen links abbiegen. Entgegenkommender Verkehr fährt geradeaus. Wer hat Vorrang?",
    qTr: "Sola dönmek istiyorsunuz. Karşıdan gelen araç düz gidiyor. Kimin önceliği var?",
    answers: [
      { de: "Der entgegenkommende, geradeaus fahrende Verkehr", tr: "Karşıdan gelip düz giden trafik", ok: true },
      { de: "Ich, weil ich abbiegen will", tr: "Ben, çünkü dönmek istiyorum", ok: false },
      { de: "Wer schneller ist", tr: "Daha hızlı olan", ok: false },
      { de: "Beide gleichzeitig", tr: "İkisi aynı anda", ok: false }
    ],
    exp: "Sola dönerken, karşıdan düz gelen (veya sağa dönen) trafiğe yol verirsiniz. Onlar önceliklidir; kavşağı geçişlerini bekleyip güvenli boşlukta dönersiniz."
  },
  {
    id: 52, cat: "verhalten", diff: 2,
    q: "Eine Ampel zeigt Gelb (nach Grün). Was bedeutet das?",
    qTr: "Trafik ışığı (yeşilden sonra) sarı gösteriyor. Bu ne demek?",
    answers: [
      { de: "Anhalten, wenn das gefahrlos möglich ist", tr: "Tehlikesizce mümkünse durmak", ok: true },
      { de: "Schneller fahren, um noch durchzukommen", tr: "Yetişmek için hızlanmak", ok: false },
      { de: "Gelb bedeutet immer freie Fahrt", tr: "Sarı her zaman 'geç' demektir", ok: false },
      { de: "Rückwärts fahren", tr: "Geri gitmek", ok: false }
    ],
    exp: "Yeşilden sonra gelen sarı 'kırmızıya hazırlan' demektir: güvenle durabiliyorsanız durun. Sadece çok yakındaysanız ve ani fren tehlikeliyse geçiş tamamlanır. Hızlanmak yanlıştır."
  },
  {
    id: 53, cat: "geschwindigkeit", diff: 3,
    q: "Wovon hängt der Anhalteweg (Reaktionsweg + Bremsweg) ab?",
    qTr: "Durma mesafesi (tepki yolu + fren yolu) nelere bağlıdır?",
    answers: [
      { de: "Von der Geschwindigkeit (steigt überproportional)", tr: "Hıza (orantısız şekilde artar)", ok: true },
      { de: "Vom Fahrbahnzustand (nass, Eis, Schnee)", tr: "Yol durumuna (ıslak, buz, kar)", ok: true },
      { de: "Vom Zustand der Reifen und Bremsen", tr: "Lastik ve fren durumuna", ok: true },
      { de: "Nur von der Farbe des Autos", tr: "Sadece aracın rengine", ok: false }
    ],
    exp: "Durma mesafesi hızla ARTAR (hız iki katına çıkınca fren yolu yaklaşık dört katına çıkar). Ayrıca yol koşulu, lastik/fren durumu ve sürücünün tepki süresi etkiler. Renk etkilemez."
  },
  {
    id: 54, cat: "alkohol", diff: 3,
    q: "Welche Folgen kann das Fahren mit zu viel Alkohol haben?",
    qTr: "Çok fazla alkolle araç kullanmanın olası sonuçları nelerdir?",
    answers: [
      { de: "Geldstrafe", tr: "Para cezası", ok: true },
      { de: "Führerscheinentzug", tr: "Ehliyete el konulması", ok: true },
      { de: "Verpflichtende Nachschulung / Untersuchung", tr: "Zorunlu eğitim / muayene", ok: true },
      { de: "Gar keine Folgen", tr: "Hiçbir sonuç yok", ok: false }
    ],
    exp: "Alkollü sürmenin sonuçları ağırdır: para cezası, ehliyetin alınması, zorunlu eğitim (Nachschulung) ve sağlık/psikolojik muayene. Promil yüksekse cezalar ve süreler artar."
  },
  {
    id: 55, cat: "autobahn", diff: 2,
    q: "Wie fahren Sie korrekt auf die Autobahn auf (Beschleunigungsstreifen)?",
    qTr: "Otoyola doğru şekilde nasıl katılırsınız (hızlanma şeridi)?",
    answers: [
      { de: "Auf dem Beschleunigungsstreifen auf passende Geschwindigkeit beschleunigen", tr: "Hızlanma şeridinde uygun hıza çıkarım", ok: true },
      { de: "Den fließenden Verkehr beobachten und eine Lücke nutzen", tr: "Akan trafiği izleyip uygun boşluğu kullanırım", ok: true },
      { de: "Am Ende des Streifens einfach stehen bleiben und warten", tr: "Şeridin sonunda durup beklerim", ok: false },
      { de: "Den Verkehr zum Bremsen zwingen", tr: "Trafiği fren yapmaya zorlarım", ok: false }
    ],
    exp: "Otoyola katılış: hızlanma şeridinde akan trafiğin hızına ulaş, aynalar+kör nokta kontrolü, sinyal ver, uygun boşluğa yumuşakça gir. Şerit sonunda durmak çok tehlikelidir."
  },
  {
    id: 56, cat: "verkehrszeichen", diff: 2,
    q: "Welche Bedeutung haben blaue, runde Verkehrszeichen meistens?",
    qTr: "Mavi, yuvarlak trafik işaretleri çoğunlukla ne anlama gelir?",
    answers: [
      { de: "Gebote – etwas ist vorgeschrieben (z. B. Fahrtrichtung)", tr: "Emir – bir şey zorunludur (örn. gidiş yönü)", ok: true },
      { de: "Verbote, die man ignorieren darf", tr: "Görmezden gelinebilen yasaklar", ok: false },
      { de: "Nur Werbung", tr: "Sadece reklam", ok: false },
      { de: "Gefahr voraus", tr: "İleride tehlike", ok: false }
    ],
    exp: "Mavi yuvarlak = EMİR/zorunluluk işaretleri (Gebotszeichen): belli bir yönü/davranışı zorunlu kılar. Kırmızı çemberli yuvarlak = yasak. Üçgen = tehlike uyarısı."
  },
  {
    id: 57, cat: "technik", diff: 2,
    q: "Was prüfen Sie vor einer längeren Fahrt (Abfahrtskontrolle)?",
    qTr: "Uzun bir yolculuk öncesi neleri kontrol edersiniz (kalkış kontrolü)?",
    answers: [
      { de: "Reifen (Druck, Profil) und Beleuchtung", tr: "Lastikler (basınç, diş) ve aydınlatma", ok: true },
      { de: "Flüssigkeitsstände (Öl, Kühl-, Scheibenwischwasser)", tr: "Sıvı seviyeleri (yağ, soğutma suyu, cam suyu)", ok: true },
      { de: "Bremsen und Funktion der Blinker", tr: "Frenler ve sinyallerin çalışması", ok: true },
      { de: "Nichts, das macht nur die Werkstatt", tr: "Hiçbir şey, bunu sadece servis yapar", ok: false }
    ],
    exp: "Yola çıkmadan lastik, far/stop/sinyal, sıvı seviyeleri ve fren gibi temel kontroller yapılır. Bu kontroller sürücünün sorumluluğundadır; arızalı araçla yola çıkmak tehlikeli ve cezalıdır."
  },
  {
    id: 58, cat: "verhalten", diff: 3,
    q: "Ein Schulbus hält und Kinder steigen aus. Wie verhalten Sie sich?",
    qTr: "Bir okul servisi durmuş, çocuklar iniyor. Nasıl davranırsınız?",
    answers: [
      { de: "Besonders vorsichtig und bremsbereit fahren", tr: "Özellikle dikkatli ve fren yapmaya hazır giderim", ok: true },
      { de: "Mit Kindern, die plötzlich auf die Straße laufen, rechnen", tr: "Çocukların aniden yola fırlayabileceğini hesaba katarım", ok: true },
      { de: "Schnell vorbeifahren, bevor sie aussteigen", tr: "İnmeden önce hızla geçerim", ok: false },
      { de: "Hupen, damit sie schneller gehen", tr: "Daha hızlı gitsinler diye korna çalarım", ok: false }
    ],
    exp: "Duran servis/otobüs çevresinde çocuklar öngörülemez davranabilir; yavaşlayın, fren yapmaya hazır olun. Uyarı yanan duran araçların yanından özellikle yavaş geçilir."
  },
  {
    id: 59, cat: "dokumente", diff: 3,
    q: "Was passiert typischerweise, wenn Sie in der Probezeit einen schweren Verstoß begehen (z. B. Alkohol)?",
    qTr: "Deneme süresinde ciddi bir ihlal yaparsanız (örn. alkol) tipik olarak ne olur?",
    answers: [
      { de: "Die Probezeit wird verlängert", tr: "Deneme süresi uzatılır", ok: true },
      { de: "Eine verpflichtende Nachschulung wird angeordnet", tr: "Zorunlu bir eğitim (Nachschulung) verilir", ok: true },
      { de: "Es hat keine besonderen Folgen", tr: "Özel bir sonucu olmaz", ok: false },
      { de: "Man bekommt automatisch eine Belohnung", tr: "Otomatik olarak ödül alınır", ok: false }
    ],
    exp: "Deneme süresinde ağır ihlalde süre uzar ve zorunlu eğitim (Nachschulung) gelir; tekrarında ehliyete el konulabilir. Bu yüzden ilk 3 yıl ekstra dikkatli olmak gerekir."
  },
  {
    id: 60, cat: "verhalten", diff: 2,
    q: "Sie nähern sich einer Straßenbahn, die an einer Haltestelle ohne Schutzinsel hält. Was gilt?",
    qTr: "Koruma adası olmayan bir durakta duran tramvaya yaklaşıyorsunuz. Ne geçerlidir?",
    answers: [
      { de: "Anhalten oder mit Schrittgeschwindigkeit vorbeifahren – Fahrgäste schützen", tr: "Durmak ya da yürüme hızında geçmek – yolcuları korumak", ok: true },
      { de: "Schnell vorbeifahren", tr: "Hızlıca geçmek", ok: false },
      { de: "Hupen und nicht bremsen", tr: "Korna çalıp fren yapmamak", ok: false },
      { de: "Auf die Gleise wechseln und überholen", tr: "Raylara geçip sollamak", ok: false }
    ],
    exp: "Koruma adası olmayan durakta yolcular doğrudan yola iner. İnip binen yolcuları tehlikeye atmamak için durur ya da yürüme hızında (Schrittgeschwindigkeit) geçersiniz."
  },

  /* ================= GENİŞLETME (61+) ================= */

  /* ---- TRAFİK İŞARETLERİ (görsel) ---- */
  {
    id: 61, cat: "verkehrszeichen", img: "einfahrt_verboten", diff: 1,
    q: "Was bedeutet das rote runde Schild mit weißem waagrechtem Balken?",
    qTr: "Ortasında beyaz yatay çubuk olan kırmızı yuvarlak işaret ne demek?",
    answers: [
      { de: "Einfahrt verboten", tr: "Girişi yasak", ok: true },
      { de: "Vorrang geben", tr: "Yol ver", ok: false },
      { de: "Halten verboten", tr: "Durmak yasak", ok: false },
      { de: "Einbahn", tr: "Tek yön", ok: false }
    ],
    exp: "Kırmızı zemin + beyaz çubuk = 'Einfahrt verboten'. Bu yöne giremezsiniz; genellikle tek yönlü yolun ters ağzında bulunur."
  },
  {
    id: 62, cat: "verkehrszeichen", img: "tempo30", diff: 1,
    q: "Sie sehen ein rundes Schild mit rotem Rand und der Zahl 30. Was gilt?",
    qTr: "Kırmızı kenarlı, '30' yazan yuvarlak işaret görüyorsunuz. Ne geçerli?",
    answers: [
      { de: "Höchstgeschwindigkeit 30 km/h", tr: "Azami hız 30 km/sa", ok: true },
      { de: "Mindestgeschwindigkeit 30 km/h", tr: "Asgari hız 30 km/sa", ok: false },
      { de: "Empfohlene Geschwindigkeit 30", tr: "Tavsiye hız 30", ok: false },
      { de: "Noch 30 m bis zur Kurve", tr: "Viraja 30 m kaldı", ok: false }
    ],
    exp: "Kırmızı çemberli yuvarlak içindeki sayı AZAMİ hızdır. 30'u aşamazsınız. Asgari hız olsaydı mavi yuvarlak olurdu."
  },
  {
    id: 63, cat: "verkehrszeichen", img: "kurve_links", diff: 1,
    q: "Was warnt dieses dreieckige Schild vor?",
    qTr: "Bu üçgen işaret neye karşı uyarır?",
    answers: [
      { de: "Gefährliche Kurve nach links", tr: "Sola tehlikeli viraj", ok: true },
      { de: "Links abbiegen verboten", tr: "Sola dönüş yasak", ok: false },
      { de: "Vorgeschrieben nach links", tr: "Zorunlu sola yön", ok: false },
      { de: "Einbahn nach links", tr: "Sola tek yön", ok: false }
    ],
    exp: "Üçgen + kırmızı kenar = tehlike uyarısı. İçindeki ok sola viraj olduğunu gösterir; hızınızı azaltın. (Yasak/emir değil, UYARIDIR.)"
  },
  {
    id: 64, cat: "verkehrszeichen", img: "kreuzung", diff: 2,
    q: "Dieses Gefahrenzeichen kündigt etwas an. Was?",
    qTr: "Bu tehlike işareti neyi haber verir?",
    answers: [
      { de: "Eine Kreuzung voraus", tr: "İleride bir kavşak", ok: true },
      { de: "Ein Krankenhaus", tr: "Bir hastane", ok: false },
      { de: "Ein Parkplatz", tr: "Bir park yeri", ok: false },
      { de: "Eine Fußgängerzone", tr: "Yaya bölgesi", ok: false }
    ],
    exp: "Bu üçgen işaret ileride bir kavşak olduğunu uyarır. Genelde 'sağdan gelen önceliklidir' (Rechtsregel) kuralı işler; dikkatli yaklaşın."
  },
  {
    id: 65, cat: "verkehrszeichen", img: "vorgeschrieben_gerade", diff: 1,
    q: "Was bedeutet das blaue runde Schild mit Pfeil nach oben?",
    qTr: "Yukarı oklu mavi yuvarlak işaret ne demek?",
    answers: [
      { de: "Vorgeschriebene Fahrtrichtung: geradeaus", tr: "Zorunlu yön: düz devam", ok: true },
      { de: "Geradeaus verboten", tr: "Düz gitmek yasak", ok: false },
      { de: "Vorrangstraße", tr: "Ana yol", ok: false },
      { de: "Steigung voraus", tr: "İleride yokuş", ok: false }
    ],
    exp: "Mavi yuvarlak = EMİR. Yukarı ok düz devam etmenin zorunlu olduğunu söyler. Mavi işaretler 'yapmalısın', kırmızı çember 'yapamazsın' demektir."
  },
  {
    id: 66, cat: "verkehrszeichen", img: "bahnuebergang", diff: 2,
    q: "Was bedeutet dieses dreieckige Schild mit dem Zaun-Symbol?",
    qTr: "Çit/parmaklık sembollü bu üçgen işaret ne demek?",
    answers: [
      { de: "Bahnübergang mit Schranken voraus", tr: "İleride bariyerli hemzemin geçit", ok: true },
      { de: "Fahrverbot", tr: "Trafiğe kapalı", ok: false },
      { de: "Baustelle", tr: "Yol çalışması", ok: false },
      { de: "Stacheldraht", tr: "Dikenli tel", ok: false }
    ],
    exp: "Bu işaret bariyerli (Schranken) hemzemin geçidi haber verir. Yaklaşırken yavaşlayın; ışık/bariyer kapalıysa durun, asla geçide girmeyin."
  },
  {
    id: 67, cat: "verkehrszeichen", img: "wenden_verboten", diff: 2,
    q: "Was ist hier verboten?",
    qTr: "Burada ne yasaktır?",
    answers: [
      { de: "Umkehren (Wenden)", tr: "U dönüşü (geri dönmek)", ok: true },
      { de: "Rechts abbiegen", tr: "Sağa dönmek", ok: false },
      { de: "Überholen", tr: "Sollamak", ok: false },
      { de: "Parken", tr: "Park etmek", ok: false }
    ],
    exp: "Bu işaret U dönüşünü (Wenden/Umkehren) yasaklar. Karşı yöne dönmek için başka uygun bir yer aramalısınız."
  },
  {
    id: 68, cat: "verkehrszeichen", img: "ende_autobahn", diff: 2,
    q: "Das Autobahn-Symbol ist rot durchgestrichen. Was bedeutet das?",
    qTr: "Otoyol sembolünün üzeri kırmızı çizgiyle çizili. Bu ne demek?",
    answers: [
      { de: "Ende der Autobahn", tr: "Otoyolun sonu", ok: true },
      { de: "Beginn der Autobahn", tr: "Otoyolun başlangıcı", ok: false },
      { de: "Autobahn gesperrt", tr: "Otoyol kapalı", ok: false },
      { de: "Keine Vignette nötig", tr: "Vignette gerekmez", ok: false }
    ],
    exp: "Üzeri çizili sembol o kuralın SONA ERDİĞİNİ gösterir. Otoyol biter; otoyol hız ve kuralları artık geçerli değildir."
  },
  {
    id: 69, cat: "verkehrszeichen", img: "fahrverbot_beide", diff: 2,
    q: "Was bedeutet das leere runde Schild mit dickem rotem Rand?",
    qTr: "İçi boş, kalın kırmızı kenarlı yuvarlak işaret ne demek?",
    answers: [
      { de: "Fahrverbot in beide Richtungen", tr: "Her iki yönde trafiğe kapalı", ok: true },
      { de: "Vorrangstraße", tr: "Ana yol", ok: false },
      { de: "Parken erlaubt", tr: "Park serbest", ok: false },
      { de: "Kreisverkehr", tr: "Dönel kavşak", ok: false }
    ],
    exp: "İçi boş kırmızı çember = 'Fahrverbot': araçla her iki yönde girmek yasaktır. (Tek yöne yasak olsaydı 'Einfahrt verboten' kırmızı çubuklu işaret olurdu.)"
  },
  {
    id: 70, cat: "verkehrszeichen", img: "mindestgeschwindigkeit", diff: 3,
    q: "Ein blaues rundes Schild mit weißer '30'. Was bedeutet es?",
    qTr: "Beyaz '30' yazan MAVİ yuvarlak işaret ne demek?",
    answers: [
      { de: "Mindestgeschwindigkeit 30 km/h", tr: "Asgari (en az) hız 30 km/sa", ok: true },
      { de: "Höchstgeschwindigkeit 30 km/h", tr: "Azami hız 30 km/sa", ok: false },
      { de: "Parkzone 30", tr: "30 numaralı park", ok: false },
      { de: "30 km bis zum Ziel", tr: "Hedefe 30 km", ok: false }
    ],
    exp: "Renk her şeyi değiştirir: MAVİ yuvarlak = emir, yani ASGARİ hız. Bu yolda 30 km/sa'ın ALTINA inemezsiniz. Kırmızı çember olsaydı azami hız olurdu."
  },

  /* ---- SOLLAMA ---- */
  {
    id: 71, cat: "ueberholen", diff: 2,
    q: "Vor einer Kuppe (Bergkuppe) mit unklarer Sicht – dürfen Sie überholen?",
    qTr: "Görüşün kapalı olduğu bir tepe başında sollama yapabilir misiniz?",
    answers: [
      { de: "Nein, niemals bei unklarer Sicht", tr: "Hayır, görüş kapalıyken asla", ok: true },
      { de: "Ja, wenn ich schnell bin", tr: "Evet, hızlıysam", ok: false },
      { de: "Ja, mit Hupen", tr: "Evet, korna çalarak", ok: false },
      { de: "Ja, kurz mit Fernlicht", tr: "Evet, kısaca uzun far yakarak", ok: false }
    ],
    exp: "Tepe başı, viraj, sis gibi görüşün kapalı olduğu her yerde sollama yasaktır. Karşıdan aracın aniden çıkması ölümcül olur."
  },
  {
    id: 72, cat: "ueberholen", img: "ueberholverbot", diff: 1,
    q: "Ab diesem Schild gilt ein Verbot. Welches?",
    qTr: "Bu işaretten itibaren bir yasak başlar. Hangisi?",
    answers: [
      { de: "Überholverbot für mehrspurige Kfz", tr: "Çok izli araçları sollama yasağı", ok: true },
      { de: "Halteverbot", tr: "Durma yasağı", ok: false },
      { de: "Hupverbot", tr: "Korna yasağı", ok: false },
      { de: "Einfahrverbot", tr: "Giriş yasağı", ok: false }
    ],
    exp: "İki araç sembollü işaret sollama yasağıdır. Üzeri çizili (ende) bir işarete kadar veya bir sonraki kavşağa kadar geçerlidir."
  },
  {
    id: 73, cat: "ueberholen", diff: 2,
    q: "Welche Reihenfolge ist beim Überholen richtig?",
    qTr: "Sollama yaparken doğru sıralama hangisidir?",
    answers: [
      { de: "Spiegel → Schulterblick → Blinken → Überholen → einordnen", tr: "Ayna → omuz üstü → sinyal → solla → şeride gir", ok: true },
      { de: "Sofort ausscheren, dann schauen", tr: "Önce çık, sonra bak", ok: false },
      { de: "Nur hupen und vorbeifahren", tr: "Sadece korna çalıp geçmek", ok: false },
      { de: "Blinken erst nach dem Überholen", tr: "Sinyali sollamadan sonra vermek", ok: false }
    ],
    exp: "Önce ayna ve kör nokta (Schulterblick) kontrolü, sonra sinyal, güvenli ise solla ve solladıktan sonra erkenden ama keserek değil yumuşakça sağ şeride dön."
  },
  {
    id: 74, cat: "ueberholen", diff: 3,
    q: "Sie überholen einen LKW. Worauf achten Sie besonders?",
    qTr: "Bir kamyonu solluyorsunuz. Özellikle neye dikkat edersiniz?",
    answers: [
      { de: "Auf ausreichend lange, freie Strecke", tr: "Yeterince uzun ve boş yol olmasına", ok: true },
      { de: "Auf Seitenwind beim Vorbeifahren", tr: "Yanından geçerken yan rüzgâra", ok: true },
      { de: "Zügig vorbeifahren, nicht neben dem LKW bleiben", tr: "Hızlıca geçmek, kamyonun yanında kalmamak", ok: true },
      { de: "Möglichst langsam danebenfahren", tr: "Mümkün olduğunca yavaş yanında gitmek", ok: false }
    ],
    exp: "Kamyon uzundur; sollama uzun mesafe ister. Yanından geçerken ani yan rüzgâr olabilir. Kör noktada/yanında uzun kalmayın, kararlı ve hızlıca geçin."
  },
  {
    id: 75, cat: "ueberholen", diff: 2,
    q: "Wann ist Rechtsüberholen ausnahmsweise erlaubt?",
    qTr: "Sağdan sollama istisnaen ne zaman serbesttir?",
    answers: [
      { de: "Wenn sich Fahrzeuge in Kolonnen geordnet bewegen", tr: "Araçlar şeritler hâlinde sıralı ilerlerken", ok: true },
      { de: "Wenn ein Fahrzeug sich links zum Abbiegen eingeordnet hat", tr: "Bir araç sola dönmek için sola geçmişse", ok: true },
      { de: "Immer auf der Autobahn", tr: "Otoyolda her zaman", ok: false },
      { de: "Wenn man es eilig hat", tr: "Acelesi olan herkes için", ok: false }
    ],
    exp: "Normalde soldan sollanır. İstisna: trafik şeritler hâlinde aktığında veya öndeki araç sola dönmek için sola yanaşıp beklediğinde sağından geçilebilir. 'Acele' geçerli bir gerekçe değildir."
  },
  {
    id: 76, cat: "ueberholen", img: "fussgaenger", diff: 2,
    q: "Darf man unmittelbar vor und auf einem Schutzweg überholen?",
    qTr: "Yaya geçidinin hemen öncesinde ve üzerinde sollama yapılabilir mi?",
    answers: [
      { de: "Nein, das ist verboten", tr: "Hayır, yasaktır", ok: true },
      { de: "Ja, wenn kein Fußgänger zu sehen ist", tr: "Evet, yaya görünmüyorsa", ok: false },
      { de: "Ja, mit Schrittgeschwindigkeit", tr: "Evet, yürüme hızında", ok: false },
      { de: "Ja, nur am Tag", tr: "Evet, sadece gündüz", ok: false }
    ],
    exp: "Yaya geçidi öncesinde ve üzerinde sollama yasaktır. Solladığınız araç görüşü kapatır; arkasından çıkan yayayı göremez ve çarpabilirsiniz."
  },
  {
    id: 77, cat: "ueberholen", diff: 3,
    q: "Was muss beim Wiedereinscheren nach dem Überholen beachtet werden?",
    qTr: "Solladıktan sonra sağ şeride dönerken neye dikkat edilmeli?",
    answers: [
      { de: "Den Überholten nicht gefährden oder schneiden", tr: "Solladığın aracı tehlikeye atmamak / önünü kesmemek", ok: true },
      { de: "Erst wieder einscheren, wenn genug Abstand ist", tr: "Yeterli mesafe oluştuğunda şeride dönmek", ok: true },
      { de: "Sofort scharf nach rechts ziehen", tr: "Hemen sertçe sağa kırmak", ok: false },
      { de: "Stark abbremsen vor dem Einscheren", tr: "Şeride dönmeden sert fren yapmak", ok: false }
    ],
    exp: "Solladıktan sonra, geçtiğiniz aracı aynada net görüp yeterli mesafe oluşunca yumuşakça sağa dönün. Önünü kesmek (schneiden) veya ani fren tehlikelidir."
  },

  /* ---- DURMA & PARK ---- */
  {
    id: 78, cat: "parken", img: "halten_verboten", diff: 2,
    q: "Bei diesem Schild (zwei rote Striche) – was dürfen Sie NICHT?",
    qTr: "Bu işaret (iki kırmızı çizgi) varken NE yapamazsınız?",
    answers: [
      { de: "Weder halten noch parken", tr: "Ne durabilir ne park edebilirsiniz", ok: true },
      { de: "Nur parken, aber halten ist erlaubt", tr: "Sadece park; durma serbest", ok: false },
      { de: "Nur hupen", tr: "Sadece korna çalmak", ok: false },
      { de: "Nur überholen", tr: "Sadece sollamak", ok: false }
    ],
    exp: "İki çapraz çizgi = durma ve park yasağı. Yolcu indirmek için bile uzun durmak yasaktır. Tek çizgi olsaydı sadece park yasak olurdu."
  },
  {
    id: 79, cat: "parken", diff: 2,
    q: "Wie weit vor und nach einem Schutzweg ist das Halten/Parken verboten?",
    qTr: "Bir yaya geçidinin önünde durma/park yasağı yaklaşık ne kadardır?",
    answers: [
      { de: "Mindestens 5 Meter davor", tr: "En az 5 metre öncesinde", ok: true },
      { de: "50 Meter davor", tr: "50 metre öncesinde", ok: false },
      { de: "Es gibt keine Regel", tr: "Kural yok", ok: false },
      { de: "Nur direkt auf dem Streifen", tr: "Sadece tam çizginin üstünde", ok: false }
    ],
    exp: "Yaya geçidinin önünde (yaklaşık 5 m) durmak/park etmek yasaktır; çünkü park eden araç yayanın görünmesini engeller. Görüşü kapatmamak esastır."
  },
  {
    id: 80, cat: "parken", diff: 2,
    q: "Wo dürfen Sie in der Regel NICHT parken?",
    qTr: "Kural olarak nerede park EDEMEZSİNİZ?",
    answers: [
      { de: "Auf Kreuzungen und unübersichtlichen Stellen", tr: "Kavşaklarda ve görüşü kapalı yerlerde", ok: true },
      { de: "Vor Grundstücksein- und -ausfahrten", tr: "Garaj/arsa giriş-çıkışlarının önünde", ok: true },
      { de: "Auf Geh- und Radwegen", tr: "Yaya ve bisiklet yollarında", ok: true },
      { de: "Auf gekennzeichneten Pkw-Stellplätzen", tr: "İşaretli otomobil park yerlerinde", ok: false }
    ],
    exp: "Kavşak, giriş-çıkış önü, yaya/bisiklet yolu, görüşü kapatan yerler park yasağıdır. İşaretli/izinli park yerine park etmek elbette serbesttir."
  },
  {
    id: 81, cat: "parken", img: "parken_verboten", diff: 1,
    q: "Bei diesem Schild (ein roter Strich) ist erlaubt:",
    qTr: "Bu işaret (tek kırmızı çizgi) varken serbest olan:",
    answers: [
      { de: "Kurzes Halten (z. B. Ein- und Aussteigen)", tr: "Kısa durma (örn. inip binmek)", ok: true },
      { de: "Stundenlanges Parken", tr: "Saatlerce park", ok: false },
      { de: "Über Nacht stehen lassen", tr: "Gece boyu bırakmak", ok: false },
      { de: "Das Auto verlassen für Einkäufe", tr: "Alışveriş için aracı bırakmak", ok: false }
    ],
    exp: "Tek çizgi yalnızca PARK'ı yasaklar. Yolcu indirip bindirmek gibi kısa 'Halten' serbesttir; ama aracı bırakıp uzaklaşmak park sayılır ve yasaktır."
  },
  {
    id: 82, cat: "parken", diff: 3,
    q: "Sie parken bergab (Gefälle) am rechten Rand. Wie stellen Sie die Räder?",
    qTr: "İnişte (yokuş aşağı) sağ kenara park ediyorsunuz. Tekerlekleri nasıl çevirirsiniz?",
    answers: [
      { de: "Räder Richtung Randstein einschlagen", tr: "Tekerlekleri kaldırıma doğru çeviririm", ok: true },
      { de: "Handbremse anziehen und Gang (Rückwärtsgang) einlegen", tr: "El frenini çeker, geri vites takarım", ok: true },
      { de: "Räder gerade lassen, kein Gang", tr: "Tekerlekleri düz, vitessiz bırakırım", ok: false },
      { de: "Nur die Warnblinkanlage einschalten", tr: "Sadece dörtlüleri yakarım", ok: false }
    ],
    exp: "İnişte tekerlekleri kaldırıma doğru çevirin: araç kayarsa bordüre dayanıp durur. Ayrıca el freni + geri vites güvenliği artırır."
  },
  {
    id: 83, cat: "parken", img: "parkplatz", diff: 1,
    q: "Was bedeutet das blaue Schild mit weißem 'P'?",
    qTr: "Beyaz 'P' harfli mavi işaret ne demek?",
    answers: [
      { de: "Hier ist Parken erlaubt (Parkplatz)", tr: "Burada park serbest (park yeri)", ok: true },
      { de: "Parken verboten", tr: "Park yasak", ok: false },
      { de: "Polizei", tr: "Polis", ok: false },
      { de: "Panne", tr: "Arıza alanı", ok: false }
    ],
    exp: "Mavi 'P' park yerini gösterir; burada park serbesttir. Altında ek tabela (Zusatztafel) varsa süre/koşul sınırlaması olabilir."
  },

  /* ---- OTOYOL ---- */
  {
    id: 84, cat: "autobahn", img: "autobahn", diff: 1,
    q: "Ab diesem Schild beginnt die Autobahn. Was ändert sich?",
    qTr: "Bu işaretten itibaren otoyol başlar. Ne değişir?",
    answers: [
      { de: "Es gelten die Autobahnregeln (Vignette, höhere Tempolimits)", tr: "Otoyol kuralları geçerli olur (Vignette, yüksek hız limiti)", ok: true },
      { de: "Fußgänger und Radfahrer sind verboten", tr: "Yayalar ve bisikletliler yasaktır", ok: true },
      { de: "Man darf wenden und rückwärts fahren", tr: "U dönüşü ve geri gitmek serbesttir", ok: false },
      { de: "Man darf am Pannenstreifen parken", tr: "Emniyet şeridinde park edilebilir", ok: false }
    ],
    exp: "Otoyolda Vignette zorunludur, hız limiti yüksektir; yaya/bisiklet/traktör giremez. U dönüşü, geri gitme ve emniyet şeridinde durma (arıza hariç) yasaktır."
  },
  {
    id: 85, cat: "autobahn", diff: 2,
    q: "Welche Mindestgeschwindigkeit-Regel gilt sinngemäß auf der Autobahn?",
    qTr: "Otoyolda esasen hangi 'asgari hız' mantığı geçerlidir?",
    answers: [
      { de: "Nur Fahrzeuge, die bauartbedingt mind. ~60 km/h erreichen, dürfen fahren", tr: "Sadece yapısı gereği en az ~60 km/sa yapabilen araçlar girebilir", ok: true },
      { de: "Jeder darf so langsam fahren wie er will", tr: "Herkes istediği kadar yavaş gidebilir", ok: false },
      { de: "Man muss immer genau 130 fahren", tr: "Her zaman tam 130 gidilmeli", ok: false },
      { de: "Fahrräder sind erlaubt", tr: "Bisikletler serbesttir", ok: false }
    ],
    exp: "Otoyola yalnızca yeterli hıza (yapısı gereği ~60 km/sa üstü) ulaşabilen araçlar girebilir. Çok yavaş gitmek akışı bozar ve tehlikelidir; gereksiz yavaşlık yasaktır."
  },
  {
    id: 86, cat: "autobahn", diff: 2,
    q: "Wofür ist der Pannenstreifen (Standstreifen) gedacht?",
    qTr: "Emniyet şeridi (Pannenstreifen) ne içindir?",
    answers: [
      { de: "Für Pannen und Notfälle", tr: "Arıza ve acil durumlar için", ok: true },
      { de: "Zum schnelleren Vorbeifahren / Überholen", tr: "Daha hızlı geçmek / sollamak için", ok: false },
      { de: "Zum Parken bei Müdigkeit", tr: "Yorgununca park etmek için", ok: false },
      { de: "Als normale dritte Fahrspur", tr: "Normal üçüncü şerit olarak", ok: false }
    ],
    exp: "Emniyet şeridi yalnızca arıza/acil içindir. Buradan ilerlemek, sollamak veya keyfî durmak yasaktır; trafik durdurulmadıkça sürekli kullanılmaz."
  },
  {
    id: 87, cat: "autobahn", diff: 3,
    q: "Wie bildet man die Rettungsgasse auf einer zweispurigen Richtungsfahrbahn?",
    qTr: "İki şeritli bir yönde kurtarma koridoru (Rettungsgasse) nasıl oluşturulur?",
    answers: [
      { de: "Linke Spur ganz nach links, rechte Spur ganz nach rechts", tr: "Sol şerit tamamen sola, sağ şerit tamamen sağa çekilir", ok: true },
      { de: "Alle fahren auf den Pannenstreifen", tr: "Herkes emniyet şeridine çıkar", ok: false },
      { de: "Man wartet bis die Polizei es anordnet", tr: "Polis söyleyene kadar beklenir", ok: false },
      { de: "Man fährt einfach schneller weg", tr: "Sadece hızlanıp uzaklaşılır", ok: false }
    ],
    exp: "Rettungsgasse, trafik durur durmaz oluşturulur: ortadaki boşluk sol ve sağ şeritlerin birbirinden ayrılmasıyla açılır. Acil araçları beklemeden, kendiliğinden yapmalısınız."
  },
  {
    id: 88, cat: "autobahn", diff: 2,
    q: "Sie verlassen die Autobahn über die Ausfahrt. Was tun Sie?",
    qTr: "Otoyoldan çıkış (Ausfahrt) ile ayrılıyorsunuz. Ne yaparsınız?",
    answers: [
      { de: "Rechtzeitig blinken und auf den Verzögerungsstreifen wechseln", tr: "Zamanında sinyal verip yavaşlama şeridine geçerim", ok: true },
      { de: "Erst auf dem Verzögerungsstreifen bremsen", tr: "Frenlemeyi yavaşlama şeridinde yaparım", ok: true },
      { de: "Schon auf der Hauptfahrbahn stark abbremsen", tr: "Daha ana yolda sert fren yaparım", ok: false },
      { de: "Ohne Blinken abbiegen", tr: "Sinyal vermeden çıkarım", ok: false }
    ],
    exp: "Çıkışta erkenden sinyal verip yavaşlama şeridine (Verzögerungsstreifen) geçin ve frenlemeyi orada yapın. Ana yolda erken/sert frenlemek arkadan çarpışmaya yol açar."
  },
  {
    id: 89, cat: "autobahn", diff: 2,
    q: "Was ist auf der Autobahn grundsätzlich verboten?",
    qTr: "Otoyolda prensip olarak ne yasaktır?",
    answers: [
      { de: "Umkehren und Rückwärtsfahren", tr: "U dönüşü ve geri gitmek", ok: true },
      { de: "Halten auf der Fahrbahn ohne Notfall", tr: "Acil olmadan yolda durmak", ok: true },
      { de: "Zu Fuß gehen", tr: "Yaya olarak yürümek", ok: true },
      { de: "Den Sicherheitsabstand einhalten", tr: "Güvenlik mesafesini korumak", ok: false }
    ],
    exp: "Otoyolda U dönüşü, geri gitme, keyfî durma ve yayalık yasaktır. Güvenlik mesafesini korumak ise yasak değil, ZORUNLU doğru davranıştır."
  },
  {
    id: 90, cat: "autobahn", img: "autostrasse", diff: 2,
    q: "Was bedeutet das Schild für die 'Autostraße' (Schnellstraße)?",
    qTr: "'Autostraße' (hızlı yol) işareti ne demek?",
    answers: [
      { de: "Eine autobahnähnliche Straße, meist Tempo 100", tr: "Otoyola benzer yol, genelde 100 km/sa", ok: true },
      { de: "Eine normale Ortsstraße", tr: "Normal şehir içi sokak", ok: false },
      { de: "Eine Einbahn", tr: "Tek yön", ok: false },
      { de: "Eine Fußgängerzone", tr: "Yaya bölgesi", ok: false }
    ],
    exp: "Autostraße (Schnellstraße), otoyola benzeyen ama genelde azami 100 km/sa olan yoldur. Otoyol gibi yaya/bisiklet yasaktır ve çoğunlukla Vignette gerekir."
  },

  /* ---- ÇEVRE & EKONOMİK ---- */
  {
    id: 91, cat: "umwelt", diff: 2,
    q: "Wie senken Sie den Kraftstoffverbrauch im Stadtverkehr?",
    qTr: "Şehir trafiğinde yakıt tüketimini nasıl düşürürsünüz?",
    answers: [
      { de: "Vorausschauend fahren, unnötiges Bremsen vermeiden", tr: "Önü görerek sürmek, gereksiz frenden kaçınmak", ok: true },
      { de: "Bei längeren Stopps den Motor abstellen", tr: "Uzun duruşlarda motoru kapatmak", ok: true },
      { de: "Früh in höhere Gänge schalten", tr: "Erkenden yüksek vitese geçmek", ok: true },
      { de: "Ständig stark beschleunigen und abbremsen", tr: "Sürekli sert hızlanıp sert frenlemek", ok: false }
    ],
    exp: "Yakıt tasarrufu: yumuşak, öngörülü sürüş; gereksiz fren/gazdan kaçınma; erken vites büyütme; uzun beklemede motoru kapatma. Sert ivmelenmeler tüketimi artırır."
  },
  {
    id: 92, cat: "umwelt", diff: 2,
    q: "Welche Aussage über kalte Motoren ist richtig?",
    qTr: "Soğuk motor hakkında hangi ifade doğrudur?",
    answers: [
      { de: "Ein kalter Motor verbraucht mehr und stößt mehr Schadstoffe aus", tr: "Soğuk motor daha çok yakar ve daha çok kirletir", ok: true },
      { de: "Man soll den Motor lange im Stand warmlaufen lassen", tr: "Motoru uzun süre yerinde ısıtmak gerekir", ok: false },
      { de: "Sofort mit hoher Drehzahl losfahren ist am besten", tr: "Hemen yüksek devirle kalkmak en iyisidir", ok: false },
      { de: "Kälte hat keinen Einfluss", tr: "Soğuğun etkisi yoktur", ok: false }
    ],
    exp: "Soğuk motor en çok yakıt ve emisyon ürettiği aşamadır. Yerinde uzun ısıtma yerine, düşük devirle hemen yumuşakça yola çıkmak doğru ve çevrecidir."
  },
  {
    id: 93, cat: "umwelt", diff: 1,
    q: "Wie entsorgen Sie Müll während der Fahrt richtig?",
    qTr: "Sürüş sırasında çöpü nasıl doğru atarsınız?",
    answers: [
      { de: "Gar nicht aus dem Fenster werfen – mitnehmen", tr: "Camdan asla atmamak – yanında götürmek", ok: true },
      { de: "Aus dem Fenster werfen ist erlaubt", tr: "Camdan atmak serbesttir", ok: false },
      { de: "Auf den Pannenstreifen legen", tr: "Emniyet şeridine bırakmak", ok: false },
      { de: "In den Straßengraben werfen", tr: "Yol kenarındaki hendeğe atmak", ok: false }
    ],
    exp: "Çöpü araçtan dışarı atmak hem çevreyi kirletir hem yasaktır ve cezalıdır. Çöpü yanınızda tutup uygun bir çöp kutusuna atın."
  },
  {
    id: 94, cat: "umwelt", diff: 2,
    q: "Was verringert den Luftwiderstand und damit den Verbrauch?",
    qTr: "Hava direncini ve dolayısıyla tüketimi ne azaltır?",
    answers: [
      { de: "Dachträger/Dachbox abnehmen, wenn nicht gebraucht", tr: "Kullanılmıyorsa tavan taşıyıcı/kutuyu çıkarmak", ok: true },
      { de: "Fenster bei hoher Geschwindigkeit geschlossen halten", tr: "Yüksek hızda camları kapalı tutmak", ok: true },
      { de: "Möglichst viel unnötiges Gepäck mitführen", tr: "Mümkün olduğunca çok gereksiz yük taşımak", ok: false },
      { de: "Immer mit offenem Kofferraum fahren", tr: "Her zaman bagaj açık gitmek", ok: false }
    ],
    exp: "Tavan kutusu, açık camlar ve gereksiz yük hava direncini/ağırlığı artırır. Kullanılmayan taşıyıcıyı sökmek ve gereksiz yükü boşaltmak yakıtı düşürür."
  },
  {
    id: 95, cat: "umwelt", diff: 2,
    q: "Was ist eine umweltbewusste Reifenpflege?",
    qTr: "Çevreci lastik bakımı nedir?",
    answers: [
      { de: "Den richtigen Reifendruck regelmäßig kontrollieren", tr: "Doğru lastik basıncını düzenli kontrol etmek", ok: true },
      { de: "Zu niedriger Druck erhöht Verbrauch und Abrieb", tr: "Düşük basınç tüketimi ve aşınmayı artırır", ok: true },
      { de: "Reifendruck ist für die Umwelt egal", tr: "Lastik basıncı çevre için önemsizdir", ok: false },
      { de: "Platte Reifen sparen Sprit", tr: "İnik lastik yakıt tasarrufu sağlar", ok: false }
    ],
    exp: "Doğru lastik basıncı yuvarlanma direncini düşürür; yakıt ve emisyonu azaltır, lastik ömrünü uzatır. Düşük basınç hem masraf hem kirlilik demektir."
  },
  {
    id: 96, cat: "umwelt", diff: 1,
    q: "Warmlaufenlassen des Motors im Stand vor der Fahrt ist…",
    qTr: "Yola çıkmadan motoru yerinde ısıtmak (rölantide bekletmek)…",
    answers: [
      { de: "…unnötig und umweltschädlich (und meist verboten)", tr: "…gereksiz ve çevreye zararlıdır (çoğunlukla yasaktır)", ok: true },
      { de: "…immer notwendig", tr: "…her zaman gereklidir", ok: false },
      { de: "…spart Kraftstoff", tr: "…yakıt tasarrufu sağlar", ok: false },
      { de: "…gut für die Nachbarn", tr: "…komşular için iyidir", ok: false }
    ],
    exp: "Motoru yerinde ısıtmak yakıt yakar, gereksiz egzoz üretir ve birçok yerde yasaktır. Motor en iyi düşük devirde sürülerek ısınır."
  },
  {
    id: 97, cat: "umwelt", diff: 2,
    q: "Welche Fahrweise schont Motor, Umwelt und Geldbeutel?",
    qTr: "Hangi sürüş tarzı hem motoru hem çevreyi hem cebi korur?",
    answers: [
      { de: "Gleichmäßige Geschwindigkeit ohne unnötige Drehzahlspitzen", tr: "Gereksiz devir yükselmeden, dengeli hız", ok: true },
      { de: "Motorbremse statt ständigem Bremsen nutzen", tr: "Sürekli fren yerine motor frenini kullanmak", ok: true },
      { de: "An jeder Ampel im Leerlauf hochdrehen", tr: "Her ışıkta boşta gaza basmak", ok: false },
      { de: "Mit hoher Drehzahl in niedrigen Gängen fahren", tr: "Düşük viteste yüksek devirde gitmek", ok: false }
    ],
    exp: "Dengeli hız, erken vites büyütme ve motor freni; yakıtı, aşınmayı ve emisyonu azaltır. Yüksek devir ve gereksiz gaz hem çok yakar hem motoru yıpratır."
  },

  /* ---- ALKOL & UYUŞTURUCU ---- */
  {
    id: 98, cat: "alkohol", diff: 2,
    q: "Wie kann man Alkohol im Körper schneller abbauen?",
    qTr: "Vücuttaki alkol nasıl daha hızlı atılır?",
    answers: [
      { de: "Gar nicht beschleunigen – nur Zeit baut Alkohol ab", tr: "Hızlandırılamaz – alkolü sadece zaman atar", ok: true },
      { de: "Mit Kaffee", tr: "Kahve ile", ok: false },
      { de: "Mit kalter Dusche", tr: "Soğuk duş ile", ok: false },
      { de: "Mit viel Wasser und Sport", tr: "Bol su ve sporla", ok: false }
    ],
    exp: "Kahve, duş, su veya spor alkolü atmayı HIZLANDIRMAZ; sadece sizi uyanık hissettirir ama kandaki alkol aynıdır. Yalnızca zaman alkolü düşürür."
  },
  {
    id: 99, cat: "alkohol", diff: 2,
    q: "Sie haben getrunken und sind unsicher, ob Sie fahren dürfen. Was ist am sichersten?",
    qTr: "İçtiniz ve araç kullanabilir misiniz diye emin değilsiniz. En güvenlisi nedir?",
    answers: [
      { de: "Nicht fahren – Taxi, Öffis oder nüchterne Person fahren lassen", tr: "Sürmemek – taksi/toplu taşıma veya ayık biri sürsün", ok: true },
      { de: "Ein bisschen fahren und sehen, wie es geht", tr: "Biraz sürüp nasıl gittiğine bakmak", ok: false },
      { de: "Langsam fahren reicht aus", tr: "Yavaş sürmek yeterlidir", ok: false },
      { de: "Nur kurze Strecken sind ok", tr: "Sadece kısa mesafeler sorun değil", ok: false }
    ],
    exp: "Emin değilseniz sürmeyin. Yavaş veya kısa sürmek kuralı değiştirmez; alkol sınırının üstündeyseniz her metre yasa dışı ve tehlikelidir. Alternatif ulaşım kullanın."
  },
  {
    id: 100, cat: "alkohol", diff: 2,
    q: "Welche Promillegrenze gilt für Lenker in der Probezeit und für Lkw-/Bus-Lenker?",
    qTr: "Deneme süresindeki sürücüler ile kamyon/otobüs sürücüleri için sınır kaçtır?",
    answers: [
      { de: "0,1 Promille", tr: "0,1 promil", ok: true },
      { de: "0,5 Promille", tr: "0,5 promil", ok: false },
      { de: "0,8 Promille", tr: "0,8 promil", ok: false },
      { de: "1,0 Promille", tr: "1,0 promil", ok: false }
    ],
    exp: "Deneme sürücüleri, L17 ve profesyonel (kamyon/otobüs) sürücüler için sınır 0,1 promildir. Bu pratikte 'hiç alkol yok' demektir."
  },
  {
    id: 101, cat: "alkohol", diff: 3,
    q: "Ab welcher Alkoholisierung drohen besonders strenge Strafen?",
    qTr: "Hangi alkol seviyesinden itibaren özellikle ağır cezalar başlar?",
    answers: [
      { de: "Je höher der Promillewert, desto strenger (z. B. ab 0,8 / 1,2 / 1,6)", tr: "Promil ne kadar yüksekse o kadar ağır (örn. 0,8 / 1,2 / 1,6 üstü)", ok: true },
      { de: "Strafen sind immer gleich", tr: "Cezalar her zaman aynıdır", ok: false },
      { de: "Erst ab 3,0 Promille", tr: "Sadece 3,0 promilden sonra", ok: false },
      { de: "Es gibt keine Strafen", tr: "Ceza yoktur", ok: false }
    ],
    exp: "Cezalar promil arttıkça kademeli olarak ağırlaşır (para cezası, ehliyete daha uzun el koyma, zorunlu eğitim ve muayene). Yüksek değerlerde sonuçlar çok ciddidir."
  },
  {
    id: 102, cat: "alkohol", diff: 2,
    q: "Welche Drogen/Substanzen beeinträchtigen die Fahrtüchtigkeit?",
    qTr: "Hangi madde/uyuşturucular sürüş yeteneğini bozar?",
    answers: [
      { de: "Illegale Drogen (z. B. Cannabis, Kokain)", tr: "Yasa dışı uyuşturucular (örn. esrar, kokain)", ok: true },
      { de: "Bestimmte Medikamente", tr: "Bazı ilaçlar", ok: true },
      { de: "Alkohol", tr: "Alkol", ok: true },
      { de: "Frische Luft", tr: "Temiz hava", ok: false }
    ],
    exp: "Alkol, yasa dışı uyuşturucular ve bazı ilaçlar dikkati, tepkiyi ve algıyı bozar; bunların etkisinde sürmek yasaktır ve ağır cezalıdır. Temiz hava ise zararsızdır."
  },
  {
    id: 103, cat: "alkohol", diff: 1,
    q: "Was ist die einzige sichere Promillegrenze, wenn man fahren will?",
    qTr: "Araç kullanacaksanız tek güvenli alkol seviyesi nedir?",
    answers: [
      { de: "0,0 – am besten gar nicht trinken", tr: "0,0 – en iyisi hiç içmemek", ok: true },
      { de: "Knapp unter 0,5", tr: "0,5'in hemen altı", ok: false },
      { de: "0,8 ist sicher", tr: "0,8 güvenlidir", ok: false },
      { de: "Egal, Hauptsache langsam", tr: "Fark etmez, yeter ki yavaş", ok: false }
    ],
    exp: "Yasal sınır 0,5 (deneme süresinde 0,1) olsa da, en güvenli seçim sıfırdır: alkol az miktarda bile tepki ve dikkati bozar. Süreceksen içme."
  },

  /* ---- BELGELER & YASAL ---- */
  {
    id: 104, cat: "dokumente", diff: 2,
    q: "Was müssen Sie tun, wenn sich Ihre Wohnadresse ändert?",
    qTr: "Ev adresiniz değişirse ne yapmalısınız?",
    answers: [
      { de: "Behördliche Meldepflichten beachten (z. B. Ummeldung)", tr: "Resmî bildirim yükümlülüklerini yerine getirmek (adres değişikliği)", ok: true },
      { de: "Nichts, das ist nie wichtig", tr: "Hiçbir şey, hiç önemli değil", ok: false },
      { de: "Den Führerschein wegwerfen", tr: "Ehliyeti atmak", ok: false },
      { de: "Das Auto verkaufen", tr: "Aracı satmak", ok: false }
    ],
    exp: "Adres/araç bilgileri değişince resmî bildirim (Ummeldung, ruhsat güncelleme) gerekir. Belgelerin güncel olması yasal bir zorunluluktur."
  },
  {
    id: 105, cat: "dokumente", diff: 2,
    q: "Was gilt für die Kfz-Haftpflichtversicherung?",
    qTr: "Zorunlu trafik sigortası (Kfz-Haftpflicht) için ne geçerlidir?",
    answers: [
      { de: "Sie ist gesetzlich verpflichtend", tr: "Yasal olarak zorunludur", ok: true },
      { de: "Sie deckt Schäden, die man anderen zufügt", tr: "Başkalarına verdiğiniz zararları karşılar", ok: true },
      { de: "Man kann ohne sie legal fahren", tr: "Onsuz yasal şekilde sürülebilir", ok: false },
      { de: "Sie ist nur für Lkw nötig", tr: "Sadece kamyonlar için gerekir", ok: false }
    ],
    exp: "Zorunlu trafik sigortası her araç için yasal şarttır ve karşı tarafa verilen zararı karşılar. Sigortasız trafiğe çıkmak yasaktır ve ağır cezalıdır."
  },
  {
    id: 106, cat: "dokumente", diff: 2,
    q: "Wer ist für den verkehrssicheren Zustand des Fahrzeugs verantwortlich?",
    qTr: "Aracın trafiğe uygun (güvenli) durumda olmasından kim sorumludur?",
    answers: [
      { de: "Der Lenker (Fahrer)", tr: "Sürücü", ok: true },
      { de: "Nur die Werkstatt", tr: "Sadece servis", ok: false },
      { de: "Nur der Hersteller", tr: "Sadece üretici", ok: false },
      { de: "Niemand", tr: "Hiç kimse", ok: false }
    ],
    exp: "Yola çıkan sürücü, aracın güvenli (lastik, fren, far, sinyal vb.) olmasından sorumludur. Arızalı/eksik araçla sürmenin sorumluluğu sürücüdedir."
  },
  {
    id: 107, cat: "dokumente", diff: 2,
    q: "Sie verursachen einen Sachschaden (z. B. geparktes Auto angefahren) und der Besitzer ist nicht da. Was tun Sie?",
    qTr: "Maddi hasarlı kaza yaptınız (örn. park hâlindeki araca vurdunuz) ve sahibi orada yok. Ne yaparsınız?",
    answers: [
      { de: "Warten oder die Polizei verständigen", tr: "Beklemek ya da polise haber vermek", ok: true },
      { de: "Wenn niemand kommt, der Polizei melden", tr: "Kimse gelmezse polise bildirmek", ok: true },
      { de: "Einfach wegfahren", tr: "Öylece çekip gitmek", ok: false },
      { de: "Einen anonymen Zettel mit Beleidigung hinterlassen", tr: "İsimsiz, hakaret içeren bir not bırakmak", ok: false }
    ],
    exp: "Maddi hasarda kimlik/iletişim bilgilerinizi vermek zorundasınız; karşı taraf yoksa makul süre bekleyin veya polise bildirin. Çekip gitmek 'Fahrerflucht' (kaza yerini terk) suçudur."
  },
  {
    id: 108, cat: "dokumente", diff: 1,
    q: "Welche Notrufnummer ist die europaweite Notrufnummer?",
    qTr: "Avrupa geneli (her yerde geçerli) acil numara hangisidir?",
    answers: [
      { de: "112", tr: "112", ok: true },
      { de: "144", tr: "144", ok: false },
      { de: "133", tr: "133", ok: false },
      { de: "122", tr: "122", ok: false }
    ],
    exp: "112 Avrupa geneli acil numarasıdır ve her telefondan çalışır. Avusturya'da ayrıca 144 ambulans, 133 polis, 122 itfaiyedir."
  },
  {
    id: 109, cat: "dokumente", diff: 3,
    q: "Welche Aussage zur Mehrphasenausbildung (nach der Führerscheinprüfung) ist richtig?",
    qTr: "Ehliyet sınavından sonraki çok aşamalı eğitim (Mehrphasen) hakkında doğru olan nedir?",
    answers: [
      { de: "In der Probezeit sind weitere Ausbildungsschritte verpflichtend", tr: "Deneme süresinde ek eğitim aşamaları zorunludur", ok: true },
      { de: "Nach der Prüfung ist man sofort fertig, nichts mehr nötig", tr: "Sınavdan sonra her şey biter, başka bir şey gerekmez", ok: false },
      { de: "Sie ist nur freiwillig", tr: "Tamamen isteğe bağlıdır", ok: false },
      { de: "Sie gilt nur für Motorräder", tr: "Sadece motosikletler içindir", ok: false }
    ],
    exp: "Avusturya'da B sınıfı için sınavdan sonra çok aşamalı eğitim (Mehrphasenausbildung) zorunludur: ek sürüş eğitimleri ve geri bildirim seansları belirli sürede tamamlanmalıdır."
  },

  /* ---- HIZ ---- */
  {
    id: 110, cat: "geschwindigkeit", img: "tempo70", diff: 1,
    q: "Rundes Schild mit rotem Rand und '70'. Was gilt?",
    qTr: "Kırmızı kenarlı, '70' yazan yuvarlak işaret. Ne geçerli?",
    answers: [
      { de: "Höchstgeschwindigkeit 70 km/h", tr: "Azami hız 70 km/sa", ok: true },
      { de: "Mindestens 70 fahren", tr: "En az 70 gitmek", ok: false },
      { de: "Empfehlung 70", tr: "Tavsiye 70", ok: false },
      { de: "70 Meter Stau", tr: "70 metre kuyruk", ok: false }
    ],
    exp: "Kırmızı çemberli sayı azami hızdır; 70 km/sa'ı geçemezsiniz. Bu, genel limitten (örn. Freiland 100) daha düşük özel bir sınırdır."
  },
  {
    id: 111, cat: "geschwindigkeit", img: "tempo_ende", diff: 2,
    q: "Was bedeutet das weiße runde Schild mit grauer Zahl und schrägem Strich?",
    qTr: "Gri sayı ve eğik çizgili beyaz yuvarlak işaret ne demek?",
    answers: [
      { de: "Ende der Geschwindigkeitsbeschränkung", tr: "Hız sınırlamasının sonu", ok: true },
      { de: "Neue, niedrigere Begrenzung", tr: "Yeni, daha düşük sınır", ok: false },
      { de: "Parken erlaubt", tr: "Park serbest", ok: false },
      { de: "Überholverbot", tr: "Sollama yasağı", ok: false }
    ],
    exp: "Üzeri çizili hız işareti, o özel sınırın SONA ERDİĞİNİ gösterir. Bundan sonra yolun genel limiti (örn. Freiland 100) geçerli olur."
  },
  {
    id: 112, cat: "geschwindigkeit", diff: 2,
    q: "Sie fahren bei Nässe. Was ist richtig?",
    qTr: "Islak zeminde gidiyorsunuz. Doğru olan nedir?",
    answers: [
      { de: "Geschwindigkeit reduzieren – der Bremsweg ist länger", tr: "Hızı azaltmak – fren mesafesi uzar", ok: true },
      { de: "Größeren Sicherheitsabstand halten", tr: "Daha fazla güvenlik mesafesi bırakmak", ok: true },
      { de: "Genauso schnell wie bei trockener Straße fahren", tr: "Kuru yoldaki kadar hızlı gitmek", ok: false },
      { de: "Bei Wasser auf der Straße Vollgas geben", tr: "Yolda su varken tam gaz vermek", ok: false }
    ],
    exp: "Islakta tutuş azalır, fren mesafesi uzar ve su birikintisinde kayma (Aquaplaning) riski artar. Yavaşla ve mesafeyi artır."
  },
  {
    id: 113, cat: "geschwindigkeit", diff: 3,
    q: "Wenn Sie die Geschwindigkeit verdoppeln, wie verändert sich grob der Bremsweg?",
    qTr: "Hızı iki katına çıkarırsanız fren mesafesi kabaca nasıl değişir?",
    answers: [
      { de: "Etwa vervierfacht (zum Quadrat)", tr: "Yaklaşık dört katına çıkar (karesiyle)", ok: true },
      { de: "Bleibt gleich", tr: "Aynı kalır", ok: false },
      { de: "Wird nur doppelt so lang", tr: "Sadece iki katına çıkar", ok: false },
      { de: "Wird kürzer", tr: "Kısalır", ok: false }
    ],
    exp: "Fren mesafesi hızın karesiyle artar: hız iki katına çıkınca fren yolu yaklaşık DÖRT katına çıkar. Bu yüzden yüksek hız orantısız tehlikelidir."
  },
  {
    id: 114, cat: "geschwindigkeit", diff: 2,
    q: "Was ist eine angepasste Geschwindigkeit?",
    qTr: "'Uygun (duruma göre ayarlanmış) hız' nedir?",
    answers: [
      { de: "Eine Geschwindigkeit, bei der man rechtzeitig anhalten kann", tr: "Zamanında durabileceğiniz bir hız", ok: true },
      { de: "Angepasst an Sicht, Wetter und Verkehr", tr: "Görüşe, havaya ve trafiğe göre ayarlanmış", ok: true },
      { de: "Immer das erlaubte Maximum ausfahren", tr: "Her zaman izin verilen azamiye kadar gitmek", ok: false },
      { de: "So schnell wie möglich", tr: "Mümkün olduğunca hızlı", ok: false }
    ],
    exp: "Uygun hız sadece levhadaki limit değildir; görüş, hava, yol ve trafiğe göre, görebildiğiniz mesafede güvenle durabileceğiniz hızdır. Limit bir 'üst sınırdır', hedef değil."
  },

  /* ---- ARAÇ TEKNİĞİ ---- */
  {
    id: 115, cat: "technik", diff: 2,
    q: "Eine rote Warnleuchte im Cockpit leuchtet während der Fahrt. Was tun Sie?",
    qTr: "Sürüş sırasında gösterge panelinde kırmızı bir uyarı lambası yanıyor. Ne yaparsınız?",
    answers: [
      { de: "Sicher anhalten und die Ursache prüfen", tr: "Güvenli şekilde durup nedenini kontrol etmek", ok: true },
      { de: "Rote Leuchten weisen meist auf ein ernstes Problem hin", tr: "Kırmızı lambalar genelde ciddi bir soruna işaret eder", ok: true },
      { de: "Ignorieren und weiterfahren", tr: "Yok sayıp devam etmek", ok: false },
      { de: "Schneller fahren", tr: "Daha hızlı gitmek", ok: false }
    ],
    exp: "Kırmızı uyarı lambası ciddi arıza demektir (yağ basıncı, fren, sıcaklık vb.). Güvenli yerde durup kontrol edin; görmezden gelmek ağır hasara yol açabilir. (Sarı/turuncu lamba daha az acildir.)"
  },
  {
    id: 116, cat: "technik", diff: 1,
    q: "Wozu dient das ESP (Elektronisches Stabilitätsprogramm)?",
    qTr: "ESP (Elektronik Denge Programı) ne işe yarar?",
    answers: [
      { de: "Es hilft, ein Schleudern/Ausbrechen des Fahrzeugs zu verhindern", tr: "Aracın savrulmasını/kontrolden çıkmasını önlemeye yardım eder", ok: true },
      { de: "Es ersetzt vorsichtiges Fahren", tr: "Dikkatli sürmenin yerini tutar", ok: false },
      { de: "Es macht das Auto schneller", tr: "Aracı hızlandırır", ok: false },
      { de: "Es spart Treibstoff im Stillstand", tr: "Dururken yakıt biriktirir", ok: false }
    ],
    exp: "ESP, kayma/savrulma anında tekil tekerlekleri frenleyip aracı dengede tutar. Yardımcıdır ama fiziği yenmez; yine de uygun hız ve dikkat şarttır."
  },
  {
    id: 117, cat: "technik", diff: 2,
    q: "Wann sollten Sie die Scheiben und Spiegel reinigen bzw. von Eis befreien?",
    qTr: "Camları ve aynaları ne zaman temizlemeli / buzdan arındırmalısınız?",
    answers: [
      { de: "Vor Fahrtantritt vollständig – freie Sicht ist Pflicht", tr: "Yola çıkmadan tamamen – net görüş zorunludur", ok: true },
      { de: "Nur ein kleines Guckloch freikratzen reicht", tr: "Sadece küçük bir delik kazımak yeterlidir", ok: false },
      { de: "Während der Fahrt mit der Hand", tr: "Sürerken elle", ok: false },
      { de: "Gar nicht, Sicht ist unwichtig", tr: "Hiç, görüş önemsiz", ok: false }
    ],
    exp: "Yola çıkmadan tüm camlar, aynalar ve farlar temiz ve buzsuz olmalı. Sadece küçük bir 'delik' açmak yetersizdir ve yasaktır; net görüş can güvenliğidir."
  },
  {
    id: 118, cat: "technik", diff: 2,
    q: "Was zeigt eine zu geringe Profiltiefe der Reifen für die Sicherheit?",
    qTr: "Lastiklerin diş derinliğinin az olması güvenlik açısından neyi gösterir?",
    answers: [
      { de: "Schlechtere Haftung, besonders bei Nässe und Schnee", tr: "Özellikle ıslak ve karda daha kötü tutuş", ok: true },
      { de: "Erhöhte Aquaplaning-Gefahr", tr: "Artan su kayması (aquaplaning) riski", ok: true },
      { de: "Bessere Bremsleistung", tr: "Daha iyi fren performansı", ok: false },
      { de: "Kein Einfluss auf die Sicherheit", tr: "Güvenliğe etkisi yok", ok: false }
    ],
    exp: "Az dişli lastik suyu/karı tahliye edemez; tutuş düşer, fren uzar ve aquaplaning riski artar. Yaz lastiğinde yasal asgari diş 1,6 mm'dir."
  },
  {
    id: 119, cat: "technik", diff: 1,
    q: "Was gehört zur regelmäßigen Kontrolle der Fahrzeugbeleuchtung?",
    qTr: "Aracın aydınlatmasının düzenli kontrolüne ne dâhildir?",
    answers: [
      { de: "Abblendlicht, Fernlicht, Brems- und Blinklichter prüfen", tr: "Kısa/uzun far, fren ve sinyal lambalarını kontrol", ok: true },
      { de: "Defekte Lampen rechtzeitig ersetzen", tr: "Bozuk ampulleri zamanında değiştirmek", ok: true },
      { de: "Licht ist egal, solange das Auto fährt", tr: "Araç gittiği sürece ışık önemsiz", ok: false },
      { de: "Nur die Innenbeleuchtung zählt", tr: "Sadece iç aydınlatma önemlidir", ok: false }
    ],
    exp: "Far, stop, sinyal ve plaka ışıkları düzenli kontrol edilmeli; bozuk lamba hem güvenliği düşürür hem cezalıdır. Görünmek ve görünür olmak hayati önemdedir."
  },

  /* ---- ÖNCELİK ---- */
  {
    id: 120, cat: "vorrang", img: "gegenverkehr_vorrang", diff: 2,
    q: "Was bedeutet dieses Schild (roter Pfeil nach oben, schwarzer nach unten)?",
    qTr: "Bu işaret (kırmızı ok yukarı, siyah ok aşağı) ne demek?",
    answers: [
      { de: "Dem Gegenverkehr Vorrang geben (an der Engstelle)", tr: "Dar geçişte karşıdan gelene yol vermek", ok: true },
      { de: "Ich habe immer Vorrang", tr: "Her zaman önceliğim var", ok: false },
      { de: "Überholverbot", tr: "Sollama yasağı", ok: false },
      { de: "Einbahn", tr: "Tek yön", ok: false }
    ],
    exp: "Kırmızı ok sizin yönünüzdür: dar kesimde karşıdan gelene yol verirsiniz. Mavi versiyonu (öncelik sizde) bunun tersidir; renge ve ok yönüne dikkat."
  },
  {
    id: 121, cat: "vorrang", img: "vorrang_vor_gegenverkehr", diff: 2,
    q: "Das blaue Schild zeigt: Ihr Pfeil ist weiß/groß, der Gegenpfeil rot. Was gilt?",
    qTr: "Mavi işarette sizin okunuz beyaz/büyük, karşı ok kırmızı. Ne geçerli?",
    answers: [
      { de: "Sie haben Vorrang vor dem Gegenverkehr", tr: "Karşıdan gelene karşı önceliğiniz var", ok: true },
      { de: "Sie müssen anhalten und warten", tr: "Durup beklemek zorundasınız", ok: false },
      { de: "Beide dürfen gleichzeitig fahren", tr: "İkisi aynı anda geçebilir", ok: false },
      { de: "Hier ist Halten verboten", tr: "Burada durmak yasak", ok: false }
    ],
    exp: "Mavi dikdörtgen + sizin yönünüz beyaz/öne çıkan ok = dar geçişte önce SİZ geçersiniz, karşı taraf bekler. (Yine de güvenli olduğundan emin olun.)"
  },
  {
    id: 122, cat: "vorrang", img: "kreisverkehr", diff: 2,
    q: "Sie nähern sich einem Kreisverkehr. Wie verhalten Sie sich?",
    qTr: "Bir dönel kavşağa yaklaşıyorsunuz. Nasıl davranırsınız?",
    answers: [
      { de: "Den Fahrzeugen im Kreis Vorrang geben", tr: "Kavşak içindeki araçlara yol veririm", ok: true },
      { de: "Beim Verlassen blinken", tr: "Çıkarken sinyal veririm", ok: true },
      { de: "Im Kreis möglichst überholen", tr: "Kavşak içinde mümkünse sollarım", ok: false },
      { de: "Im Kreisverkehr anhalten und warten", tr: "Kavşağın içinde durup beklerim", ok: false }
    ],
    exp: "Dönel kavşakta içeridekiler önceliklidir; girerken yol verirsiniz. Çıkışta sinyal verirsiniz. İçeride sollama ve durup bekleme yapılmaz; akışı kesmeyin."
  },
  {
    id: 123, cat: "vorrang", img: "ende_vorrangstrasse", diff: 2,
    q: "Das Vorrangstraßen-Schild ist durchgestrichen. Was bedeutet das?",
    qTr: "Ana yol (Vorrangstraße) işaretinin üzeri çizili. Ne demek?",
    answers: [
      { de: "Ende der Vorrangstraße – ab jetzt kein automatischer Vorrang", tr: "Ana yol sonu – artık otomatik öncelik yok", ok: true },
      { de: "Die Vorrangstraße beginnt jetzt", tr: "Ana yol şimdi başlıyor", ok: false },
      { de: "Parken erlaubt", tr: "Park serbest", ok: false },
      { de: "Autobahn beginnt", tr: "Otoyol başlıyor", ok: false }
    ],
    exp: "Üzeri çizili sarı baklava, öncelikli yolun bittiğini gösterir. Sonraki kavşaklarda artık öncelik sizde değildir; işaret/kurallara (örn. sağdan gelen) dikkat edin."
  },

  /* ================= PARTİ 1 – ek özgün sorular (124+) ================= */

  /* ---- TRAFİK İŞARETLERİ ---- */
  {
    id: 124, cat: "verkehrszeichen", img: "gefahr_allgemein", diff: 2,
    q: "Was bedeutet ein dreieckiges Schild mit rotem Rand und einem Rufzeichen (!)?",
    qTr: "Kırmızı kenarlı, içinde ünlem (!) olan üçgen işaret ne anlama gelir?",
    answers: [
      { de: "Andere Gefahren – erhöhte Aufmerksamkeit", tr: "Diğer tehlikeler – dikkatli ol", ok: true },
      { de: "Vorrang geben", tr: "Yol ver", ok: false },
      { de: "Parken verboten", tr: "Park yasak", ok: false },
      { de: "Ende aller Beschränkungen", tr: "Tüm kısıtlamaların sonu", ok: false }
    ],
    exp: "Ünlemli üçgen 'diğer tehlikeler' (andere Gefahren) işaretidir: tanımlı olmayan bir tehlikeye karşı uyarır. Genelde altında açıklayıcı bir ek tabela bulunur; hızınızı azaltıp dikkatli olun."
  },
  {
    id: 125, cat: "verkehrszeichen", img: "doppelkurve", diff: 1,
    q: "Wovor warnt dieses Schild mit der S-förmigen Linie?",
    qTr: "S biçimli çizgili bu işaret neye karşı uyarır?",
    answers: [
      { de: "Doppelkurve (mehrere Kurven)", tr: "Çift viraj (ardışık virajlar)", ok: true },
      { de: "Rutschige Fahrbahn nur bei Regen", tr: "Sadece yağmurda kaygan yol", ok: false },
      { de: "Überholverbot", tr: "Sollama yasağı", ok: false },
      { de: "Kreisverkehr", tr: "Dönel kavşak", ok: false }
    ],
    exp: "İşaret ardışık virajları (Doppelkurve) haber verir; ilk viraj hangi yöne ise çizim de o yöne başlar. Hızı düşürüp virajlara hazırlanın."
  },
  {
    id: 126, cat: "verkehrszeichen", img: "schnee_glaette", diff: 2,
    q: "Was bedeutet dieses Gefahrenzeichen mit dem Schneekristall/Symbol?",
    qTr: "Kar kristali sembollü bu tehlike işareti ne anlama gelir?",
    answers: [
      { de: "Gefahr durch Schnee oder Glatteis", tr: "Kar veya buzlanma tehlikesi", ok: true },
      { de: "Klimaanlage einschalten", tr: "Klimayı aç", ok: false },
      { de: "Skigebiet zum Parken", tr: "Park için kayak alanı", ok: false },
      { de: "Streusalz verboten", tr: "Tuz atmak yasak", ok: false }
    ],
    exp: "İşaret kar/buz nedeniyle kayganlık riskini uyarır. Hızı azaltın, mesafeyi artırın, ani fren ve direksiyon hareketlerinden kaçının."
  },
  {
    id: 127, cat: "verkehrszeichen", img: "tiere", diff: 1,
    q: "Was warnt dieses dreieckige Schild mit dem springenden Tier?",
    qTr: "Sıçrayan hayvan figürlü bu üçgen işaret neyi uyarır?",
    answers: [
      { de: "Wildwechsel – Tiere können die Fahrbahn queren", tr: "Yabani hayvan geçişi – hayvanlar yola çıkabilir", ok: true },
      { de: "Reiterhof", tr: "Binicilik çiftliği", ok: false },
      { de: "Tierhandlung", tr: "Hayvan dükkânı", ok: false },
      { de: "Hier dürfen Hunde laufen", tr: "Burada köpekler koşabilir", ok: false }
    ],
    exp: "İşaret yabani hayvan geçişini (Wildwechsel) uyarır; özellikle alacakaranlık ve geceleyin hayvan aniden çıkabilir. Yavaşlayın ve fren yapmaya hazır olun."
  },
  {
    id: 128, cat: "verkehrszeichen", img: "baustelle", diff: 1,
    q: "Was bedeutet dieses dreieckige Schild mit der schaufelnden Figur?",
    qTr: "Kürek sallayan figürlü bu üçgen işaret ne anlama gelir?",
    answers: [
      { de: "Baustelle / Arbeiten an der Straße", tr: "Yol çalışması / inşaat", ok: true },
      { de: "Spielplatz", tr: "Oyun alanı", ok: false },
      { de: "Müllabfuhr", tr: "Çöp toplama", ok: false },
      { de: "Wanderweg", tr: "Yürüyüş parkuru", ok: false }
    ],
    exp: "İşaret ileride yol çalışması (Baustelle) olduğunu gösterir; hız sınırı düşebilir, şeritler değişebilir ve işçiler bulunabilir. Yavaşlayıp dikkatli geçin."
  },
  {
    id: 129, cat: "verkehrszeichen", img: "steinschlag", diff: 2,
    q: "Was bedeutet das Gefahrenzeichen mit fallenden Steinen?",
    qTr: "Düşen taşlar gösteren tehlike işareti ne anlama gelir?",
    answers: [
      { de: "Steinschlag möglich", tr: "Kaya/taş düşmesi olabilir", ok: true },
      { de: "Schotterweg endet", tr: "Çakıl yol biter", ok: false },
      { de: "Bergwerk", tr: "Maden ocağı", ok: false },
      { de: "Hier Steine sammeln erlaubt", tr: "Burada taş toplamak serbest", ok: false }
    ],
    exp: "İşaret yola taş/kaya düşebileceğini uyarır (genelde dağ yolları). Hızı azaltın, yolda taş olabileceğini hesaba katın ve mümkünse durmayın."
  },
  {
    id: 130, cat: "verkehrszeichen", img: "engstelle", diff: 2,
    q: "Was bedeutet dieses Gefahrenzeichen (Fahrbahn wird schmaler)?",
    qTr: "Bu tehlike işareti (yol daralıyor) ne anlama gelir?",
    answers: [
      { de: "Fahrbahnverengung voraus", tr: "İleride yol daralması", ok: true },
      { de: "Brücke gesperrt", tr: "Köprü kapalı", ok: false },
      { de: "Zwei Fahrstreifen kommen dazu", tr: "İki şerit ekleniyor", ok: false },
      { de: "Ende der Autobahn", tr: "Otoyol sonu", ok: false }
    ],
    exp: "İşaret yolun daraldığını uyarır. Hızı azaltın; gerekirse karşıdan gelene ya da sıkışan tarafa göre yol verin ve dikkatli geçin."
  },
  {
    id: 131, cat: "verkehrszeichen", img: "ampel_voraus", diff: 1,
    q: "Was kündigt dieses dreieckige Schild mit drei Lichtern an?",
    qTr: "Üç ışıklı bu üçgen işaret neyi haber verir?",
    answers: [
      { de: "Eine Lichtsignalanlage (Ampel) voraus", tr: "İleride trafik ışığı", ok: true },
      { de: "Eine Diskothek", tr: "Bir disko", ok: false },
      { de: "Stromleitung", tr: "Elektrik hattı", ok: false },
      { de: "Tankstelle", tr: "Benzin istasyonu", ok: false }
    ],
    exp: "Üç ışıklı üçgen, ileride ışıklı kavşak (Ampel) olduğunu uyarır. Yaklaşırken hızı ayarlayın ve durmaya hazır olun."
  },
  {
    id: 132, cat: "verkehrszeichen", img: "links_verboten", diff: 2,
    q: "Was ist bei diesem runden Schild (Pfeil nach links durchgestrichen) verboten?",
    qTr: "Bu yuvarlak işarette (üzeri çizili sola ok) ne yasaktır?",
    answers: [
      { de: "Linksabbiegen", tr: "Sola dönmek", ok: true },
      { de: "Geradeausfahren", tr: "Düz gitmek", ok: false },
      { de: "Rechtsabbiegen", tr: "Sağa dönmek", ok: false },
      { de: "Anhalten", tr: "Durmak", ok: false }
    ],
    exp: "Kırmızı çemberli, üzeri çizili sola ok = sola dönüş yasağıdır. Düz veya (varsa) sağa devam edebilirsiniz ama sola dönemezsiniz."
  },
  {
    id: 133, cat: "verkehrszeichen", img: "hupverbot", diff: 2,
    q: "Was bedeutet das runde Schild mit einem durchgestrichenen Horn?",
    qTr: "Üzeri çizili korna sembollü yuvarlak işaret ne anlama gelir?",
    answers: [
      { de: "Hupverbot (außer bei Gefahr)", tr: "Korna yasağı (tehlike hariç)", ok: true },
      { de: "Musik verboten", tr: "Müzik yasak", ok: false },
      { de: "Lautes Fahren erlaubt", tr: "Yüksek sesle sürmek serbest", ok: false },
      { de: "Tunnel voraus", tr: "İleride tünel", ok: false }
    ],
    exp: "Bu işaret korna çalmayı yasaklar (örn. hastane/sakin bölge). Yalnızca yakın bir tehlikeyi önlemek için korna kullanılabilir."
  },
  {
    id: 134, cat: "verkehrszeichen", img: "fahrverbot_lkw", diff: 2,
    q: "Für wen gilt dieses runde Verbotsschild mit dem LKW-Symbol?",
    qTr: "Kamyon sembollü bu yuvarlak yasak işareti kimin içindir?",
    answers: [
      { de: "Für LKW über das angegebene Gewicht – Fahrverbot", tr: "Belirtilen ağırlık üstü kamyonlar için – giriş yasak", ok: true },
      { de: "Für alle PKW", tr: "Tüm otomobiller için", ok: false },
      { de: "Für Motorräder", tr: "Motosikletler için", ok: false },
      { de: "Für Fahrräder", tr: "Bisikletler için", ok: false }
    ],
    exp: "Kamyon sembollü yasak işareti, (genelde altındaki ağırlığı aşan) kamyonların o yola girmesini yasaklar. Otomobilleri etkilemez."
  },
  {
    id: 135, cat: "verkehrszeichen", img: "radweg", diff: 1,
    q: "Was bedeutet das blaue runde Schild mit dem Fahrrad?",
    qTr: "Bisiklet sembollü mavi yuvarlak işaret ne anlama gelir?",
    answers: [
      { de: "Vorgeschriebener Radweg (für Radfahrer)", tr: "Zorunlu bisiklet yolu", ok: true },
      { de: "Fahrräder verboten", tr: "Bisiklet yasak", ok: false },
      { de: "Fahrradparkplatz", tr: "Bisiklet parkı", ok: false },
      { de: "Fahrradgeschäft", tr: "Bisiklet dükkânı", ok: false }
    ],
    exp: "Mavi yuvarlak = emir. Bisiklet sembolü, bunun bisikletliler için ayrılmış zorunlu yol (Radweg) olduğunu gösterir; araçlar buraya giremez."
  },
  {
    id: 136, cat: "verkehrszeichen", img: "sackgasse", diff: 1,
    q: "Was bedeutet dieses Schild (roter Balken auf weißem Stamm)?",
    qTr: "Bu işaret (beyaz çubuk üstünde kırmızı çizgi) ne anlama gelir?",
    answers: [
      { de: "Sackgasse – kein Durchkommen", tr: "Çıkmaz sokak – geçiş yok", ok: true },
      { de: "Vorrangstraße", tr: "Ana yol", ok: false },
      { de: "Krankenhaus", tr: "Hastane", ok: false },
      { de: "Einbahn", tr: "Tek yön", ok: false }
    ],
    exp: "İşaret yolun çıkmaz (Sackgasse) olduğunu, ileride sonlandığını gösterir. Buraya girersen geri dönmen gerekir."
  },
  {
    id: 137, cat: "verkehrszeichen", img: "ortsende", diff: 2,
    q: "Sie passieren die durchgestrichene Ortstafel. Was ändert sich meist?",
    qTr: "Üzeri çizili yerleşim levhasını (Ortsende) geçiyorsunuz. Genelde ne değişir?",
    answers: [
      { de: "Das Ortsgebiet endet – meist gilt dann 100 km/h", tr: "Yerleşim yeri biter – genelde artık 100 km/sa geçerli", ok: true },
      { de: "Es gilt jetzt 30 km/h", tr: "Artık 30 km/sa geçerli", ok: false },
      { de: "Es beginnt eine Autobahn", tr: "Otoyol başlar", ok: false },
      { de: "Hupverbot beginnt", tr: "Korna yasağı başlar", ok: false }
    ],
    exp: "Üzeri çizili Ortstafel yerleşim yerinin bittiğini gösterir; aksi bir levha yoksa şehir dışı limiti (Freiland, 100 km/sa) başlar."
  },
  {
    id: 138, cat: "verkehrszeichen", img: "fussgaengerzone", diff: 2,
    q: "Was gilt in einer Fußgängerzone für Autofahrer grundsätzlich?",
    qTr: "Yaya bölgesinde (Fußgängerzone) sürücüler için prensip olarak ne geçerlidir?",
    answers: [
      { de: "Sie ist Fußgängern vorbehalten; Kfz nur mit Ausnahme erlaubt", tr: "Yayalara ayrılmıştır; araçlar sadece istisnayla girebilir", ok: true },
      { de: "Autos haben Vorrang vor Fußgängern", tr: "Araçların yayalara önceliği vardır", ok: false },
      { de: "Man darf hier schnell durchfahren", tr: "Buradan hızlı geçilebilir", ok: false },
      { de: "Parken ist überall erlaubt", tr: "Her yerde park serbesttir", ok: false }
    ],
    exp: "Yaya bölgesi yayalar içindir. Araç girişi yalnızca izin verildiğinde (örn. teslimat saatleri) ve yürüme hızında olur; yayalar her zaman önceliklidir."
  },
  {
    id: 139, cat: "verkehrszeichen", img: "krankenhaus", diff: 1,
    q: "Was bedeutet dieses blaue Hinweisschild mit dem Kreuz/Gebäude?",
    qTr: "Haç/bina sembollü mavi bilgi işareti ne anlama gelir?",
    answers: [
      { de: "Krankenhaus in der Nähe", tr: "Yakında hastane", ok: true },
      { de: "Apotheke verboten", tr: "Eczane yasak", ok: false },
      { de: "Erste-Hilfe-Kurs", tr: "İlk yardım kursu", ok: false },
      { de: "Friedhof", tr: "Mezarlık", ok: false }
    ],
    exp: "İşaret yakında bir hastane (Krankenhaus) olduğunu bildirir; bu bölgede özellikle sessiz ve dikkatli olunması beklenir."
  },
  {
    id: 140, cat: "verkehrszeichen", img: "vorgeschrieben_links", diff: 1,
    q: "Was bedeutet das blaue runde Schild mit Pfeil nach links?",
    qTr: "Sola oklu mavi yuvarlak işaret ne anlama gelir?",
    answers: [
      { de: "Vorgeschriebene Fahrtrichtung: links", tr: "Zorunlu gidiş yönü: sola", ok: true },
      { de: "Links abbiegen verboten", tr: "Sola dönüş yasak", ok: false },
      { de: "Einbahn nach rechts", tr: "Sağa tek yön", ok: false },
      { de: "Vorrang geben", tr: "Yol ver", ok: false }
    ],
    exp: "Mavi yuvarlak + sola ok = sola gitmek zorunludur (emir işareti). Mavi 'yapmalısın', kırmızı çember 'yapamazsın' anlamı taşır."
  },
  {
    id: 141, cat: "verkehrszeichen", img: "gehweg", diff: 2,
    q: "Was bedeutet das blaue runde Schild mit der gehenden Person?",
    qTr: "Yürüyen kişi figürlü mavi yuvarlak işaret ne anlama gelir?",
    answers: [
      { de: "Gehweg – für Fußgänger bestimmt", tr: "Yaya yolu – yayalar için ayrılmış", ok: true },
      { de: "Fußgänger verboten", tr: "Yaya yasak", ok: false },
      { de: "Achtung Fußgänger (Gefahr)", tr: "Dikkat yaya (tehlike)", ok: false },
      { de: "Wanderweg endet", tr: "Yürüyüş yolu biter", ok: false }
    ],
    exp: "Mavi yuvarlak yaya figürü, bu yolun yayalar için ayrılmış 'Gehweg' olduğunu (emir) gösterir. Üçgen kırmızı kenarlı olsaydı 'dikkat yaya' uyarısı olurdu."
  },

  /* ---- ÖNCELİK ---- */
  {
    id: 142, cat: "vorrang", diff: 2,
    q: "An einer ungeregelten Kreuzung kommen von rechts und links gleichzeitig Fahrzeuge. Wer fährt zuerst?",
    qTr: "Düzenlenmemiş bir kavşağa sağdan ve soldan aynı anda araç geliyor. Önce kim geçer?",
    answers: [
      { de: "Das Fahrzeug von rechts", tr: "Sağdan gelen araç", ok: true },
      { de: "Das Fahrzeug von links", tr: "Soldan gelen araç", ok: false },
      { de: "Das schnellere Fahrzeug", tr: "Daha hızlı araç", ok: false },
      { de: "Egal, wer zuerst losfährt", tr: "Fark etmez, ilk kalkan", ok: false }
    ],
    exp: "İşaret/ışık yoksa 'Rechtsregel' (sağdan gelen önceliklidir) geçerlidir. Soldaki, sağdakine yol verir."
  },
  {
    id: 143, cat: "vorrang", img: "stop", diff: 2,
    q: "Beim STOP-Schild ist keine andere Verkehr zu sehen. Müssen Sie trotzdem anhalten?",
    qTr: "STOP işaretinde başka araç görünmüyor. Yine de durmak zorunda mısınız?",
    answers: [
      { de: "Ja, vollständig anhalten ist Pflicht", tr: "Evet, tam durmak zorunludur", ok: true },
      { de: "Nein, nur wenn Verkehr kommt", tr: "Hayır, sadece araç gelirse", ok: false },
      { de: "Nein, langsam rollen reicht", tr: "Hayır, yavaşça süzülmek yeter", ok: false },
      { de: "Nur nachts anhalten", tr: "Sadece gece durmak", ok: false }
    ],
    exp: "STOP işaretinde trafik olsun olmasın aracı TAM durdurmak yasal zorunluluktur. 'Yavaşça süzülmek' (rolling stop) kuralı ihlal eder."
  },
  {
    id: 144, cat: "vorrang", diff: 3,
    q: "Sie wollen aus einer Grundstücksausfahrt (Hofeinfahrt) auf die Straße fahren. Was gilt?",
    qTr: "Bir arsa/garaj çıkışından yola çıkmak istiyorsunuz. Ne geçerlidir?",
    answers: [
      { de: "Ich muss dem gesamten Straßenverkehr Vorrang geben", tr: "Yoldaki tüm trafiğe yol vermek zorundayım", ok: true },
      { de: "Ich habe Vorrang, weil ich von rechts komme", tr: "Sağdan geldiğim için önceliğim var", ok: false },
      { de: "Fußgänger muss ich nicht beachten", tr: "Yayaları dikkate almam gerekmez", ok: false },
      { de: "Ich darf zügig herausfahren", tr: "Hızlıca çıkabilirim", ok: false }
    ],
    exp: "Arsa/garaj çıkışından, kaldırımdan veya tarladan yola çıkarken yoldaki TÜM trafiğe (araçlar ve yayalar dâhil) yol vermek zorundasınız. Rechtsregel burada işlemez."
  },
  {
    id: 145, cat: "vorrang", diff: 2,
    q: "Eine grüne Ampel und gleichzeitig ein Polizist, der Ihnen das Halten signalisiert. Was gilt?",
    qTr: "Yeşil ışık var ama trafik polisi size 'dur' işareti veriyor. Ne geçerlidir?",
    answers: [
      { de: "Die Anweisung des Polizisten – sie geht der Ampel vor", tr: "Polisin işareti – ışıktan önceliklidir", ok: true },
      { de: "Die grüne Ampel, ich fahre", tr: "Yeşil ışık, geçerim", ok: false },
      { de: "Ich entscheide selbst", tr: "Kendim karar veririm", ok: false },
      { de: "Ich hupe und fahre", tr: "Korna çalıp geçerim", ok: false }
    ],
    exp: "Öncelik sırası: trafik polisinin işaretleri > ışıklar > işaretler > genel kurallar. Polis dur diyorsa, ışık yeşil olsa bile durursunuz."
  },
  {
    id: 146, cat: "vorrang", img: "vorrang_geben", diff: 2,
    q: "Beim 'Vorrang geben'-Schild – müssen Sie immer anhalten?",
    qTr: "'Yol ver' işaretinde her zaman durmak zorunda mısınız?",
    answers: [
      { de: "Nein, nur wenn nötig – aber ich muss Vorrang gewähren", tr: "Hayır, sadece gerekirse – ama yol vermek zorundayım", ok: true },
      { de: "Ja, immer vollständig anhalten", tr: "Evet, her zaman tam durmak", ok: false },
      { de: "Nein, ich habe Vorrang", tr: "Hayır, önceliğim var", ok: false },
      { de: "Nur hupen", tr: "Sadece korna çalmak", ok: false }
    ],
    exp: "'Vorrang geben' (ters üçgen) durmayı şart koşmaz; yol boşsa yavaşlayıp geçebilirsiniz. Ancak gelen trafik varsa yol vermek (gerekirse durmak) zorunludur. STOP'tan farkı budur."
  },
  {
    id: 147, cat: "vorrang", diff: 2,
    q: "Sie fahren in einen Kreisverkehr ein. Müssen Sie beim Einfahren blinken?",
    qTr: "Bir dönel kavşağa giriyorsunuz. Girerken sinyal vermeniz gerekir mi?",
    answers: [
      { de: "Beim Einfahren nicht; beim Verlassen rechts blinken", tr: "Girerken hayır; çıkarken sağa sinyal", ok: true },
      { de: "Beim Einfahren immer links blinken", tr: "Girerken her zaman sola sinyal", ok: false },
      { de: "Gar nicht blinken", tr: "Hiç sinyal vermemek", ok: false },
      { de: "Nur hupen", tr: "Sadece korna", ok: false }
    ],
    exp: "Dönel kavşakta kural olarak girerken sinyal verilmez; çıkacağınız çıkıştan hemen önce sağa sinyal verilir. İçeridekilere her zaman yol verirsiniz."
  },

  /* ---- HIZ ---- */
  {
    id: 148, cat: "geschwindigkeit", diff: 2,
    q: "Welche Geschwindigkeit gilt für einen PKW mit Anhänger meist auf der Autobahn?",
    qTr: "Römork çeken bir otomobil için otoyolda genelde hangi hız geçerlidir?",
    answers: [
      { de: "Meist niedriger als 130 (oft 100 km/h)", tr: "Genelde 130'dan düşük (çoğunlukla 100 km/sa)", ok: true },
      { de: "Immer 130 km/h", tr: "Her zaman 130 km/sa", ok: false },
      { de: "160 km/h", tr: "160 km/sa", ok: false },
      { de: "Keine Begrenzung", tr: "Sınırsız", ok: false }
    ],
    exp: "Römork/karavan çeken araçlar daha ağır ve uzun olduğundan hız sınırları daha düşüktür (çoğunlukla 100 km/sa veya römorkun cinsine göre daha az). Genel 130 sadece römorksuz PKW içindir."
  },
  {
    id: 149, cat: "geschwindigkeit", img: "tempo30", diff: 2,
    q: "In einer 'Tempo-30-Zone' – worauf müssen Sie besonders achten?",
    qTr: "Bir '30 bölgesinde' (Tempo-30-Zone) özellikle neye dikkat etmelisiniz?",
    answers: [
      { de: "Auf Fußgänger und spielende Kinder, niedrige Geschwindigkeit", tr: "Yayalara ve oynayan çocuklara; düşük hıza", ok: true },
      { de: "Oft gilt 'rechts vor links' an Kreuzungen", tr: "Kavşaklarda çoğunlukla 'sağdan gelen öncelikli'dir", ok: true },
      { de: "Man darf trotzdem 50 fahren", tr: "Yine de 50 gidilebilir", ok: false },
      { de: "Hupen ist Pflicht", tr: "Korna zorunludur", ok: false }
    ],
    exp: "30 bölgeleri yerleşim/konut alanlarıdır; yaya ve çocuk riski yüksektir, hız 30'u aşamaz ve kavşaklarda genelde sağdan gelen önceliklidir. Birden fazla doğru şık vardır."
  },
  {
    id: 150, cat: "geschwindigkeit", diff: 2,
    q: "Was versteht man unter dem 'Reaktionsweg'?",
    qTr: "'Tepki yolu' (Reaktionsweg) ne demektir?",
    answers: [
      { de: "Die Strecke vom Erkennen der Gefahr bis zum Beginn des Bremsens", tr: "Tehlikeyi fark etmekten frene basmaya kadar gidilen yol", ok: true },
      { de: "Die Strecke nach dem vollständigen Stehenbleiben", tr: "Tamamen durduktan sonraki yol", ok: false },
      { de: "Die Strecke, die das Auto rückwärts rollt", tr: "Aracın geri kaydığı yol", ok: false },
      { de: "Die Länge des Fahrzeugs", tr: "Aracın uzunluğu", ok: false }
    ],
    exp: "Tepki yolu, tehlikeyi gördüğünüz an ile fren pedalına bastığınız an arasında aracın aldığı yoldur. Toplam durma mesafesi = tepki yolu + fren yolu. Yorgunluk/alkol tepki yolunu uzatır."
  },
  {
    id: 151, cat: "geschwindigkeit", diff: 1,
    q: "Vor einer Schule oder einem Kindergarten – wie sollten Sie fahren?",
    qTr: "Bir okul veya anaokulu önünde nasıl sürmelisiniz?",
    answers: [
      { de: "Besonders langsam und bremsbereit", tr: "Özellikle yavaş ve fren yapmaya hazır", ok: true },
      { de: "Schnell, um den Bereich rasch zu verlassen", tr: "Bölgeyi çabuk geçmek için hızlı", ok: false },
      { de: "Wie immer, kein Unterschied", tr: "Her zamanki gibi, fark yok", ok: false },
      { de: "Mit Dauerhupen", tr: "Sürekli korna çalarak", ok: false }
    ],
    exp: "Okul/anaokulu çevresinde çocuklar öngörülemez davranır; yavaşlayın, fren yapmaya hazır olun, sıklıkla hız sınırı da düşüktür."
  },
  {
    id: 152, cat: "geschwindigkeit", diff: 3,
    q: "Warum ist überhöhte Geschwindigkeit eine der häufigsten Unfallursachen?",
    qTr: "Aşırı hız neden en sık kaza nedenlerinden biridir?",
    answers: [
      { de: "Längerer Anhalteweg und weniger Reaktionszeit", tr: "Daha uzun durma mesafesi ve daha az tepki süresi", ok: true },
      { de: "Schwerere Unfallfolgen durch höhere Aufprallenergie", tr: "Yüksek çarpma enerjisiyle daha ağır sonuçlar", ok: true },
      { de: "Man sieht in Kurven schlechter und bricht eher aus", tr: "Virajda görüş ve tutuş azalır, savrulma artar", ok: true },
      { de: "Schnelles Fahren ist immer sicherer", tr: "Hızlı sürmek her zaman daha güvenlidir", ok: false }
    ],
    exp: "Yüksek hız durma mesafesini uzatır, tepki için zaman bırakmaz, çarpma şiddetini ve virajlarda savrulma riskini artırır. Bu yüzden en ölümcül kaza nedenlerindendir. Birden fazla doğru şık vardır."
  },

  /* ---- ALKOL ---- */
  {
    id: 153, cat: "alkohol", diff: 2,
    q: "Sie fühlen sich am Morgen nach einer durchzechten Nacht 'wieder fit'. Was gilt?",
    qTr: "Çok içtiğiniz bir gecenin sabahında kendinizi 'yeniden formda' hissediyorsunuz. Ne geçerlidir?",
    answers: [
      { de: "Es kann noch Restalkohol im Blut sein – im Zweifel nicht fahren", tr: "Kanda hâlâ kalıntı alkol olabilir – şüphede sürme", ok: true },
      { de: "Nach dem Schlafen ist man immer nüchtern", tr: "Uyuduktan sonra herkes ayıktır", ok: false },
      { de: "Ein Frühstück baut den Alkohol ab", tr: "Kahvaltı alkolü atar", ok: false },
      { de: "Morgens gilt keine Promillegrenze", tr: "Sabahları promil sınırı geçerli değildir", ok: false }
    ],
    exp: "Alkol vücuttan yavaş atılır; ertesi sabah hâlâ sınır üstünde 'kalıntı alkol' (Restalkohol) olabilir. Kendinizi iyi hissetmeniz ayık olduğunuz anlamına gelmez."
  },
  {
    id: 154, cat: "alkohol", diff: 2,
    q: "Sie sind Beifahrer und der Fahrer ist offensichtlich betrunken. Wie verhalten Sie sich verantwortungsvoll?",
    qTr: "Yolcusunuz ve sürücü belli ki sarhoş. Sorumlu davranış nedir?",
    answers: [
      { de: "Den Fahrer vom Fahren abhalten / Alternative organisieren", tr: "Sürücüyü direksiyondan alıkoymak / alternatif bulmak", ok: true },
      { de: "Einsteigen und hoffen, dass es gutgeht", tr: "Binip iyi gitmesini ummak", ok: false },
      { de: "Ihn anfeuern, schneller zu fahren", tr: "Daha hızlı sürmesi için teşvik etmek", ok: false },
      { de: "Egal, mich betrifft es nicht", tr: "Fark etmez, beni ilgilendirmez", ok: false }
    ],
    exp: "Sarhoş sürücüyle yolculuk hayati tehlikedir. Sorumlu davranış sürücüyü engellemek; taksi, toplu taşıma veya ayık bir sürücü ayarlamaktır."
  },
  {
    id: 155, cat: "alkohol", diff: 2,
    q: "Welche Wirkung hat schon eine 'geringe' Menge Alkohol?",
    qTr: "'Az' miktarda alkol bile hangi etkiyi yapar?",
    answers: [
      { de: "Erste Beeinträchtigung von Reaktion und Konzentration", tr: "Tepki ve dikkatte ilk bozulma", ok: true },
      { de: "Erhöhte Risikobereitschaft", tr: "Risk almaya daha yatkınlık", ok: true },
      { de: "Verbessertes Sehvermögen", tr: "Görmenin iyileşmesi", ok: false },
      { de: "Schnellere Reaktion", tr: "Daha hızlı tepki", ok: false }
    ],
    exp: "Düşük promilde bile tepki ve dikkat azalır, risk alma eğilimi artar. Alkolün sürüşe hiçbir olumlu etkisi yoktur. Birden fazla doğru şık vardır."
  },
  {
    id: 156, cat: "alkohol", diff: 1,
    q: "Wer fährt am sichersten nach einer Feier mit Alkohol?",
    qTr: "Alkollü bir kutlamadan sonra en güvenli kim sürer?",
    answers: [
      { de: "Eine nüchterne Person ohne Alkohol", tr: "Hiç alkol almamış ayık biri", ok: true },
      { de: "Wer nur Bier statt Schnaps getrunken hat", tr: "Sadece bira içen (rakı yerine)", ok: false },
      { de: "Wer sich am wenigsten betrunken fühlt", tr: "Kendini en az sarhoş hisseden", ok: false },
      { de: "Der erfahrenste Fahrer, auch betrunken", tr: "En deneyimli sürücü, sarhoş olsa bile", ok: false }
    ],
    exp: "İçki türü ya da 'kendini nasıl hissettiğin' fark etmez; güvenli olan tek seçenek tamamen ayık (alkolsüz) bir sürücüdür."
  },

  /* ---- SOLLAMA ---- */
  {
    id: 157, cat: "ueberholen", diff: 2,
    q: "Welcher Abstand ist beim Überholen eines Radfahrers wichtig?",
    qTr: "Bir bisikletliyi sollarken hangi mesafe önemlidir?",
    answers: [
      { de: "Ein ausreichend großer Seitenabstand", tr: "Yeterince geniş bir yan mesafe", ok: true },
      { de: "Möglichst eng vorbeifahren spart Zeit", tr: "Mümkün olduğunca dibinden geçmek zaman kazandırır", ok: false },
      { de: "Abstand ist egal", tr: "Mesafe önemsizdir", ok: false },
      { de: "Hupen ersetzt den Abstand", tr: "Korna mesafenin yerini tutar", ok: false }
    ],
    exp: "Bisikletliyi sollarken yeterli yan mesafe (dengesini kaybedebilir, rüzgârdan etkilenebilir) bırakmak şarttır. Yer yoksa beklemek gerekir; dibinden geçmek çok tehlikelidir."
  },
  {
    id: 158, cat: "ueberholen", diff: 3,
    q: "Sie haben einen Überholvorgang begonnen, sehen aber Gegenverkehr näher kommen als gedacht. Was tun Sie?",
    qTr: "Sollamaya başladınız ama karşıdan gelen aracın sandığınızdan yakın olduğunu görüyorsunuz. Ne yaparsınız?",
    answers: [
      { de: "Überholen abbrechen und sich wieder einordnen, wenn noch möglich", tr: "Mümkünse sollamayı iptal edip şeride geri dönmek", ok: true },
      { de: "Auf jeden Fall durchziehen", tr: "Ne olursa olsun tamamlamak", ok: false },
      { de: "Stehen bleiben auf der Gegenfahrbahn", tr: "Karşı şeritte durmak", ok: false },
      { de: "Den Gegenverkehr zum Ausweichen zwingen", tr: "Karşıdan geleni kaçmaya zorlamak", ok: false }
    ],
    exp: "Sollama güvenli tamamlanamayacaksa, en doğru ve güvenli davranış mümkünse manevrayı iptal edip kendi şeridinize geri dönmektir. 'Yetişirim' diye zorlamak kafa kafaya çarpışma riskidir."
  },
  {
    id: 159, cat: "ueberholen", img: "ueberholverbot", diff: 2,
    q: "Gilt das Überholverbot auch für das Überholen von Fahrrädern und Mopeds?",
    qTr: "Sollama yasağı bisiklet ve mopedleri sollamak için de geçerli midir?",
    answers: [
      { de: "Einspurige Fahrzeuge (z. B. Fahrräder) dürfen meist überholt werden", tr: "Tek izli araçlar (örn. bisiklet) genelde sollanabilir", ok: true },
      { de: "Nein, man darf gar nichts überholen", tr: "Hayır, hiçbir şey sollanamaz", ok: false },
      { de: "Auch LKW dürfen überholt werden", tr: "Kamyonlar da sollanabilir", ok: false },
      { de: "Das Verbot gilt nie für mich", tr: "Yasak benim için hiç geçerli değildir", ok: false }
    ],
    exp: "Sollama yasağı çok izli araçlar (otomobil, kamyon) içindir. Bisiklet/moped gibi tek izli araçlar, güvenli ise genellikle sollanabilir. Yine de görüş ve mesafe şarttır."
  },
  {
    id: 160, cat: "ueberholen", diff: 2,
    q: "Wann ist Überholen besonders gefährlich und meist verboten?",
    qTr: "Sollama özellikle ne zaman tehlikeli ve çoğunlukla yasaktır?",
    answers: [
      { de: "Vor Kuppen und in unübersichtlichen Kurven", tr: "Tepe başlarında ve görüşü kapalı virajlarda", ok: true },
      { de: "Bei Bahnübergängen und Kreuzungen", tr: "Hemzemin geçit ve kavşaklarda", ok: true },
      { de: "Auf langen, geraden, gut einsehbaren Strecken", tr: "Uzun, düz ve görüşün açık olduğu yollarda", ok: false },
      { de: "Wenn der Vordermann sehr langsam ist", tr: "Öndeki çok yavaşsa (her koşulda)", ok: false }
    ],
    exp: "Görüşün kapalı olduğu (tepe, viraj), kavşak ve hemzemin geçit gibi yerlerde sollama yasaktır. Düz ve açık yolda güvenli mesafe varsa sollama yapılabilir."
  },

  /* ---- PARK ---- */
  {
    id: 161, cat: "parken", diff: 2,
    q: "Was bedeutet 'Halten' im Unterschied zu 'Parken'?",
    qTr: "'Halten' (durma) ile 'Parken' (park) arasındaki fark nedir?",
    answers: [
      { de: "Halten ist ein kurzes, gewolltes Anhalten zum Ein-/Aussteigen oder Be-/Entladen", tr: "Halten, inip binmek veya yük almak için kısa, istemli duruştur", ok: true },
      { de: "Parken ist längeres Abstellen des Fahrzeugs", tr: "Parken, aracı daha uzun süre bırakmaktır", ok: true },
      { de: "Beide bedeuten genau dasselbe", tr: "İkisi tamamen aynı şeydir", ok: false },
      { de: "Halten ist immer verboten", tr: "Halten her zaman yasaktır", ok: false }
    ],
    exp: "'Halten' kısa, amaçlı bir duruştur (yolcu indir-bindir, yük). 'Parken' aracı daha uzun bırakmaktır. Bazı yerlerde park yasak ama kısa durma serbesttir; bazılarında ikisi de yasaktır."
  },
  {
    id: 162, cat: "parken", diff: 2,
    q: "Dürfen Sie auf einem Behindertenparkplatz ohne Ausweis parken?",
    qTr: "Engelli park yerine, izin belgeniz olmadan park edebilir misiniz?",
    answers: [
      { de: "Nein, das ist nicht erlaubt", tr: "Hayır, izinli değildir", ok: true },
      { de: "Ja, wenn nur kurz", tr: "Evet, sadece kısa süreliyse", ok: false },
      { de: "Ja, nachts immer", tr: "Evet, geceleri her zaman", ok: false },
      { de: "Ja, wenn kein anderer Platz frei ist", tr: "Evet, başka boş yer yoksa", ok: false }
    ],
    exp: "Engelli park yerleri yalnızca geçerli engelli kartı olanlar içindir. Kısa süre bile olsa izinsiz park etmek yasak ve cezalıdır (araç çekilebilir)."
  },
  {
    id: 163, cat: "parken", img: "halten_verboten", diff: 2,
    q: "An einer Bushaltestelle – was gilt meist fürs Halten und Parken?",
    qTr: "Bir otobüs durağında durma/park için genelde ne geçerlidir?",
    answers: [
      { de: "Im Bereich der Haltestelle ist Halten/Parken eingeschränkt oder verboten", tr: "Durak bölgesinde durma/park kısıtlı veya yasaktır", ok: true },
      { de: "Man darf dort beliebig parken", tr: "Orada istendiği gibi park edilebilir", ok: false },
      { de: "Nur Taxis dürfen halten, sonst jeder", tr: "Sadece taksiler durur, sonra herkes", ok: false },
      { de: "Parken ist dort immer erlaubt", tr: "Orada park her zaman serbesttir", ok: false }
    ],
    exp: "Otobüs/tramvay durağı bölgesinde durma ve park kısıtlanır veya yasaklanır; çünkü toplu taşıma araçlarının yanaşması ve yolcuların inip binmesi engellenmemelidir."
  },
  {
    id: 164, cat: "parken", diff: 3,
    q: "Sie parken am rechten Fahrbahnrand in einer Einbahnstraße. Was ist möglich?",
    qTr: "Tek yönlü bir yolda sağ kenara park ediyorsunuz. Ne mümkündür?",
    answers: [
      { de: "In Einbahnstraßen ist meist auch das Parken am linken Rand erlaubt", tr: "Tek yönlü yolda genelde sol kenara da park serbesttir", ok: true },
      { de: "Parken ist in Einbahnen immer verboten", tr: "Tek yönlüde park her zaman yasaktır", ok: false },
      { de: "Man muss immer schräg parken", tr: "Her zaman çapraz park edilmeli", ok: false },
      { de: "Nur auf dem Gehsteig parken", tr: "Sadece kaldırıma park", ok: false }
    ],
    exp: "Tek yönlü yolda trafik tek yönde aktığı için, aksi belirtilmedikçe hem sağ hem sol kenara park edilebilir. Yine de görüşü kapatan ve yasak yerlere park edilmez."
  },

  /* ---- OTOYOL ---- */
  {
    id: 165, cat: "autobahn", diff: 2,
    q: "Wie verhalten Sie sich beim Auffahren, wenn der Beschleunigungsstreifen endet und keine Lücke da ist?",
    qTr: "Otoyola katılırken hızlanma şeridi bitiyor ve uygun boşluk yoksa nasıl davranırsınız?",
    answers: [
      { de: "Geschwindigkeit anpassen und die nächste sichere Lücke nutzen", tr: "Hızı uydurup bir sonraki güvenli boşluğu kullanmak", ok: true },
      { de: "Den fließenden Verkehr nicht zum Bremsen zwingen", tr: "Akan trafiği fren yapmaya zorlamamak", ok: true },
      { de: "Am Streifenende abrupt stehen bleiben", tr: "Şerit sonunda aniden durmak", ok: false },
      { de: "Blind in den Verkehr ziehen", tr: "Bakmadan trafiğe dalmak", ok: false }
    ],
    exp: "Hızınızı akan trafiğe uydurup uygun boşluğa yumuşakça girin. Şerit sonunda durmak çok tehlikelidir; ama akan trafiğin de güvenliğini bozmamak için zorla dalmak da yanlıştır. Birden fazla doğru şık vardır."
  },
  {
    id: 166, cat: "autobahn", diff: 1,
    q: "Dürfen Fußgänger oder Radfahrer auf die Autobahn?",
    qTr: "Yayalar veya bisikletliler otoyola girebilir mi?",
    answers: [
      { de: "Nein, das ist verboten", tr: "Hayır, yasaktır", ok: true },
      { de: "Ja, am Pannenstreifen", tr: "Evet, emniyet şeridinde", ok: false },
      { de: "Ja, nachts", tr: "Evet, geceleri", ok: false },
      { de: "Ja, mit Warnweste", tr: "Evet, reflektörlü yelekle", ok: false }
    ],
    exp: "Otoyol yalnızca belirli hızlara ulaşabilen motorlu araçlar içindir. Yaya, bisiklet, moped vb. otoyola giremez; bu hem yasaktır hem ölümcül tehlikedir."
  },
  {
    id: 167, cat: "autobahn", diff: 2,
    q: "Auf der Autobahn fahren Sie auf dem mittleren von drei Streifen. Wann fahren Sie wieder nach rechts?",
    qTr: "Üç şeritli otoyolda orta şeritte gidiyorsunuz. Ne zaman tekrar sağa geçersiniz?",
    answers: [
      { de: "Sobald rechts ausreichend Platz ist (Rechtsfahrgebot)", tr: "Sağda yeterli yer açılır açılmaz (sağ şeride yatkınlık kuralı)", ok: true },
      { de: "Nie, die Mitte ist am bequemsten", tr: "Asla, orta en rahatı", ok: false },
      { de: "Erst wenn die Polizei es sagt", tr: "Sadece polis söyleyince", ok: false },
      { de: "Nur an der Ausfahrt", tr: "Sadece çıkışta", ok: false }
    ],
    exp: "Avusturya'da 'Rechtsfahrgebot' (mümkün olduğunca sağda gitme) geçerlidir. Sollama bittiyse ve sağ şerit boşsa sağa dönülür; sol/orta şeritleri gereksiz işgal etmek yasaktır."
  },
  {
    id: 168, cat: "autobahn", diff: 3,
    q: "Welche Aussagen zur Rettungsgasse sind richtig?",
    qTr: "Kurtarma koridoru (Rettungsgasse) hakkında hangi ifadeler doğrudur?",
    answers: [
      { de: "Sie ist bei Stau auf Autobahn/Autostraße zu bilden", tr: "Otoyol/hızlı yolda tıkanmada oluşturulur", ok: true },
      { de: "Sie wird sofort gebildet, nicht erst wenn Einsatzfahrzeuge kommen", tr: "Acil araçlar gelince değil, hemen oluşturulur", ok: true },
      { de: "Sie darf von normalen Fahrzeugen zum Vordrängen genutzt werden", tr: "Normal araçlar öne geçmek için kullanabilir", ok: false },
      { de: "Sie ist nur eine Empfehlung", tr: "Sadece bir tavsiyedir", ok: false }
    ],
    exp: "Rettungsgasse, trafik durur durmaz zorunlu olarak oluşturulur ve yalnızca acil/kurtarma araçları içindir. Onu kullanarak öne geçmek ağır biçimde cezalandırılır. Birden fazla doğru şık vardır."
  },
  {
    id: 169, cat: "autobahn", diff: 2,
    q: "Was tun Sie, wenn Sie auf der Autobahn eine Ausfahrt verpasst haben?",
    qTr: "Otoyolda bir çıkışı kaçırdıysanız ne yaparsınız?",
    answers: [
      { de: "Weiterfahren bis zur nächsten Ausfahrt", tr: "Bir sonraki çıkışa kadar devam etmek", ok: true },
      { de: "Rückwärtsfahren zur Ausfahrt", tr: "Çıkışa kadar geri gitmek", ok: false },
      { de: "Wenden und zurückfahren", tr: "U dönüşü yapıp geri dönmek", ok: false },
      { de: "Auf dem Pannenstreifen zurücksetzen", tr: "Emniyet şeridinden geri gitmek", ok: false }
    ],
    exp: "Çıkışı kaçırırsan asla geri gitmez veya U dönüşü yapmazsın (otoyolda ölümcül ve yasak). Bir sonraki çıkışa kadar devam edip oradan dönersin."
  },

  /* ---- ARAÇ TEKNİĞİ ---- */
  {
    id: 170, cat: "technik", diff: 2,
    q: "Eine gelbe/orange Warnleuchte im Cockpit – was bedeutet sie meist?",
    qTr: "Gösterge panelinde sarı/turuncu uyarı lambası – genelde ne anlama gelir?",
    answers: [
      { de: "Ein Hinweis/Problem, das man bald prüfen lassen sollte", tr: "Yakında kontrol ettirilmesi gereken bir uyarı/sorun", ok: true },
      { de: "Sofortige Lebensgefahr, Motor explodiert", tr: "Anında ölüm tehlikesi, motor patlar", ok: false },
      { de: "Alles bestens, kann ignoriert werden für immer", tr: "Her şey yolunda, sonsuza dek yok sayılır", ok: false },
      { de: "Die Hupe ist defekt", tr: "Korna bozuk", ok: false }
    ],
    exp: "Sarı/turuncu lamba 'dikkat, yakında kontrol et' anlamı taşır (genelde acil değil ama ihmal edilmemeli). Kırmızı lamba ise ciddi/acil sorundur; hemen güvenli yerde durup kontrol edilmeli."
  },
  {
    id: 171, cat: "technik", diff: 2,
    q: "Warum sind abgefahrene Bremsen oder alte Bremsflüssigkeit gefährlich?",
    qTr: "Aşınmış frenler veya eski fren hidroliği neden tehlikelidir?",
    answers: [
      { de: "Der Bremsweg verlängert sich, Bremswirkung lässt nach", tr: "Fren mesafesi uzar, fren etkisi azalır", ok: true },
      { de: "Die Bremsen können im Ernstfall versagen", tr: "Ciddi durumda frenler boşa gidebilir", ok: true },
      { de: "Das verbessert die Sicherheit", tr: "Güvenliği artırır", ok: false },
      { de: "Es hat keinen Einfluss", tr: "Hiç etkisi yoktur", ok: false }
    ],
    exp: "Aşınmış balatalar/diskler ve eski/kaynamış fren hidroliği fren gücünü düşürür, mesafeyi uzatır ve frenin boşalmasına yol açabilir. Düzenli bakım hayati önemdedir. Birden fazla doğru şık vardır."
  },
  {
    id: 172, cat: "technik", diff: 1,
    q: "Wie oft sollten Sie Reifendruck und Reifenzustand kontrollieren?",
    qTr: "Lastik basıncını ve durumunu ne sıklıkta kontrol etmelisiniz?",
    answers: [
      { de: "Regelmäßig, besonders vor langen Fahrten", tr: "Düzenli olarak, özellikle uzun yolculuk öncesi", ok: true },
      { de: "Nur einmal beim Kauf des Autos", tr: "Sadece araç alırken bir kez", ok: false },
      { de: "Nie, das macht sich von selbst", tr: "Asla, kendiliğinden olur", ok: false },
      { de: "Nur wenn der Reifen platt ist", tr: "Sadece lastik patlayınca", ok: false }
    ],
    exp: "Lastik basıncı ve dişi düzenli (örn. ayda bir ve uzun yol öncesi, lastik soğukken) kontrol edilmelidir. Yanlış basınç güvenliği, yakıtı ve lastik ömrünü etkiler."
  },
  {
    id: 173, cat: "technik", diff: 2,
    q: "Was sollten Sie tun, wenn die Scheiben von innen beschlagen?",
    qTr: "Camlar içeriden buğulanırsa ne yapmalısınız?",
    answers: [
      { de: "Lüftung/Klimaanlage und Defroster nutzen, für klare Sicht sorgen", tr: "Havalandırma/klima ve buğu çözücüyü kullanıp net görüş sağlamak", ok: true },
      { de: "Mit der Hand ein kleines Loch wischen und weiterfahren", tr: "Elle küçük bir delik açıp devam etmek", ok: false },
      { de: "Beschlagene Scheiben sind kein Problem", tr: "Buğulu cam sorun değildir", ok: false },
      { de: "Schneller fahren, dann verschwindet es", tr: "Hızlı gitmek, sonra geçer", ok: false }
    ],
    exp: "Buğulu cam görüşü ciddi azaltır. Havalandırma/klima ve buğu çözücüyle camları tamamen temizleyin; küçük bir delikle sürmek yetersiz ve tehlikelidir."
  },

  /* ---- ÇEVRE ---- */
  {
    id: 174, cat: "umwelt", diff: 2,
    q: "Wie wirkt sich aggressives Fahren (starkes Beschleunigen/Bremsen) aus?",
    qTr: "Agresif sürüş (sert hızlanma/frenleme) nasıl bir etki yapar?",
    answers: [
      { de: "Höherer Verbrauch und mehr Schadstoffe", tr: "Daha yüksek tüketim ve daha çok kirletici", ok: true },
      { de: "Mehr Verschleiß an Bremsen und Reifen", tr: "Fren ve lastiklerde daha çok aşınma", ok: true },
      { de: "Es ist umweltfreundlicher", tr: "Daha çevre dostudur", ok: false },
      { de: "Es spart immer Zeit ohne Nachteile", tr: "Dezavantajsız her zaman zaman kazandırır", ok: false }
    ],
    exp: "Sert hızlanma/frenleme yakıtı ve emisyonu artırır, fren-lastik aşınmasını hızlandırır ve kaza riskini büyütür. Yumuşak, öngörülü sürüş hem çevreci hem ekonomiktir. Birden fazla doğru şık vardır."
  },
  {
    id: 175, cat: "umwelt", diff: 1,
    q: "Was ist bei kurzen Strecken (Kurzstrecken) aus Umweltsicht problematisch?",
    qTr: "Çevre açısından kısa mesafelerde (Kurzstrecke) sorun nedir?",
    answers: [
      { de: "Der kalte Motor verbraucht viel und stößt mehr Schadstoffe aus", tr: "Soğuk motor çok yakar ve daha fazla kirletici salar", ok: true },
      { de: "Kurzstrecken sind immer am umweltfreundlichsten", tr: "Kısa mesafeler her zaman en çevrecidir", ok: false },
      { de: "Der Motor wird zu schnell zu heiß", tr: "Motor çok çabuk aşırı ısınır", ok: false },
      { de: "Es spart Reifen", tr: "Lastik tasarrufu sağlar", ok: false }
    ],
    exp: "Kısa mesafelerde motor ısınamadan yolculuk biter; soğuk motor en çok yakıt ve emisyon ürettiği için kısa yollar oransal olarak çevreye en zararlısıdır. Mümkünse yürüyün/bisiklet/toplu taşıma kullanın."
  },
  {
    id: 176, cat: "umwelt", diff: 2,
    q: "Welche Maßnahme reduziert Lärm und Abgase im Wohngebiet?",
    qTr: "Konut bölgesinde gürültü ve egzozu hangi davranış azaltır?",
    answers: [
      { de: "Ruhig fahren, niedrige Drehzahl, kein unnötiges Gasgeben", tr: "Sakin sürmek, düşük devir, gereksiz gaz vermemek", ok: true },
      { de: "Motor lange im Stand laufen lassen", tr: "Motoru uzun süre yerinde çalıştırmak", ok: false },
      { de: "Nachts laut beschleunigen", tr: "Gece sesli şekilde hızlanmak", ok: false },
      { de: "Ständig hupen", tr: "Sürekli korna çalmak", ok: false }
    ],
    exp: "Konut bölgelerinde sakin, düşük devirli sürüş; gereksiz gaz, rölantide bekleme ve korna kullanımından kaçınmak hem gürültüyü hem emisyonu azaltır."
  },
  {
    id: 177, cat: "umwelt", diff: 2,
    q: "Was ist 'vorausschauendes Fahren' und warum spart es?",
    qTr: "'Öngörülü sürüş' (vorausschauendes Fahren) nedir ve neden tasarruf sağlar?",
    answers: [
      { de: "Früh Gefahren/Stopps erkennen und sanft reagieren – weniger Bremsen/Gas", tr: "Tehlike/duruşları erken görüp yumuşak tepki vermek – daha az fren/gaz", ok: true },
      { de: "So spät wie möglich bremsen", tr: "Mümkün olduğunca geç fren yapmak", ok: false },
      { de: "Immer mit Vollgas zur nächsten Ampel", tr: "Bir sonraki ışığa tam gazla gitmek", ok: false },
      { de: "Dicht auffahren, um Zeit zu sparen", tr: "Zaman kazanmak için dibine girmek", ok: false }
    ],
    exp: "Öngörülü sürüş, ileriyi okuyup (kırmızı ışık, yavaşlayan trafik) erkenden gazı bırakıp motor freniyle yumuşamaktır. Gereksiz hızlanma/sert frenden kaçınır; yakıt, fren ve emisyon tasarrufu sağlar."
  },

  /* ---- DAVRANIŞ ---- */
  {
    id: 178, cat: "verhalten", diff: 2,
    q: "Bei Dunkelheit und Gegenverkehr – wie verwenden Sie das Licht?",
    qTr: "Karanlıkta karşıdan araç gelirken farı nasıl kullanırsınız?",
    answers: [
      { de: "Auf Abblendlicht umschalten, um nicht zu blenden", tr: "Göz almamak için kısa fara geçmek", ok: true },
      { de: "Fernlicht anlassen", tr: "Uzun farı açık tutmak", ok: false },
      { de: "Ganz ohne Licht fahren", tr: "Hiç farsız sürmek", ok: false },
      { de: "Warnblinker einschalten", tr: "Dörtlüleri yakmak", ok: false }
    ],
    exp: "Karşıdan araç gelirken (veya öndekine yakınken) uzun far göz alır ve kazaya yol açar; kısa fara (Abblendlicht) geçilir. Yol tekrar boşalınca uzun far açılabilir."
  },
  {
    id: 179, cat: "verhalten", diff: 2,
    q: "Was tun Sie, wenn Sie merken, dass Sie sehr müde werden?",
    qTr: "Çok yorulduğunuzu fark ederseniz ne yaparsınız?",
    answers: [
      { de: "Eine Pause machen, ggf. kurz schlafen", tr: "Mola vermek, gerekirse kısa uyumak", ok: true },
      { de: "Weiterfahren und dagegen ankämpfen", tr: "Devam edip uykuyla savaşmak", ok: false },
      { de: "Schneller fahren, um früher anzukommen", tr: "Erken varmak için hızlanmak", ok: false },
      { de: "Das Fenster reicht immer", tr: "Camı açmak her zaman yeter", ok: false }
    ],
    exp: "Yorgunluk alkol kadar tehlikelidir; mikro uykular ölümcüldür. Tek doğru çözüm durup mola vermek, gerekirse kısa bir şekerleme yapmaktır. Pencere/kahve yalnızca geçici, güvenilmez yardımlardır."
  },
  {
    id: 180, cat: "verhalten", diff: 2,
    q: "Ein Ball rollt zwischen parkenden Autos auf die Straße. Wie reagieren Sie?",
    qTr: "Park hâlindeki araçların arasından yola bir top yuvarlanıyor. Nasıl tepki verirsiniz?",
    answers: [
      { de: "Bremsbereit sein – ein Kind könnte folgen", tr: "Fren yapmaya hazır olmak – bir çocuk peşinden gelebilir", ok: true },
      { de: "Schneller fahren, bevor etwas passiert", tr: "Bir şey olmadan hızlanmak", ok: false },
      { de: "Nur hupen und weiterfahren", tr: "Sadece korna çalıp devam etmek", ok: false },
      { de: "Den Ball ignorieren", tr: "Topu yok saymak", ok: false }
    ],
    exp: "Yola çıkan top, peşinden bir çocuğun da fırlayabileceğinin işaretidir. Derhal yavaşlayıp fren yapmaya hazır olun; öngörülü sürüş can kurtarır."
  },
  {
    id: 181, cat: "verhalten", diff: 3,
    q: "Was ist beim Abbiegen in Bezug auf Radfahrer und Fußgänger besonders wichtig?",
    qTr: "Dönüş yaparken bisikletli ve yayalar açısından özellikle önemli olan nedir?",
    answers: [
      { de: "Den 'toten Winkel' und kreuzende Radfahrer/Fußgänger beachten", tr: "'Kör noktayı' ve geçen bisikletli/yayaları gözetmek", ok: true },
      { de: "Querenden Fußgängern Vorrang geben", tr: "Karşıya geçen yayalara yol vermek", ok: true },
      { de: "Möglichst schnell abbiegen", tr: "Mümkün olduğunca hızlı dönmek", ok: false },
      { de: "Radfahrer haben nie Vorrang", tr: "Bisikletlilerin asla önceliği yoktur", ok: false }
    ],
    exp: "Dönerken yanınızdaki bisikletli kör noktada olabilir ve döndüğünüz yoldaki yayaların geçiş önceliği vardır. Aynalar+omuz kontrolü yapın, yavaşlayın, gerekirse durup yol verin. Birden fazla doğru şık vardır."
  },
  {
    id: 182, cat: "verhalten", diff: 2,
    q: "Wie sollten Sie den Sicherheitsabstand bei Regen oder Schnee wählen?",
    qTr: "Yağmur veya karda güvenlik mesafesini nasıl seçmelisiniz?",
    answers: [
      { de: "Größer als bei trockener Fahrbahn", tr: "Kuru yoldakinden daha büyük", ok: true },
      { de: "Genau gleich wie bei Trockenheit", tr: "Kuru havadakiyle tam aynı", ok: false },
      { de: "Kleiner, um den Verkehr nicht aufzuhalten", tr: "Trafiği tutmamak için daha küçük", ok: false },
      { de: "Abstand spielt keine Rolle", tr: "Mesafe önemli değildir", ok: false }
    ],
    exp: "Islak/karlı zeminde tutuş azalır, fren mesafesi uzar. Bu yüzden mesafeyi belirgin biçimde artırmalısınız (örn. '2 saniye' yerine 3-4 saniye)."
  },

  /* ---- BELGELER & YASAL ---- */
  {
    id: 183, cat: "dokumente", diff: 2,
    q: "Was tun Sie bei einem leichten Parkschaden, wenn Sie den Besitzer nicht finden?",
    qTr: "Hafif bir park hasarında araç sahibini bulamazsanız ne yaparsınız?",
    answers: [
      { de: "Eine angemessene Zeit warten oder die Polizei verständigen", tr: "Makul süre beklemek veya polise haber vermek", ok: true },
      { de: "Einfach wegfahren", tr: "Öylece çekip gitmek", ok: false },
      { de: "Nur einen Zettel mit Vornamen hinterlassen", tr: "Sadece adınızı yazan bir not bırakmak", ok: false },
      { de: "Das Auto des anderen wegschieben", tr: "Diğer aracı itip kenara çekmek", ok: false }
    ],
    exp: "Maddi hasarda kimlik/iletişim bilgilerinizi paylaşmak zorundasınız. Sahibi yoksa makul süre bekleyin ya da polise bildirin. Bilgi bırakmadan ayrılmak 'kaza yerini terk' (cezalı) sayılır."
  },
  {
    id: 184, cat: "dokumente", diff: 2,
    q: "Welche Pflicht haben Sie als Ersthelfer an einer Unfallstelle?",
    qTr: "Bir kaza yerinde ilk yardımcı olarak yükümlülüğünüz nedir?",
    answers: [
      { de: "Hilfe leisten, soweit zumutbar (Erste Hilfe ist Pflicht)", tr: "Makul ölçüde yardım etmek (ilk yardım zorunludur)", ok: true },
      { de: "Vorbeifahren ist erlaubt, wenn man es eilig hat", tr: "Acelesi olan geçip gidebilir", ok: false },
      { de: "Nur Fotos machen", tr: "Sadece fotoğraf çekmek", ok: false },
      { de: "Warten, bis jemand anderes hilft", tr: "Başkası yardım edene kadar beklemek", ok: false }
    ],
    exp: "İlk yardım yapmak yasal bir yükümlülüktür (yardım etmemek 'imdat etmeme' suçudur). Kaza yerini emniyete alın, acil çağrı yapın (144/112) ve elinizden gelen yardımı sağlayın."
  },
  {
    id: 185, cat: "dokumente", diff: 1,
    q: "Welche Notrufnummer wählen Sie für die Feuerwehr in Österreich?",
    qTr: "Avusturya'da itfaiye için hangi acil numarayı ararsınız?",
    answers: [
      { de: "122", tr: "122", ok: true },
      { de: "144", tr: "144", ok: false },
      { de: "133", tr: "133", ok: false },
      { de: "199", tr: "199", ok: false }
    ],
    exp: "Avusturya'da itfaiye 122, polis 133, ambulans 144'tür. 112 ise Avrupa geneli acil numarasıdır ve her yerden bağlanır."
  },
  {
    id: 186, cat: "dokumente", diff: 3,
    q: "Was passiert mit dem Führerschein bei besonders schweren oder wiederholten Verstößen?",
    qTr: "Özellikle ağır veya tekrarlanan ihlallerde ehliyete ne olur?",
    answers: [
      { de: "Er kann entzogen werden (Führerscheinentzug)", tr: "Geri alınabilir (ehliyete el konulması)", ok: true },
      { de: "Es gibt nie Konsequenzen", tr: "Hiçbir zaman sonucu olmaz", ok: false },
      { de: "Man bekommt einen besseren Führerschein", tr: "Daha iyi bir ehliyet verilir", ok: false },
      { de: "Nur eine mündliche Verwarnung, immer", tr: "Her zaman sadece sözlü uyarı", ok: false }
    ],
    exp: "Ağır ihlallerde (yüksek alkol, aşırı hız, tehlikeli sürüş) veya tekrarlı ihlallerde ehliyete belirli süreyle el konulabilir; ayrıca para cezası, eğitim ve muayene gerekebilir."
  },

  /* ---- EK İŞARET/KARMA ---- */
  {
    id: 187, cat: "verkehrszeichen", img: "schutzweg_hinweis", diff: 1,
    q: "Was bedeutet das blaue, eckige Schild mit der Person auf dem Zebrastreifen?",
    qTr: "Yaya geçidi üstünde kişi figürlü mavi, dikdörtgen işaret ne anlama gelir?",
    answers: [
      { de: "Hier befindet sich ein Schutzweg (Fußgängerübergang)", tr: "Burada bir yaya geçidi vardır", ok: true },
      { de: "Fußgänger verboten", tr: "Yaya yasak", ok: false },
      { de: "Achtung Gefahr (Dreieck)", tr: "Dikkat tehlike (üçgen)", ok: false },
      { de: "Parkplatz für Fußgänger", tr: "Yayalar için park yeri", ok: false }
    ],
    exp: "Mavi dikdörtgen = bilgi işareti: burada bir yaya geçidi (Schutzweg) bulunduğunu gösterir. Üçgen kırmızı kenarlı versiyon ise 'dikkat, geçit yaklaşıyor' uyarısıdır."
  },
  {
    id: 188, cat: "verkehrszeichen", img: "autostrasse", diff: 2,
    q: "Was ist auf einer Autostraße (Schnellstraße) – ähnlich wie auf der Autobahn – verboten?",
    qTr: "Hızlı yolda (Autostraße) – otoyola benzer şekilde – ne yasaktır?",
    answers: [
      { de: "Fußgänger, Radfahrer, Wenden und Rückwärtsfahren", tr: "Yaya, bisiklet, U dönüşü ve geri gitmek", ok: true },
      { de: "Das Einhalten der Geschwindigkeit", tr: "Hız limitine uymak", ok: false },
      { de: "Das Benutzen der Fahrstreifen", tr: "Şeritleri kullanmak", ok: false },
      { de: "Das Blinken beim Spurwechsel", tr: "Şerit değişiminde sinyal vermek", ok: false }
    ],
    exp: "Autostraße otoyola benzer kurallara tabidir: yaya/bisiklet giremez, U dönüşü ve geri gitmek yasaktır. Genelde azami hız 100 km/sa'dır ve çoğunlukla Vignette gerekir."
  },
  {
    id: 189, cat: "verkehrszeichen", img: "kreisverkehr", diff: 1,
    q: "Was schreibt das blaue runde Schild mit den kreisförmigen Pfeilen vor?",
    qTr: "Dairesel oklu mavi yuvarlak işaret neyi zorunlu kılar?",
    answers: [
      { de: "Im Kreisverkehr in Pfeilrichtung fahren", tr: "Dönel kavşakta ok yönünde gitmek", ok: true },
      { de: "Wenden", tr: "U dönüşü yapmak", ok: false },
      { de: "Anhalten", tr: "Durmak", ok: false },
      { de: "Rückwärtsfahren", tr: "Geri gitmek", ok: false }
    ],
    exp: "Mavi yuvarlak + dairesel oklar = dönel kavşak (Kreisverkehr) emri: ada etrafında ok yönünde dönülür. İçerideki araçlar önceliklidir; girerken yol verilir."
  },
  {
    id: 190, cat: "verhalten", diff: 2,
    q: "Wie verhalten Sie sich an einem Bahnübergang, dessen Schranken sich schließen?",
    qTr: "Bariyerleri kapanmakta olan bir hemzemin geçitte nasıl davranırsınız?",
    answers: [
      { de: "Vor dem Übergang anhalten und warten", tr: "Geçidin önünde durup beklemek", ok: true },
      { de: "Schnell noch durchfahren", tr: "Hızla geçivermek", ok: false },
      { de: "Um die Schranke herumfahren", tr: "Bariyerin etrafından dolaşmak", ok: false },
      { de: "Auf den Gleisen warten", tr: "Rayların üzerinde beklemek", ok: false }
    ],
    exp: "Bariyer kapanıyorsa geçidin önünde durup beklersiniz. Geçmeye çalışmak veya bariyerden dolaşmak ölümcüldür; rayların üzerinde asla durulmaz/beklenmez."
  },
  {
    id: 191, cat: "vorrang", img: "gegenverkehr_vorrang", diff: 3,
    q: "An einer Engstelle gilt für Sie 'Vorrang des Gegenverkehrs'. Was tun Sie?",
    qTr: "Dar bir kesimde size 'karşıdan gelene öncelik' geçerli. Ne yaparsınız?",
    answers: [
      { de: "Vor der Engstelle warten und den Gegenverkehr durchlassen", tr: "Dar kesimden önce bekleyip karşıdan geleni geçirmek", ok: true },
      { de: "Zuerst durchfahren, ich bin schneller", tr: "Önce ben geçerim, daha hızlıyım", ok: false },
      { de: "In die Engstelle einfahren und drängeln", tr: "Dar kesime girip sıkıştırmak", ok: false },
      { de: "Hupen und durchfahren", tr: "Korna çalıp geçmek", ok: false }
    ],
    exp: "Kırmızı ok size aittir: dar geçişte karşıdan gelenin önceliği vardır, siz dar kesimden önce bekleyip onları geçirirsiniz. Zorla girmek tıkanma ve kazaya yol açar."
  },
  {
    id: 192, cat: "verhalten", diff: 2,
    q: "Ein Einsatzfahrzeug mit Blaulicht steht an einer Unfallstelle. Wie fahren Sie vorbei?",
    qTr: "Mavi ışıklı bir acil araç kaza yerinde duruyor. Yanından nasıl geçersiniz?",
    answers: [
      { de: "Langsam, vorsichtig und mit ausreichend Abstand", tr: "Yavaş, dikkatli ve yeterli mesafeyle", ok: true },
      { de: "Schnell, um nicht zu stören", tr: "Rahatsız etmemek için hızlıca", ok: false },
      { de: "Mit Fernlicht, um besser zu sehen", tr: "Daha iyi görmek için uzun farla", ok: false },
      { de: "Mitten durch die Einsatzkräfte", tr: "Görevlilerin tam arasından", ok: false }
    ],
    exp: "Kaza/çalışma yerindeki görevlilerin can güvenliği için yavaşlayın, mesafe bırakın ve gerekirse durun. Bazı yerlerde 'mavi ışık varsa yanından yavaş geçme/şerit değiştirme' kuralı uygulanır."
  },
  {
    id: 193, cat: "technik", diff: 2,
    q: "Wie laden Sie Gepäck sicher und richtig?",
    qTr: "Bagajı/yükü güvenli ve doğru nasıl yüklersiniz?",
    answers: [
      { de: "Schwere Teile unten und gut gesichert", tr: "Ağır parçalar altta ve iyi sabitlenmiş", ok: true },
      { de: "Ladung sichern, damit nichts verrutscht", tr: "Yükü, kaymayacak şekilde sabitlemek", ok: true },
      { de: "Sicht und Kennzeichen dürfen nicht verdeckt sein", tr: "Görüş ve plaka kapatılmamalı", ok: true },
      { de: "Lose Gegenstände auf der Hutablage sind ideal", tr: "Arka cam rafında gevşek eşya idealdir", ok: false }
    ],
    exp: "Yük dengeli (ağır altta), iyi sabitlenmiş olmalı; ani frende fırlayan eşya tehlikelidir. Görüşü, farları ve plakayı kapatmamalı. Gevşek eşyalar mermiye dönüşebilir. Birden fazla doğru şık vardır."
  },
  {
    id: 194, cat: "umwelt", diff: 1,
    q: "Welcher Verkehrsmittel-Tipp ist besonders umweltfreundlich für kurze Wege?",
    qTr: "Kısa mesafeler için özellikle çevre dostu ulaşım önerisi nedir?",
    answers: [
      { de: "Zu Fuß gehen oder Fahrrad fahren", tr: "Yürümek veya bisiklete binmek", ok: true },
      { de: "Für jede kurze Strecke das Auto nehmen", tr: "Her kısa mesafede araba kullanmak", ok: false },
      { de: "Den Motor warmlaufen lassen", tr: "Motoru ısıtmak için bekletmek", ok: false },
      { de: "Mit Vollgas fahren", tr: "Tam gazla gitmek", ok: false }
    ],
    exp: "Kısa mesafelerde yürümek veya bisiklet hem çevre hem sağlık için en iyisidir; soğuk motorla araba kullanmak en kirletici seçenektir."
  },
  {
    id: 195, cat: "verhalten", diff: 3,
    q: "Was ist 'defensives Fahren'?",
    qTr: "'Defansif (savunmacı) sürüş' nedir?",
    answers: [
      { de: "Mit Fehlern anderer rechnen und vorausschauend reagieren", tr: "Başkalarının hatasını hesaba katıp önceden tedbir almak", ok: true },
      { de: "Auf sein Recht bestehen, egal was passiert", tr: "Ne olursa olsun hakkında ısrar etmek", ok: false },
      { de: "So schnell wie möglich fahren", tr: "Mümkün olduğunca hızlı sürmek", ok: false },
      { de: "Andere durch Drängeln erziehen", tr: "Sıkıştırarak başkalarını terbiye etmek", ok: false }
    ],
    exp: "Defansif sürüş, kendi kurallarına uymanın ötesinde başkalarının hata yapabileceğini öngörüp hazırlıklı olmaktır: mesafe bırakmak, hız ayarlamak, 'haklı olmak' yerine kazayı önlemek."
  }
];

/* Dışa aktarım (hem tarayıcı hem test için) */
if (typeof module !== 'undefined') module.exports = { QUESTIONS, CATEGORIES };
