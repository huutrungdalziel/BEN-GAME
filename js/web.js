/* Bản chạy trên web thường: dùng nhận diện giọng nói có sẵn của trình duyệt (Chrome, Edge, Safari).
   Trình duyệt không hỗ trợ thì game tự chuyển sang cho gõ chữ. */
const WebSpeech = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return null;
  const on = { partial() { }, final() { }, state() { }, error() { } }; let rec = null, stopping = null;
  return {
    onPartial: f => { on.partial = f; }, onFinal: f => { on.final = f; }, onState: f => { on.state = f; }, onError: f => { on.error = f; },
    start: ({ language }) => new Promise((ok, no) => {
      if (rec) { try { rec.abort(); } catch (e) { } }
      const r = rec = new SR(); let started = false, seen = 0;
      r.lang = language; r.interimResults = true; r.maxAlternatives = 1; r.continuous = !/android/i.test(navigator.userAgent);
      r.onstart = () => { started = true; ok(); on.state({ state: 'listening' }); };
      r.onresult = e => { if (rec !== r) return; let part = ''; for (let i = seen; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) { if (i === seen) { seen++; on.final({ text: t }); } } else part += ' ' + t; } if (part) on.partial({ text: part.trim() }); };
      r.onerror = e => { const code = { 'not-allowed': 'not_granted', 'service-not-allowed': 'unavailable', 'language-not-supported': 'unavailable', network: 'network', 'audio-capture': 'no_mic' }[e.error]; if (!started) no(Object.assign(new Error(e.error), { code: code || 'busy' })); else if (code) on.error(code); };
      r.onend = () => { if (rec === r) rec = null; if (!started) no(Object.assign(new Error('ended'), { code: 'busy' })); if (stopping) { stopping(); stopping = null; } else on.state({ state: 'idle' }); };
      try { r.start(); } catch (e) { rec = null; no(Object.assign(e, { code: 'busy' })); }
    }),
    stop: () => new Promise(ok => { if (!rec) return ok(); stopping = ok; try { rec.stop(); } catch (e) { stopping = null; ok(); } })
  };
})();
