/* =====================================================================
   storage.js – Kullanıcı ilerlemesini tarayıcıda (localStorage) saklar.
   Sunucu/internet gerekmez. Veri sadece bu cihazda tutulur.
   ===================================================================== */
const Store = (() => {
  const KEY = "fahrschule_tr_v1";

  const blank = () => ({
    stats: {},            // { [questionId]: { seen, correct, wrong } }
    exams: [],            // geçmiş sınav sonuçları
    settings: { showTr: true }, // Türkçe çeviri gösterilsin mi
    vocabKnown: [],       // "biliyorum" işaretli kelime indeksleri
    custom: [],           // kullanıcının eklediği sorular (id: "c1", "c2"...)
    customSeq: 0,         // custom id sayacı
    disabled: []          // havuzdan gizlenmiş soru id'leri (string)
  });

  let data = load();

  function load(){
    try{
      const raw = localStorage.getItem(KEY);
      if(!raw) return blank();
      return Object.assign(blank(), JSON.parse(raw));
    }catch(e){ return blank(); }
  }
  function save(){
    try{ localStorage.setItem(KEY, JSON.stringify(data)); }catch(e){}
  }

  return {
    get all(){ return data; },
    get settings(){ return data.settings; },

    record(qid, wasCorrect){
      const s = data.stats[qid] || { seen:0, correct:0, wrong:0 };
      s.seen++;
      if(wasCorrect){ s.correct++; } else { s.wrong++; }
      data.stats[qid] = s;
      save();
    },

    stat(qid){ return data.stats[qid] || { seen:0, correct:0, wrong:0 }; },

    /* ---------- KULLANICI SORULARI (custom) ---------- */
    get custom(){ return data.custom.slice(); },
    customById(id){ return data.custom.find(q => String(q.id) === String(id)) || null; },
    addCustom(q){
      data.customSeq = (data.customSeq || 0) + 1;
      q.id = "c" + data.customSeq;
      q.custom = true;
      data.custom.push(q);
      save();
      return q.id;
    },
    addCustomBulk(arr){
      arr.forEach(q=>{
        data.customSeq = (data.customSeq || 0) + 1;
        q.id = "c" + data.customSeq;
        q.custom = true;
        data.custom.push(q);
      });
      save();
      return arr.length;
    },
    updateCustom(id, q){
      const i = data.custom.findIndex(x => String(x.id) === String(id));
      if(i > -1){ q.id = data.custom[i].id; q.custom = true; data.custom[i] = q; save(); return true; }
      return false;
    },
    deleteCustom(id){
      data.custom = data.custom.filter(q => String(q.id) !== String(id));
      data.disabled = data.disabled.filter(d => d !== String(id));
      if(data.stats[id]) delete data.stats[id];
      save();
    },

    /* ---------- HAVUZDA GİZLE / GÖSTER ---------- */
    isDisabled(id){ return data.disabled.includes(String(id)); },
    toggleDisabled(id){
      id = String(id);
      const i = data.disabled.indexOf(id);
      if(i > -1) data.disabled.splice(i, 1); else data.disabled.push(id);
      save();
    },

    addExam(result){
      data.exams.unshift(result);
      data.exams = data.exams.slice(0, 30); // son 30 sınav
      save();
    },
    get exams(){ return data.exams.slice(); },

    setShowTr(v){ data.settings.showTr = !!v; save(); },

    toggleVocab(i){
      const a = data.vocabKnown;
      const k = a.indexOf(i);
      if(k>-1) a.splice(k,1); else a.push(i);
      save();
    },
    isVocabKnown(i){ return data.vocabKnown.includes(i); },

    /* Sadece ilerlemeyi sıfırlar; kullanıcının eklediği sorular ve
       gizleme tercihleri korunur. */
    resetProgress(){
      data.stats = {};
      data.exams = [];
      data.vocabKnown = [];
      save();
    },

    /* genel başarı yüzdesi */
    overall(){
      let seen=0, correct=0;
      Object.values(data.stats).forEach(s=>{ seen+=s.seen; correct+=s.correct; });
      return { seen, correct, pct: seen? Math.round(correct/seen*100):0 };
    }
  };
})();
