/* =====================================================================
   app.js – Fahrschule TR uygulama mantığı (tek sayfa uygulama / SPA)
   Modlar: Ana sayfa, Öğrenme, Alıştırma, Sınav, Hata tekrarı,
           Kelime kartları, İstatistik, Yardım.
   ===================================================================== */
(() => {
  "use strict";
  const app = document.getElementById("app");
  const nav = document.getElementById("topnav");

  /* ---------- yardımcılar ---------- */
  const $ = (s, r=document) => r.querySelector(s);
  const el = (html) => { const t=document.createElement("template"); t.innerHTML=html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const shuffle = (a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
  const sign = (id)=> (id && SIGNS[id]) ? SIGNS[id] : "";
  const showTr = ()=> Store.settings.showTr;

  const PASS_PCT = 80; // sınavı geçme eşiği (%)

  /* ---------- BİRLEŞİK SORU HAVUZU ----------
     Hazır sorular (QUESTIONS) + kullanıcının eklediği sorular (Store.custom).
     Her çağrıda sığ klon döner; böylece _order gibi geçici alanlar kalıcı
     veriyi (localStorage) kirletmez. ---------------------------------- */
  const allQuestions    = ()=> QUESTIONS.concat(Store.custom).map(q=>Object.assign({}, q));
  const activeQuestions = ()=> allQuestions().filter(q=>!Store.isDisabled(q.id));

  /* ---------- üst menü ---------- */
  const ROUTES = [
    { id:"home",     label:"🏠 Ana Sayfa" },
    { id:"learn",    label:"📚 Öğren" },
    { id:"practice", label:"✍️ Alıştırma" },
    { id:"exam",     label:"⏱️ Sınav" },
    { id:"signs",    label:"🚸 İşaretler" },
    { id:"vocab",    label:"🗂️ Kelimeler" },
    { id:"manage",   label:"🗃️ Soru Havuzu" },
    { id:"stats",    label:"📊 İstatistik" },
    { id:"help",     label:"❓ Yardım" }
  ];
  function buildNav(active){
    nav.innerHTML = "";
    ROUTES.forEach(r=>{
      const b = el(`<button>${r.label}</button>`);
      if(r.id===active) b.classList.add("active");
      b.onclick = ()=> go(r.id);
      nav.appendChild(b);
    });
  }

  /* ---------- yönlendirme ---------- */
  function go(route, arg){
    buildNav(route);
    window.scrollTo({top:0,behavior:"instant"});
    ({ home:Home, learn:LearnMenu, practice:Practice, exam:ExamIntro,
       signs:SignsCatalog, vocab:Vocab, manage:Manage, stats:Stats, help:Help }[route] || Home)(arg);
  }
  $("#homeBtn").onclick = ()=> go("home");
  $("#homeBtn").onkeydown = (e)=>{ if(e.key==="Enter") go("home"); };

  /* ============================================================
     ANA SAYFA
     ============================================================ */
  function Home(){
    const o = Store.overall();
    const mine = Store.custom.length;
    const total = activeQuestions().length;
    app.innerHTML = "";
    app.appendChild(el(`
      <section class="screen">
        <div class="card hero">
          <span class="pill blue">Führerschein Klasse B · Avusturya</span>
          <h1>Almanca sorular, <span class="hl">Türkçe açıklama</span></h1>
          <p class="lead">Almancan az olsa bile sınavı geçebilirsin. Her soru Almanca sorulur,
          altında Türkçe çevirisi ve <b>neden doğru olduğunu anlatan Türkçe açıklama</b> bulunur.
          Önce kelimeleri öğren, sonra alıştırma yap, hazır olunca sınava gir.</p>
          <div class="row" style="margin-top:6px">
            <button class="btn primary big" id="cta1">✍️ Hemen Alıştırma Yap</button>
            <button class="btn ghost big" id="cta2">🗂️ Önce Kelimeleri Öğren</button>
          </div>
        </div>

        <div class="grid cols-3" style="margin-top:18px">
          <div class="card stat"><span class="num">${total}</span><span class="lbl">Toplam soru</span></div>
          <div class="card stat"><span class="num">%${o.pct}</span><span class="lbl">Genel başarın</span></div>
          <div class="card stat"><span class="num" style="color:${mine?'#4f46e5':'#7a869c'}">${mine}</span><span class="lbl">Senin eklediğin soru</span></div>
        </div>

        <h2 style="margin-top:26px">Ne yapmak istersin?</h2>
        <div class="menu-grid">
          ${menuCard("learn","📚","Öğrenme Modu","Soruları kategori kategori, açıklamalarıyla rahatça incele.")}
          ${menuCard("practice","✍️","Alıştırma","Anında geri bildirimli sınırsız soru çöz, yanlışlarını öğren.")}
          ${menuCard("exam","⏱️","Sınav Simülasyonu","Gerçek sınav gibi süreli test ve geçti/kaldı sonucu.")}
          ${menuCard("signs","🚸","Trafik İşaretleri","Tüm işaretleri Almanca-Türkçe adı ve anlamıyla öğren.")}
          ${menuCard("vocab","🗂️","Kelime Kartları","Trafik terimlerini Almanca-Türkçe ezberle.")}
          ${menuCard("manage","🗃️","Soru Havuzu","Kendi sorunu ekle, düzenle, önizle veya havuzdan gizle.")}
          ${menuCard("stats","📊","İstatistik","Kategori bazında gelişimini takip et.")}
        </div>

        <div class="notice" style="margin-top:18px">
          <b>Not:</b> Sorular gerçek Avusturya trafik kurallarına dayalı özgün alıştırmalardır;
          resmî sınav sorularının birebir kopyası değildir. Amaç kuralları kavratıp seni gerçek sınava hazırlamaktır.
        </div>
      </section>`));

    $("#cta1").onclick=()=>go("practice");
    $("#cta2").onclick=()=>go("vocab");
    app.querySelectorAll("[data-go]").forEach(c=>c.onclick=()=>go(c.dataset.go));
  }
  function menuCard(route,ic,title,desc){
    return `<div class="menu-card" data-go="${route}">
      <span class="ic">${ic}</span><h3>${title}</h3><p>${desc}</p></div>`;
  }

  /* ============================================================
     ÖĞRENME MODU – kategori seçimi
     ============================================================ */
  function LearnMenu(){
    app.innerHTML="";
    const pool = activeQuestions();
    const cards = Object.entries(CATEGORIES).map(([key,c])=>{
      const n = pool.filter(q=>q.cat===key).length;
      return `<div class="menu-card" data-cat="${key}">
        <span class="ic">${c.icon}</span>
        <h3>${c.tr}</h3>
        <p>${esc(c.de)} · ${n} soru</p></div>`;
    }).join("");
    app.appendChild(el(`
      <section class="screen">
        <h1>📚 Öğrenme Modu</h1>
        <p class="lead">Bir kategori seç. Sorular tek tek, doğru cevapları ve Türkçe açıklamasıyla açık gösterilir.
        Acele yok — okuyarak öğren.</p>
        <div class="row" style="margin:8px 0 18px">
          <button class="btn primary" data-cat="__all">🎓 Tüm Kategoriler (${pool.length} soru)</button>
        </div>
        <div class="menu-grid">${cards}</div>
      </section>`));
    app.querySelectorAll("[data-cat]").forEach(c=>c.onclick=()=>{
      const cat=c.dataset.cat;
      const list = cat==="__all"? pool : pool.filter(q=>q.cat===cat);
      if(!list.length){ alert("Bu kategoride gösterilecek soru yok. Soru Havuzu'ndan ekleyebilir veya gizli soruları gösterebilirsin."); return; }
      LearnView(list,0);
    });
  }

  function LearnView(list,i){
    const q=list[i];
    app.innerHTML="";
    app.appendChild(el(`
      <section class="screen">
        <div class="exam-bar">
          <button class="btn ghost" id="back">← Kategoriler</button>
          <span class="pill">${i+1} / ${list.length}</span>
          ${trToggle()}
        </div>
        <div class="card">
          ${qBlock(q,true)}
          <div class="explain ok"><h4>Açıklama</h4><p>${esc(q.exp)}</p></div>
          <div class="q-foot">
            <button class="btn ghost" id="prev" ${i===0?"disabled":""}>← Önceki</button>
            <button class="btn primary" id="next">${i===list.length-1?"Bitir":"Sonraki →"}</button>
          </div>
        </div>
      </section>`));
    markCorrect(q);
    $("#back").onclick=()=>go("learn");
    $("#prev").onclick=()=> i>0 && LearnView(list,i-1);
    $("#next").onclick=()=> i<list.length-1 ? LearnView(list,i+1) : go("learn");
    wireTrToggle(()=>LearnView(list,i));
  }

  /* doğru şıkları yeşil göster (öğrenme modu) */
  function markCorrect(q){
    app.querySelectorAll(".answer").forEach((node,idx)=>{
      node.classList.add("disabled");
      if(q._order[idx].ok) node.classList.add("correct");
    });
  }

  /* ============================================================
     ALIŞTIRMA MODU
     ============================================================ */
  function Practice(){
    app.innerHTML="";
    app.appendChild(el(`
      <section class="screen">
        <h1>✍️ Alıştırma Modu</h1>
        <p class="lead">Karışık sorular gelir. Cevabını işaretle, <b>"Kontrol Et"</b> de — anında
        doğru/yanlış ve Türkçe açıklamayı gör. İstediğin kadar devam et.</p>
        <div class="card">
          <h3>Kategori seç</h3>
          <div class="row" id="catpick" style="margin-top:8px"></div>
          <hr class="sep"/>
          <div class="row spread">
            ${trToggle()}
            <button class="btn primary big" id="start">Başla →</button>
          </div>
        </div>
      </section>`));
    const pick=$("#catpick");
    let chosen="__all";
    const fullPool=activeQuestions();
    const opts=[["__all",`Tümü (${fullPool.length})`]].concat(
      Object.entries(CATEGORIES).map(([k,c])=>[k,`${c.icon} ${c.tr}`]));
    opts.forEach(([k,lbl])=>{
      const b=el(`<button class="btn ghost">${lbl}</button>`);
      if(k==="__all") b.classList.replace("ghost","primary");
      b.onclick=()=>{chosen=k;pick.querySelectorAll("button").forEach(x=>x.className="btn ghost");b.className="btn primary";};
      pick.appendChild(b);
    });
    wireTrToggle(()=>Practice());
    $("#start").onclick=()=>{
      const pool = chosen==="__all"? activeQuestions() : activeQuestions().filter(q=>q.cat===chosen);
      if(!pool.length){ alert("Seçtiğin kategoride soru yok. Soru Havuzu'ndan soru ekleyebilirsin."); return; }
      runQuiz(shuffle(pool), { mode:"practice", title:"Alıştırma" });
    };
  }

  /* ============================================================
     SINAV SİMÜLASYONU
     ============================================================ */
  function ExamIntro(){
    const pool = activeQuestions();
    const N = Math.min(20, pool.length);
    app.innerHTML="";
    app.appendChild(el(`
      <section class="screen">
        <h1>⏱️ Sınav Simülasyonu</h1>
        <p class="lead">Gerçek teori sınavı gibi: süreli, karışık ${N} soru. Sorular tüm havuzdan
        (hazır + senin eklediklerin) rastgele çekilir. Sınav sırasında açıklama gösterilmez;
        bitince tüm doğru/yanlışları ve açıklamaları görürsün.</p>
        <div class="grid cols-3">
          <div class="card stat"><span class="num">${N}</span><span class="lbl">Soru</span></div>
          <div class="card stat"><span class="num">20:00</span><span class="lbl">Süre (dakika)</span></div>
          <div class="card stat"><span class="num">%${PASS_PCT}</span><span class="lbl">Geçme eşiği</span></div>
        </div>
        <div class="notice" style="margin:16px 0">Çoktan seçmeli sorularda <b>birden fazla doğru şık</b> olabilir.
        Bir soruyu doğru saymak için <b>tüm doğru şıkları</b> işaretleyip yanlışları işaretlememelisin.</div>
        <button class="btn primary big" id="startExam" ${N<1?"disabled":""}>Sınavı Başlat →</button>
      </section>`));
    $("#startExam").onclick=()=>{
      if(N<1){ return; }
      const list = shuffle(activeQuestions()).slice(0,N);
      runQuiz(list,{ mode:"exam", title:"Sınav", time:20*60 });
    };
  }

  /* ============================================================
     ORTAK QUIZ MOTORU (alıştırma + sınav)
     ============================================================ */
  function runQuiz(list, cfg){
    const state = { list, i:0, answers:new Array(list.length).fill(null),
                    checked:new Array(list.length).fill(false), cfg };
    if(cfg.mode==="exam"){
      state.timeLeft=cfg.time;
      state.timer=setInterval(()=>{
        state.timeLeft--;
        const t=$("#timer");
        if(t){ t.textContent=fmtTime(state.timeLeft);
          t.classList.toggle("warn",state.timeLeft<=300);
          t.classList.toggle("danger",state.timeLeft<=60);}
        if(state.timeLeft<=0){ clearInterval(state.timer); finishQuiz(state); }
      },1000);
    }
    renderQuiz(state);
  }

  function renderQuiz(state){
    const {list,i,cfg}=state;
    const q=list[i];
    const isExam=cfg.mode==="exam";
    const checked=state.checked[i];
    app.innerHTML="";
    app.appendChild(el(`
      <section class="screen">
        <div class="exam-bar">
          <button class="btn ghost" id="quit">← Çık</button>
          <span class="pill blue">${cfg.title} · ${i+1}/${list.length}</span>
          ${isExam? `<span class="timer" id="timer">${fmtTime(state.timeLeft)}</span>` : trToggle()}
        </div>
        ${isExam? dots(state):""}
        <div class="card">
          ${qBlock(q,false)}
          <div id="explainSlot"></div>
          <div class="q-foot">
            <button class="btn ghost" id="prev" ${i===0?"disabled":""}>← Önceki</button>
            <div class="row">
              ${(!isExam && !checked)? `<button class="btn green" id="check">Kontrol Et</button>` : ""}
              <button class="btn primary" id="next">${i===list.length-1?(isExam?"Bitir ✓":"Sonuç →"):"Sonraki →"}</button>
            </div>
          </div>
        </div>
      </section>`));

    // şık tıklama
    const sel = state.answers[i] || [];
    app.querySelectorAll(".answer").forEach((node,idx)=>{
      if(sel.includes(idx)) node.classList.add("sel");
      node.onclick=()=>{
        if(state.checked[i] && !isExam) return; // alıştırmada kontrol sonrası kilit
        const arr = state.answers[i] || [];
        const p = arr.indexOf(idx);
        if(p>-1) arr.splice(p,1); else arr.push(idx);
        state.answers[i]=arr;
        node.classList.toggle("sel");
      };
    });

    // alıştırmada kontrol edilmişse sonucu tekrar göster
    if(checked && !isExam){ revealAnswer(state); }

    $("#quit").onclick=()=>{ if(state.timer)clearInterval(state.timer);
      if(confirm("Çıkmak istediğine emin misin? Bu oturum kaydedilmez.")) go("home"); };
    $("#prev").onclick=()=>{ if(i>0){state.i--;renderQuiz(state);} };
    const checkBtn=$("#check");
    if(checkBtn) checkBtn.onclick=()=>{
      if(!(state.answers[i]&&state.answers[i].length)){ alert("Lütfen en az bir şık seç."); return; }
      state.checked[i]=true;
      if(!isExam){ const correct=revealAnswer(state); Store.record(q.id, correct); }
      renderQuiz(state);
    };
    $("#next").onclick=()=>{
      if(i<list.length-1){ state.i++; renderQuiz(state); }
      else { if(state.timer)clearInterval(state.timer); finishQuiz(state); }
    };
    if(!isExam) wireTrToggle(()=>renderQuiz(state));

    if(isExam){
      app.querySelectorAll(".dots span").forEach((d,idx)=>d.onclick=()=>{state.i=idx;renderQuiz(state);});
    }
  }

  /* alıştırma: cevabı aç, doğru/yanlış işaretle, açıklama göster. true=doğru */
  function revealAnswer(state){
    const {list,i}=state; const q=list[i];
    const sel=state.answers[i]||[];
    let correct=true;
    app.querySelectorAll(".answer").forEach((node,idx)=>{
      node.classList.add("disabled");
      const ok=q._order[idx].ok;
      const picked=sel.includes(idx);
      if(ok) node.classList.add("correct");
      if(picked && !ok){ node.classList.add("wrong"); correct=false; }
      if(ok && !picked) correct=false;
    });
    const slot=$("#explainSlot");
    if(slot){
      slot.innerHTML="";
      slot.appendChild(el(`<div class="explain ${correct?'ok':'no'}">
        <h4>${correct? "✓ Doğru":"✗ Yanlış / eksik"}</h4>
        <p>${esc(q.exp)}</p></div>`));
    }
    const cb=$("#check"); if(cb) cb.style.display="none";
    return correct;
  }

  /* ============================================================
     SINAV/QUIZ SONUCU
     ============================================================ */
  function finishQuiz(state){
    const {list,cfg}=state;
    let correctCount=0;
    const detail=list.map((q,idx)=>{
      if(!q._order) q._order = shuffle(q.answers); // hiç görüntülenmemiş soru için emniyet
      const sel=state.answers[idx]||[];
      const ok = q._order.every((a,j)=> a.ok === sel.includes(j));
      if(ok) correctCount++;
      if(cfg.mode==="exam") Store.record(q.id, ok);
      return {q,sel,ok};
    });
    const pct=Math.round(correctCount/list.length*100);
    const passed=pct>=PASS_PCT;

    if(cfg.mode==="exam"){
      Store.addExam({ date:Date.now(), total:list.length, correct:correctCount, pct, passed });
    }

    app.innerHTML="";
    app.appendChild(el(`
      <section class="screen">
        <div class="card hero center" style="background:${passed?'linear-gradient(135deg,#15803d,#16a34a)':'linear-gradient(135deg,#be123c,#e11d48)'}">
          <h1 style="margin:0">${passed? "🎉 Geçtin!":"📕 Kaldın"}</h1>
          <p style="font-size:54px;font-weight:800;margin:6px 0;font-family:var(--ff-head);letter-spacing:-2px">%${pct}</p>
          <p class="muted">${correctCount} / ${list.length} soru tam doğru · Geçme eşiği %${PASS_PCT}</p>
          <div class="progress ${passed?'green':''}" style="max-width:420px;margin:14px auto"><i style="width:${pct}%"></i></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn primary" id="again">↻ Tekrar Dene</button>
            <button class="btn ghost" id="home">🏠 Ana Sayfa</button>
          </div>
        </div>

        <h2 style="margin-top:24px">İnceleme · doğru cevaplar ve açıklamalar</h2>
        <div class="grid" id="review"></div>
      </section>`));

    const rev=$("#review");
    detail.forEach(({q,sel,ok},idx)=>{
      const card=el(`<div class="card">
        <div class="q-head">
          <span class="pill ${ok?'green':'red'}">${idx+1}. ${ok?'Doğru':'Yanlış'}</span>
          <span class="pill">${CATEGORIES[q.cat].icon} ${CATEGORIES[q.cat].tr}</span>
        </div>
        ${q.img?`<div class="q-sign">${sign(q.img)}</div>`:""}
        <p class="q-de">${esc(q.q)}</p>
        ${showTr()?`<p class="q-tr">${esc(q.qTr)}</p>`:""}
        <div class="answers"></div>
        <div class="explain ${ok?'ok':'no'}"><h4>Açıklama</h4><p>${esc(q.exp)}</p></div>
      </div>`);
      const ansBox=card.querySelector(".answers");
      q._order.forEach((a,j)=>{
        const picked=sel.includes(j);
        const node=el(answerHtml(a,picked,true,j));
        node.classList.add("disabled");
        if(a.ok) node.classList.add("correct");
        if(picked && !a.ok) node.classList.add("wrong");
        ansBox.appendChild(node);
      });
      rev.appendChild(card);
    });

    $("#again").onclick=()=> cfg.mode==="exam"? go("exam") : go("practice");
    $("#home").onclick=()=>go("home");
  }

  /* ============================================================
     TRAFİK İŞARETLERİ KATALOĞU
     ============================================================ */
  function SignsCatalog(){
    app.innerHTML="";
    const groupBtns = Object.entries(SIGN_GROUPS).map(([k,g])=>
      `<button class="btn ghost" data-g="${k}">${g.tr} (${SIGN_CATALOG.filter(s=>s.group===k).length})</button>`).join("");
    app.appendChild(el(`<section class="screen">
      <h1>🚸 Trafik İşaretleri Kataloğu</h1>
      <p class="lead">Avusturya'da en sık karşılaşılan <b>${SIGN_CATALOG.length}</b> trafik işareti.
      Her işaretin Almanca adı, Türkçe adı ve Türkçe anlamı verilmiştir. İşarete dokunup büyütebilirsin.</p>
      <div class="row" id="grpbar" style="margin:6px 0 16px">
        <button class="btn primary" data-g="__all">Tümü (${SIGN_CATALOG.length})</button>
        ${groupBtns}
      </div>
      <input id="signSearch" class="search" placeholder="🔎 Ara (örn. hız, sollama, dur, Kurve)..." />
      <div id="signBody"></div>
    </section>`));

    let group="__all", term="";
    const body=$("#signBody");

    function render(){
      const t=term.trim().toLowerCase();
      let list=SIGN_CATALOG.filter(s=>group==="__all"||s.group===group);
      if(t) list=list.filter(s=>(s.de+" "+s.tr+" "+s.info).toLowerCase().includes(t));
      if(!list.length){ body.innerHTML=`<div class="card center muted">Eşleşen işaret yok.</div>`; return; }

      // gruba göre başlıklı bölümler
      const order = group==="__all"? Object.keys(SIGN_GROUPS) : [group];
      body.innerHTML="";
      order.forEach(gk=>{
        const items=list.filter(s=>s.group===gk);
        if(!items.length) return;
        const g=SIGN_GROUPS[gk];
        const cards=items.map(s=>`
          <div class="sign-card" data-id="${s.id}" tabindex="0">
            <div class="sign-thumb">${SIGNS[s.id]||""}</div>
            <div class="sign-meta">
              <div class="sign-de">${esc(s.de)}</div>
              <div class="sign-tr">🇹🇷 ${esc(s.tr)}</div>
              <div class="sign-info">${esc(s.info)}</div>
            </div>
          </div>`).join("");
        body.appendChild(el(`<div style="margin-bottom:22px">
          <h3 style="margin:6px 0">${g.tr} <span class="muted" style="font-weight:400;font-size:14px">· ${esc(g.de)} — ${esc(g.hint)}</span></h3>
          <div class="sign-grid">${cards}</div>
        </div>`));
      });

      body.querySelectorAll(".sign-card").forEach(c=>{
        const open=()=>signModal(c.dataset.id);
        c.onclick=open;
        c.onkeydown=(e)=>{ if(e.key==="Enter") open(); };
      });
    }

    $("#grpbar").querySelectorAll("button").forEach(b=>b.onclick=()=>{
      group=b.dataset.g;
      $("#grpbar").querySelectorAll("button").forEach(x=>x.className="btn ghost");
      b.className="btn primary"; render();
    });
    $("#signSearch").oninput=(e)=>{ term=e.target.value; render(); };
    render();
  }

  function signModal(id){
    const s=SIGN_CATALOG.find(x=>x.id===id); if(!s)return;
    const g=SIGN_GROUPS[s.group];
    const m=el(`<div class="modal-backdrop">
      <div class="modal">
        <button class="modal-x" aria-label="Kapat">✕</button>
        <div class="modal-sign">${SIGNS[s.id]||""}</div>
        <span class="pill blue">${g.tr} · ${esc(g.de)}</span>
        <h2 style="margin:10px 0 2px">${esc(s.de)}</h2>
        <p class="q-tr" style="margin:0 0 10px">🇹🇷 ${esc(s.tr)}</p>
        <p style="margin:0">${esc(s.info)}</p>
      </div></div>`);
    const close=()=>m.remove();
    m.onclick=(e)=>{ if(e.target===m) close(); };
    m.querySelector(".modal-x").onclick=close;
    document.addEventListener("keydown",function esc(e){ if(e.key==="Escape"){close();document.removeEventListener("keydown",esc);} });
    document.body.appendChild(m);
  }

  /* ============================================================
     KELİME KARTLARI / SÖZLÜK
     ============================================================ */
  function Vocab(){
    app.innerHTML="";
    app.appendChild(el(`<section class="screen">
      <h1>🗂️ Trafik Terimleri (Almanca ⇄ Türkçe)</h1>
      <p class="lead">Sınav sorularında en çok geçen Almanca kelimeler. Önce bunları öğren — soruları anlamak çok kolaylaşır.</p>
      <div class="row spread" style="margin-bottom:14px">
        <div class="toggle" id="vmode">
          <button class="on" data-m="cards">🃏 Kart Modu</button>
          <button data-m="table">📋 Liste</button>
        </div>
        <span class="pill">${VOCAB.length} terim</span>
      </div>
      <div id="vbody"></div>
    </section>`));
    const body=$("#vbody");
    let mode="cards", idx=0;

    function render(){
      if(mode==="cards") renderCards(); else renderTable();
    }
    function renderCards(){
      const v=VOCAB[idx];
      const known=Store.isVocabKnown(idx);
      body.innerHTML="";
      body.appendChild(el(`
        <div>
          <div class="flash" id="flash">
            <div class="flash-inner">
              <div class="flash-face flash-front">
                <div><div class="word">${esc(v.de)}</div><div class="sub">(karta dokun → Türkçesi)</div></div>
              </div>
              <div class="flash-face flash-back">
                <div><div class="word">${esc(v.tr)}</div><div class="bsp">${esc(v.bsp)}</div></div>
              </div>
            </div>
          </div>
          <div class="q-foot">
            <button class="btn ghost" id="vprev">← Önceki</button>
            <button class="btn ${known?'green':'ghost'}" id="vknow">${known?'✓ Biliyorum':'Biliyorum olarak işaretle'}</button>
            <button class="btn primary" id="vnext">Sonraki →</button>
          </div>
          <p class="center muted" style="margin-top:8px">${idx+1} / ${VOCAB.length}</p>
        </div>`));
      const flash=$("#flash");
      flash.onclick=()=>flash.classList.toggle("flipped");
      $("#vprev").onclick=()=>{idx=(idx-1+VOCAB.length)%VOCAB.length;renderCards();};
      $("#vnext").onclick=()=>{idx=(idx+1)%VOCAB.length;renderCards();};
      $("#vknow").onclick=()=>{Store.toggleVocab(idx);renderCards();};
    }
    function renderTable(){
      body.innerHTML="";
      const rows=VOCAB.map((v,i)=>`<tr>
        <td class="de">${esc(v.de)}</td>
        <td class="tr">${esc(v.tr)}</td>
        <td class="bsp">${esc(v.bsp)}</td></tr>`).join("");
      body.appendChild(el(`<div class="card" style="overflow:auto">
        <table class="vocab-table">
          <thead><tr><th>Almanca</th><th>Türkçe</th><th>Örnek</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>`));
    }
    $("#vmode").querySelectorAll("button").forEach(b=>b.onclick=()=>{
      mode=b.dataset.m;
      $("#vmode").querySelectorAll("button").forEach(x=>x.classList.remove("on"));
      b.classList.add("on"); render();
    });
    render();
  }

  /* ============================================================
     SORU HAVUZU – YÖNETİM (listele / filtrele / önizle / gizle / sil)
     ============================================================ */
  const MANAGE = { src:"all", cat:"__all", term:"" };

  /* ---------- JSON İÇE / DIŞA AKTARMA ---------- */
  function downloadFile(name, text){
    const blob=new Blob([text],{type:"application/json;charset=utf-8"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url; a.download=name; document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); }, 0);
  }
  function stripQ(q){ const o={cat:q.cat,q:q.q,qTr:q.qTr,answers:q.answers,exp:q.exp,diff:q.diff}; if(q.img)o.img=q.img; return o; }

  function exportCustom(){
    const list=Store.custom;
    if(!list.length){ alert("Dışa aktarılacak kendi sorun yok. Önce soru ekle."); return; }
    const data={ app:"fahrschule-tr", version:1, exportedAt:new Date().toISOString(), count:list.length, questions:list.map(stripQ) };
    downloadFile(`sorularim-${new Date().toISOString().slice(0,10)}.json`, JSON.stringify(data,null,2));
  }
  function downloadTemplate(){
    const sample={ app:"fahrschule-tr", version:1, questions:[
      { cat:"geschwindigkeit", diff:1, img:"tempo50",
        q:"Welche Höchstgeschwindigkeit zeigt dieses Schild?",
        qTr:"Bu işaret hangi azami hızı gösterir?",
        answers:[
          {de:"50 km/h",tr:"50 km/sa",ok:true},
          {de:"100 km/h",tr:"100 km/sa",ok:false}
        ],
        exp:"Kırmızı çemberli sayı azami hızdır." }
    ]};
    downloadFile("soru-sablonu.json", JSON.stringify(sample,null,2));
  }

  /* tek bir ham soruyu doğrula & temizle -> {ok, q} | {ok:false, reason} */
  function normalizeImported(r){
    if(!r || typeof r!=="object") return {ok:false, reason:"nesne değil"};
    const cat=String(r.cat||"").trim();
    if(!CATEGORIES[cat]) return {ok:false, reason:`geçersiz kategori "${cat}"`};
    const q=String(r.q||"").trim(), qTr=String(r.qTr||"").trim(), exp=String(r.exp||"").trim();
    if(!q) return {ok:false, reason:"Almanca soru (q) boş"};
    if(!qTr) return {ok:false, reason:"Türkçe çeviri (qTr) boş"};
    if(!exp) return {ok:false, reason:"açıklama (exp) boş"};
    if(!Array.isArray(r.answers)) return {ok:false, reason:"answers bir dizi değil"};
    const answers=r.answers.map(a=>({ de:String((a&&a.de)||"").trim(), tr:String((a&&a.tr)||"").trim(), ok:!!(a&&a.ok) })).filter(a=>a.de);
    if(answers.length<2) return {ok:false, reason:"en az 2 şık gerekli"};
    if(!answers.some(a=>a.ok)) return {ok:false, reason:"en az 1 doğru şık gerekli"};
    let diff=parseInt(r.diff,10); if(![1,2,3].includes(diff)) diff=2;
    const out={ cat, q, qTr, exp, answers, diff };
    if(r.img && SIGNS[r.img]) out.img=r.img;
    return {ok:true, q:out};
  }

  function importFromText(text){
    let parsed;
    try{ parsed=JSON.parse(text); }
    catch(e){ alert("Dosya okunamadı: geçerli bir JSON değil.\n\n" + e.message); return; }
    const arr = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.questions) ? parsed.questions : null);
    if(!arr){ alert("Beklenen biçim bulunamadı. Dosya bir soru dizisi ya da { \"questions\": [...] } olmalı."); return; }
    const clean=[]; const errors=[];
    arr.forEach((raw,i)=>{ const r=normalizeImported(raw); if(r.ok) clean.push(r.q); else errors.push(`#${i+1}: ${r.reason}`); });
    if(!clean.length){
      alert("Hiç geçerli soru bulunamadı.\n\nİlk hatalar:\n• " + errors.slice(0,8).join("\n• "));
      return;
    }
    const msg = `İçe aktarılacak: ${clean.length} geçerli soru` + (errors.length?`\nAtlanacak (hatalı): ${errors.length}`:"") + `\n\nDevam edilsin mi?`;
    if(!confirm(msg)) return;
    Store.addCustomBulk(clean);
    let summary = `✅ ${clean.length} soru eklendi.`;
    if(errors.length) summary += `\n⚠️ ${errors.length} soru atlandı:\n• ` + errors.slice(0,10).join("\n• ") + (errors.length>10?`\n• ... (+${errors.length-10})`:"");
    alert(summary);
    Manage();
  }

  function pickImportFile(){
    const inp=document.createElement("input");
    inp.type="file"; inp.accept=".json,application/json";
    inp.onchange=()=>{ const f=inp.files&&inp.files[0]; if(!f) return;
      const rd=new FileReader(); rd.onload=()=>importFromText(String(rd.result)); rd.readAsText(f); };
    inp.click();
  }

  function Manage(){
    app.innerHTML="";
    const all = allQuestions();
    const builtIn = all.filter(q=>!q.custom).length;
    const mine    = all.filter(q=>q.custom).length;
    const hidden  = all.filter(q=>Store.isDisabled(q.id)).length;

    const catOpts = `<option value="__all">Tüm kategoriler</option>` +
      Object.entries(CATEGORIES).map(([k,c])=>`<option value="${k}">${c.tr}</option>`).join("");

    app.appendChild(el(`<section class="screen">
      <div class="row spread" style="align-items:flex-end">
        <div>
          <h1 style="margin-bottom:2px">🗃️ Soru Havuzu</h1>
          <p class="lead" style="margin:0">Hazır ve kendi sorularını yönet. Sınav ve alıştırmalar bu havuzdan (gizli olmayanlar) rastgele soru çeker.</p>
        </div>
        <button class="btn primary big" id="addBtn">➕ Yeni Soru Ekle</button>
      </div>

      <div class="row" style="margin-top:14px;gap:8px;flex-wrap:wrap">
        <button class="btn ghost" id="impBtn">⬆️ İçe Aktar (JSON)</button>
        <button class="btn ghost" id="expBtn">⬇️ Sorularımı Dışa Aktar</button>
        <button class="btn ghost" id="tplBtn">📄 Örnek Şablon İndir</button>
      </div>

      <div class="grid cols-3" style="margin:18px 0">
        <div class="card stat"><span class="num">${all.length}</span><span class="lbl">Toplam soru</span></div>
        <div class="card stat"><span class="num">${mine}</span><span class="lbl">Senin eklediğin</span></div>
        <div class="card stat"><span class="num" style="color:${hidden?'#d97706':'#7a869c'}">${hidden}</span><span class="lbl">Havuzda gizli</span></div>
      </div>

      <div class="card" style="padding:16px">
        <div class="row" id="srcbar" style="margin-bottom:12px">
          ${srcChip("all","Tümü",all.length)}
          ${srcChip("builtin","Hazır",builtIn)}
          ${srcChip("mine","Senin",mine)}
          ${srcChip("hidden","Gizli",hidden)}
        </div>
        <div class="row" style="gap:10px">
          <select id="catFilter" class="search" style="margin:0;max-width:260px">${catOpts}</select>
          <input id="qSearch" class="search" style="margin:0;flex:1;min-width:200px" placeholder="🔎 Soru içinde ara (Almanca/Türkçe)..." />
        </div>
      </div>

      <div id="qlist" style="margin-top:16px;display:grid;gap:12px"></div>
    </section>`));

    // filtre durumunu geri yükle
    $("#catFilter").value = MANAGE.cat;
    $("#qSearch").value = MANAGE.term;
    syncSrcChips();

    $("#addBtn").onclick = ()=> QuestionForm(null);
    $("#impBtn").onclick = pickImportFile;
    $("#expBtn").onclick = exportCustom;
    $("#tplBtn").onclick = downloadTemplate;
    $("#srcbar").querySelectorAll("[data-src]").forEach(b=> b.onclick=()=>{ MANAGE.src=b.dataset.src; syncSrcChips(); renderList(); });
    $("#catFilter").onchange = (e)=>{ MANAGE.cat=e.target.value; renderList(); };
    $("#qSearch").oninput   = (e)=>{ MANAGE.term=e.target.value; renderList(); };

    function syncSrcChips(){
      $("#srcbar").querySelectorAll("[data-src]").forEach(b=>{
        b.className = "btn " + (b.dataset.src===MANAGE.src ? "primary" : "ghost");
      });
    }

    function renderList(){
      const t = MANAGE.term.trim().toLowerCase();
      let list = allQuestions();
      if(MANAGE.src==="builtin") list=list.filter(q=>!q.custom);
      if(MANAGE.src==="mine")    list=list.filter(q=>q.custom);
      if(MANAGE.src==="hidden")  list=list.filter(q=>Store.isDisabled(q.id));
      if(MANAGE.cat!=="__all")   list=list.filter(q=>q.cat===MANAGE.cat);
      if(t) list=list.filter(q=>((q.q||"")+" "+(q.qTr||"")).toLowerCase().includes(t));

      const box=$("#qlist");
      if(!list.length){ box.innerHTML=`<div class="card center muted">Bu filtreye uyan soru yok.</div>`; return; }

      box.innerHTML="";
      list.forEach(q=>{
        const c=CATEGORIES[q.cat]||{tr:q.cat,icon:"❓"};
        const correct=(q.answers||[]).filter(a=>a.ok).length;
        const disabled=Store.isDisabled(q.id);
        const card=el(`<div class="card qrow ${disabled?'is-hidden':''}" style="padding:16px">
          <div class="q-head" style="margin-bottom:6px">
            <span class="pill blue">${c.icon} ${esc(c.tr)}</span>
            <span class="row" style="gap:6px">
              ${q.custom?'<span class="pill" style="background:#eef0ff;color:#4f46e5;border-color:#d8dcff">✍️ Senin</span>':'<span class="pill">📘 Hazır</span>'}
              ${disabled?'<span class="pill" style="background:#fff6e6;color:#92560a;border-color:#f3d9a6">🚫 Gizli</span>':''}
              <span class="pill ${diffClass(q.diff)}">${diffLabel(q.diff)}</span>
            </span>
          </div>
          <div style="font-weight:700;font-family:var(--ff-head);font-size:15.5px">${esc(q.q)}</div>
          <div class="muted" style="font-size:14px;margin:2px 0 8px">🇹🇷 ${esc(q.qTr)}</div>
          <div class="muted" style="font-size:12.5px">${(q.answers||[]).length} şık · ${correct} doğru cevap${q.img?(' · 🚸 '+esc(q.img)):''}</div>
          <hr class="sep" style="margin:12px 0"/>
          <div class="row" style="gap:8px">
            <button class="btn ghost" data-act="prev">👁️ Önizle</button>
            ${q.custom?`<button class="btn ghost" data-act="edit">✏️ Düzenle</button>`:""}
            <button class="btn ghost" data-act="toggle">${disabled?"✅ Havuza Al":"🚫 Havuzdan Gizle"}</button>
            ${q.custom?`<button class="btn ghost" data-act="del" style="margin-left:auto;color:#e11d48">🗑️ Sil</button>`:""}
          </div>
        </div>`);
        card.querySelector('[data-act="prev"]').onclick=()=>previewQuestion(q);
        const e=card.querySelector('[data-act="edit"]'); if(e) e.onclick=()=>QuestionForm(q.id);
        card.querySelector('[data-act="toggle"]').onclick=()=>{ Store.toggleDisabled(q.id); Manage(); };
        const d=card.querySelector('[data-act="del"]'); if(d) d.onclick=()=>{
          if(confirm("Bu soruyu kalıcı olarak silmek istediğine emin misin?\n\n«"+q.q+"»")){ Store.deleteCustom(q.id); Manage(); }
        };
        box.appendChild(card);
      });
    }
    renderList();
  }
  function srcChip(id,label,n){ return `<button class="btn ghost" data-src="${id}">${label} <b style="opacity:.7">${n}</b></button>`; }

  /* salt-okunur soru önizlemesi (doğru cevaplar yeşil) */
  function staticQuestionHtml(q){
    const c=CATEGORIES[q.cat]||{tr:q.cat,icon:"❓"};
    const ans=(q.answers||[]).map((a,i)=>{
      const L=String.fromCharCode(65+i);
      const cls=a.ok?"answer correct disabled":"answer disabled";
      return `<div class="${cls}">
        <span class="box"><b>${L}</b><svg class="tick" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <span class="a-text"><span class="a-de">${esc(a.de||"")}</span>${a.tr?`<span class="a-tr">${esc(a.tr)}</span>`:""}</span></div>`;
    }).join("");
    return `<div class="q-head"><span class="pill">${c.icon} ${esc(c.tr)}</span><span class="pill ${diffClass(q.diff)}">${diffLabel(q.diff)}</span></div>
      ${q.img&&SIGNS[q.img]?`<div class="q-sign">${sign(q.img)}</div>`:""}
      <p class="q-de">${esc(q.q||"(soru metni yok)")}</p>
      ${q.qTr?`<p class="q-tr">🇹🇷 ${esc(q.qTr)}</p>`:""}
      <div class="answers">${ans||'<div class="muted">Henüz şık yok</div>'}</div>
      ${q.exp?`<div class="explain ok"><h4>Açıklama</h4><p>${esc(q.exp)}</p></div>`:""}`;
  }

  function previewQuestion(q){
    const m=el(`<div class="modal-backdrop"><div class="modal" style="max-width:560px;text-align:left">
      <button class="modal-x" aria-label="Kapat">✕</button>
      ${staticQuestionHtml(q)}
    </div></div>`);
    const close=()=>m.remove();
    m.onclick=(e)=>{ if(e.target===m) close(); };
    m.querySelector(".modal-x").onclick=close;
    document.body.appendChild(m);
  }

  /* ============================================================
     SORU EKLE / DÜZENLE FORMU (canlı önizleme + doğrulama)
     ============================================================ */
  function QuestionForm(editId){
    const editing = editId!=null;
    const src = editing ? Store.customById(editId) : null;
    // çalışma kopyası
    const draft = {
      cat: src?src.cat : "verkehrszeichen",
      diff: src?src.diff : 1,
      img: src?(src.img||"") : "",
      q: src?src.q : "",
      qTr: src?src.qTr : "",
      exp: src?src.exp : "",
      answers: src? src.answers.map(a=>({de:a.de,tr:a.tr,ok:!!a.ok})) : [{de:"",tr:"",ok:false},{de:"",tr:"",ok:false},{de:"",tr:"",ok:false},{de:"",tr:"",ok:false}]
    };

    const catOpts = Object.entries(CATEGORIES).map(([k,c])=>`<option value="${k}" ${k===draft.cat?"selected":""}>${c.icon} ${c.tr}</option>`).join("");
    const diffOpts = [[1,"Kolay"],[2,"Orta"],[3,"Zor"]].map(([v,l])=>`<option value="${v}" ${v===draft.diff?"selected":""}>${l}</option>`).join("");
    const signOpts = `<option value="">— Görsel yok —</option>` +
      SIGN_CATALOG.map(s=>`<option value="${s.id}" ${s.id===draft.img?"selected":""}>${s.tr} (${s.de})</option>`).join("");

    app.innerHTML="";
    app.appendChild(el(`<section class="screen">
      <div class="row spread">
        <h1>${editing?"✏️ Soruyu Düzenle":"➕ Yeni Soru Ekle"}</h1>
        <button class="btn ghost" id="cancel">← Vazgeç</button>
      </div>
      <p class="lead">Almanca soru, Türkçe çeviri, şıklar ve Türkçe açıklamayı gir. Sağda canlı önizlemeyi görürsün.
      Kaydetmeden önce form otomatik kontrol edilir.</p>

      <div class="form-wrap">
        <div class="card form-col">
          <div class="grid cols-3" style="gap:12px">
            <label class="fld"><span>Kategori</span><select id="f_cat" class="inp">${catOpts}</select></label>
            <label class="fld"><span>Zorluk</span><select id="f_diff" class="inp">${diffOpts}</select></label>
            <label class="fld"><span>Trafik işareti (ops.)</span><select id="f_img" class="inp">${signOpts}</select></label>
          </div>

          <label class="fld"><span>Almanca soru *</span>
            <textarea id="f_q" class="inp" rows="2" placeholder="Was bedeutet dieses Verkehrszeichen?">${esc(draft.q)}</textarea></label>
          <label class="fld"><span>Türkçe çeviri *</span>
            <textarea id="f_qtr" class="inp" rows="2" placeholder="Bu trafik işareti ne anlama gelir?">${esc(draft.qTr)}</textarea></label>

          <div class="fld">
            <span>Şıklar * <small class="muted">(en az 2 şık, en az 1 doğru — doğru olanı işaretle)</small></span>
            <div id="ansList" class="ans-list"></div>
            <button class="btn ghost" id="addAns" style="margin-top:8px">➕ Şık ekle</button>
          </div>

          <label class="fld"><span>Türkçe açıklama *</span>
            <textarea id="f_exp" class="inp" rows="3" placeholder="Neden bu cevap doğru? Kuralı kısaca açıkla.">${esc(draft.exp)}</textarea></label>

          <div id="formErr"></div>
          <div class="row" style="margin-top:8px">
            <button class="btn primary big" id="save">💾 ${editing?"Değişiklikleri Kaydet":"Soruyu Kaydet"}</button>
            <button class="btn ghost" id="cancel2">İptal</button>
          </div>
        </div>

        <div class="card form-col preview-col">
          <h4 style="margin-top:0;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;font-size:12.5px">Canlı Önizleme</h4>
          <div id="preview"></div>
        </div>
      </div>
    </section>`));

    const ansList=$("#ansList");
    function renderAns(){
      ansList.innerHTML="";
      draft.answers.forEach((a,i)=>{
        const row=el(`<div class="ans-row">
          <label class="ans-ok" title="Doğru şık">
            <input type="checkbox" ${a.ok?"checked":""} data-k="ok"><span>${String.fromCharCode(65+i)}</span>
          </label>
          <div class="ans-inputs">
            <input class="inp" data-k="de" placeholder="Almanca şık" value="${esc(a.de)}">
            <input class="inp" data-k="tr" placeholder="Türkçe karşılığı" value="${esc(a.tr)}">
          </div>
          <button class="ans-del" title="Şıkkı sil" ${draft.answers.length<=2?"disabled":""}>🗑️</button>
        </div>`);
        row.querySelector('[data-k="ok"]').onchange=(e)=>{ draft.answers[i].ok=e.target.checked; updatePreview(); };
        row.querySelector('[data-k="de"]').oninput=(e)=>{ draft.answers[i].de=e.target.value; updatePreview(); };
        row.querySelector('[data-k="tr"]').oninput=(e)=>{ draft.answers[i].tr=e.target.value; updatePreview(); };
        row.querySelector('.ans-del').onclick=()=>{ if(draft.answers.length>2){ draft.answers.splice(i,1); renderAns(); updatePreview(); } };
        ansList.appendChild(row);
      });
      $("#addAns").disabled = draft.answers.length>=6;
    }
    function collect(){
      draft.cat=$("#f_cat").value;
      draft.diff=parseInt($("#f_diff").value,10);
      draft.img=$("#f_img").value;
      draft.q=$("#f_q").value;
      draft.qTr=$("#f_qtr").value;
      draft.exp=$("#f_exp").value;
    }
    function updatePreview(){
      collect();
      $("#preview").innerHTML = staticQuestionHtml(draft);
    }

    // alanları bağla
    ["f_cat","f_diff","f_img","f_q","f_qtr","f_exp"].forEach(id=>{
      const node=$("#"+id);
      node.addEventListener(node.tagName==="SELECT"?"change":"input", updatePreview);
    });
    $("#addAns").onclick=()=>{ if(draft.answers.length<6){ draft.answers.push({de:"",tr:"",ok:false}); renderAns(); } };
    $("#cancel").onclick=$("#cancel2").onclick=()=>{ if(confirm("Vazgeçilsin mi? Kaydedilmeyen değişiklikler kaybolur.")) go("manage"); };

    $("#save").onclick=()=>{
      collect();
      const errs=validateDraft(draft);
      const box=$("#formErr");
      if(errs.length){
        box.innerHTML=`<div class="form-error"><b>Lütfen düzelt:</b><ul>${errs.map(e=>`<li>${esc(e)}</li>`).join("")}</ul></div>`;
        box.scrollIntoView({behavior:"smooth",block:"center"});
        return;
      }
      // temizlenmiş kayıt: boş şıkları at, alanları kırp
      const clean={
        cat:draft.cat, diff:draft.diff, img:draft.img||undefined,
        q:draft.q.trim(), qTr:draft.qTr.trim(), exp:draft.exp.trim(),
        answers:draft.answers.filter(a=>a.de.trim()).map(a=>({de:a.de.trim(),tr:a.tr.trim(),ok:!!a.ok}))
      };
      if(editing) Store.updateCustom(editId, clean); else Store.addCustom(clean);
      go("manage");
    };

    renderAns();
    updatePreview();
  }

  function validateDraft(d){
    const e=[];
    if(!d.q.trim()) e.push("Almanca soru metni boş olamaz.");
    if(!d.qTr.trim()) e.push("Türkçe çeviri boş olamaz.");
    if(!d.exp.trim()) e.push("Türkçe açıklama boş olamaz.");
    const filled=d.answers.filter(a=>a.de.trim());
    if(filled.length<2) e.push("En az 2 şık (Almanca metni dolu) gerekir.");
    const correct=filled.filter(a=>a.ok);
    if(correct.length<1) e.push("En az 1 şıkkı 'doğru' olarak işaretlemelisin.");
    if(d.answers.some(a=>a.ok && !a.de.trim())) e.push("Doğru işaretlenen bir şıkkın Almanca metni boş.");
    if(filled.some(a=>!a.tr.trim())) e.push("Her dolu şıkkın Türkçe karşılığını da yaz (öğrenci için gerekli).");
    return e;
  }

  /* ============================================================
     İSTATİSTİK
     ============================================================ */
  function Stats(){
    const o=Store.overall();
    const exams=Store.exams;
    const pool=activeQuestions();
    app.innerHTML="";
    const catRows=Object.entries(CATEGORIES).map(([key,c])=>{
      const qs=pool.filter(q=>q.cat===key);
      let seen=0,correct=0;
      qs.forEach(q=>{const s=Store.stat(q.id);seen+=s.seen;correct+=s.correct;});
      const pct=seen?Math.round(correct/seen*100):0;
      return `<div class="cat-row">
        <div class="name">${c.icon} ${c.tr}</div>
        <div class="pct">${seen?('%'+pct):'—'}</div>
        <div class="progress" style="grid-column:1/-1"><i style="width:${pct}%"></i></div>
      </div>`;
    }).join("");

    const examRows = exams.length? exams.map(e=>`<tr>
        <td>${new Date(e.date).toLocaleString("tr-TR")}</td>
        <td>${e.correct}/${e.total}</td>
        <td>%${e.pct}</td>
        <td><span class="pill ${e.passed?'green':'red'}">${e.passed?'Geçti':'Kaldı'}</span></td>
      </tr>`).join("") : `<tr><td colspan="4" class="muted">Henüz sınav yapılmadı.</td></tr>`;

    app.appendChild(el(`<section class="screen">
      <h1>📊 İstatistik</h1>
      <div class="grid cols-3">
        <div class="card stat"><span class="num">%${o.pct}</span><span class="lbl">Genel başarı</span></div>
        <div class="card stat"><span class="num">${o.seen}</span><span class="lbl">Çözülen soru (tekrarlı)</span></div>
        <div class="card stat"><span class="num">${pool.length}</span><span class="lbl">Aktif soru havuzu</span></div>
      </div>

      <div class="card" style="margin-top:16px">
        <h3>Kategoriye göre başarı</h3>
        <div class="cat-list" style="margin-top:10px">${catRows}</div>
      </div>

      <div class="card" style="margin-top:16px;overflow:auto">
        <h3>Son sınavlar</h3>
        <table class="vocab-table" style="margin-top:8px">
          <thead><tr><th>Tarih</th><th>Doğru</th><th>Yüzde</th><th>Sonuç</th></tr></thead>
          <tbody>${examRows}</tbody>
        </table>
      </div>

      <div class="row" style="margin-top:16px">
        <button class="btn red" id="reset">⚠️ İlerlemeyi Sıfırla</button>
      </div>
      <p class="muted" style="font-size:12.5px;margin-top:8px">Bu işlem yalnızca çözüm istatistiklerini ve sınav geçmişini siler. Eklediğin sorular korunur.</p>
    </section>`));
    $("#reset").onclick=()=>{ if(confirm("Çözüm istatistikleri ve sınav geçmişi silinsin mi?\n(Eklediğin sorular korunur.) Bu geri alınamaz.")){Store.resetProgress();Stats();} };
  }

  /* ============================================================
     YARDIM
     ============================================================ */
  function Help(){
    app.innerHTML="";
    app.appendChild(el(`<section class="screen">
      <h1>❓ Yardım & Nasıl Çalışır?</h1>
      <div class="card">
        <h3>Önerilen çalışma yolu</h3>
        <ol>
          <li><b>🗂️ Kelimeler:</b> Önce trafik terimlerini öğren (Almanca-Türkçe kartlar).</li>
          <li><b>🚸 İşaretler:</b> Trafik işaretlerini adı ve anlamıyla tanı.</li>
          <li><b>📚 Öğren:</b> Kategori kategori soruları açıklamalarıyla oku.</li>
          <li><b>✍️ Alıştırma:</b> Soru çöz, "Kontrol Et" ile anında geri bildirim al.</li>
          <li><b>⏱️ Sınav:</b> Hazır olunca süreli sınav simülasyonuna gir.</li>
          <li><b>📊 İstatistik:</b> Zayıf kategorilerini gör, oraya yüklen.</li>
        </ol>
      </div>
      <div class="card" style="margin-top:14px">
        <h3>Sık sorulanlar</h3>
        <p><b>Birden fazla doğru şık olur mu?</b> Evet. Gerçek sınavdaki gibi bazı sorularda
        birkaç şık doğrudur. Doğru saymak için <b>tüm doğruları</b> işaretle, yanlışları işaretleme.</p>
        <p><b>Kendi sorumu ekleyebilir miyim?</b> Evet. <b>🗃️ Soru Havuzu → ➕ Yeni Soru Ekle</b> ile her kategoriye
        kendi sorunu ekleyebilir, kendi sorularını düzenleyip silebilirsin. Eklediğin sorular alıştırma ve sınava da karışır.</p>
        <p><b>Hazır soruları silebilir miyim?</b> Hazır sorular silinmez (yanlışlıkla kaybolmasın diye) ama
        <b>"Havuzdan Gizle"</b> ile sınav/alıştırma dışında bırakabilir, istediğinde tekrar açabilirsin.</p>
        <p><b>Toplu soru ekleyebilir miyim (JSON)?</b> Evet. <b>🗃️ Soru Havuzu</b>'nda <b>"📄 Örnek Şablon İndir"</b> ile biçimi gör,
        kendi sorularını aynı biçimde hazırlayıp <b>"⬆️ İçe Aktar"</b> ile yükle. <b>"⬇️ Dışa Aktar"</b> ile sorularını yedekleyip
        başka cihaza taşıyabilirsin. İçe aktarmada hatalı sorular otomatik atlanır ve sana özet rapor verilir.</p>
        <p><b>Başka sitelerin/uygulamaların sorularını kopyalayabilir miyim?</b> Resmî sınav katalogu ve ticari sitelerin
        soruları <b>teliflidir</b>; bunları kopyalamak yasal değildir. Yalnızca kullanım hakkına sahip olduğun ya da kendi
        yazdığın soruları içe aktar.</p>
        <p><b>Verilerim nerede?</b> İlerlemen ve eklediğin sorular yalnızca bu tarayıcıda (localStorage) saklanır; internete gitmez.
        Tarayıcı verisini silersen bunlar da silinir.</p>
        <p><b>İnternet gerekir mi?</b> Hayır. <span class="kbd">index.html</span> dosyasını çift tıklayıp çevrimdışı kullanabilirsin.</p>
        <p><b>Çalışma kâğıdı (PDF) var mı?</b> Evet. <span class="kbd">arbeitsblatt.html</span> dosyasını aç,
        tarayıcıdan <span class="kbd">Ctrl</span>+<span class="kbd">P</span> ile yazdır/PDF kaydet.</p>
      </div>
      <div class="card" style="margin-top:14px">
        <h3>Bazı temel kurallar (özet)</h3>
        <ul>
          <li>Hız: Ortsgebiet <b>50</b>, Freiland <b>100</b>, Autobahn <b>130</b> km/sa.</li>
          <li>Alkol: genel <b>0,5</b> ‰; deneme süresinde <b>0,1</b> ‰.</li>
          <li>İşaretsiz kavşakta <b>sağdan gelen</b> önceliklidir (Rechtsregel).</li>
          <li>Otoyolda tıkanmada <b>Rettungsgasse</b> oluştur.</li>
          <li>Zorunlu donanım: üçgen, ilk yardım çantası, reflektörlü yelek.</li>
        </ul>
      </div>
      <div class="notice" style="margin-top:14px">
        Bu uygulama eğitim amaçlıdır. Kesin ve güncel kurallar için Avusturya resmî kaynaklarını
        (ÖAMTC, ARBÖ, bmk.gv.at) ve sürücü kursunu (Fahrschule) esas al.
      </div>
    </section>`));
  }

  /* ============================================================
     ORTAK PARÇALAR
     ============================================================ */
  function qBlock(q,learn){
    // şıkları sabit bir sıraya kilitle (her render aynı kalsın diye q._order)
    if(!q._order) q._order = shuffle(q.answers);
    const ans=q._order.map((a,idx)=>answerHtml(a,false,false,idx)).join("");
    return `
      <div class="q-head">
        <span class="pill">${CATEGORIES[q.cat].icon} ${CATEGORIES[q.cat].tr}</span>
        <span class="pill ${diffClass(q.diff)}">${diffLabel(q.diff)}</span>
      </div>
      ${q.img?`<div class="q-sign">${sign(q.img)}</div>`:""}
      <p class="q-de">${esc(q.q)}</p>
      ${showTr()?`<p class="q-tr">🇹🇷 ${esc(q.qTr)}</p>`:""}
      <div class="answers">${ans}</div>`;
  }
  function answerHtml(a,picked,review,idx){
    const letter = (idx==null) ? "" : String.fromCharCode(65+idx);
    return `<div class="answer ${picked?'sel':''}">
      <span class="box" data-letter="${letter}"><b>${letter}</b><svg class="tick" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <span class="a-text">
        <span class="a-de">${esc(a.de)}</span>
        ${showTr()?`<span class="a-tr">${esc(a.tr)}</span>`:""}
      </span></div>`;
  }
  function diffClass(d){return d>=3?"red":d===2?"blue":"green";}
  function diffLabel(d){return d>=3?"Zor":d===2?"Orta":"Kolay";}

  function dots(state){
    const s=state.list.map((_,idx)=>{
      const done=state.answers[idx]&&state.answers[idx].length;
      return `<span class="${done?'done':''} ${idx===state.i?'cur':''}"></span>`;
    }).join("");
    return `<div class="dots" style="margin-bottom:12px">${s}</div>`;
  }
  function fmtTime(s){const m=(s/60|0).toString().padStart(2,"0");const r=(s%60).toString().padStart(2,"0");return `${m}:${r}`;}

  /* Türkçe çeviri aç/kapa */
  function trToggle(){
    return `<div class="toggle" id="trToggle">
      <button class="${showTr()?'on':''}" data-tr="1">🇹🇷 Türkçe açık</button>
      <button class="${!showTr()?'on':''}" data-tr="0">🇩🇪 Sadece Almanca</button>
    </div>`;
  }
  function wireTrToggle(rerender){
    const t=$("#trToggle"); if(!t)return;
    t.querySelectorAll("button").forEach(b=>b.onclick=()=>{
      Store.setShowTr(b.dataset.tr==="1"); rerender();
    });
  }

  /* başlat */
  go("home");
})();
