// ---- Scam to watch, examples by group, read aloud ----
// To change the "scam to watch", edit WATCH below (English and Kiswahili).
(function () {
  const WATCH = {
    en: ['“I sent you money by mistake”', 'A message says you received M-PESA and asks you to send it back. Check your balance in the M-PESA app or menu first. Do not send anything.'],
    sw: ['“Nimekutumia pesa kwa makosa”', 'Ujumbe unasema umepokea M-PESA na unakuomba uirudishe. Kwanza angalia salio lako kwenye programu au menyu ya M-PESA. Usitume chochote.']
  };
  const T = {
    en: { watch: 'Scam to watch: ', who: 'Scams you might meet', read: 'Read aloud', stop: 'Stop reading', novoice: 'This device cannot read this language aloud.', groups: [
      ['Students', 'Fake internships, HELB or scholarship messages and hostel deposits. Do not pay to apply.'],
      ['At work', 'Job offers, investment schemes and emails posing as your boss. Confirm by calling a number you already have.'],
      ['Traders', 'Fake M-PESA messages and fake suppliers. Release goods only after your own balance shows the money.'],
      ['Older people and families', 'Calls posing as a bank or a relative in trouble. Hang up and call them back yourself.']] },
    sw: { watch: 'Utapeli wa kuangalia: ', who: 'Utapeli unaoweza kukutana nao', read: 'Soma kwa sauti', stop: 'Acha kusoma', novoice: 'Kifaa hiki hakiwezi kusoma lugha hii kwa sauti.', groups: [
      ['Wanafunzi', 'Nafasi bandia za mafunzo, jumbe za HELB au ufadhili na amana za hosteli. Usilipe ili kuomba.'],
      ['Kazini', 'Ofa za kazi, mipango ya uwekezaji na barua pepe zinazojifanya za bosi wako. Thibitisha kwa kupiga namba uliyo nayo.'],
      ['Wafanyabiashara', 'Jumbe bandia za M-PESA na wauzaji bandia. Toa bidhaa baada tu ya salio lako kuonyesha pesa.'],
      ['Wazee na familia', 'Simu zinazojifanya za benki au jamaa aliye matatani. Kata, kisha mpigie mwenyewe.']] }
  };
  const $ = id => document.getElementById(id), L = () => lang === 'sw' ? 'sw' : 'en', synth = window.speechSynthesis;
  let reading = false;
  function label() { $('readbtn').textContent = T[L()][reading ? 'stop' : 'read']; }
  function stop() { if (synth) synth.cancel(); reading = false; label(); }
  window.refreshHome = () => {
    stop();
    const t = T[L()], w = WATCH[L()];
    $('watch-h').textContent = t.watch + w[0]; $('watch-p').textContent = w[1];
    $('watch-share').replaceChildren(shareRow(location.href.split('#')[0] + '#watch', t.watch + w[0]));
    $('who-h').textContent = t.who;
    $('who-list').innerHTML = t.groups.map(g => '<details class="sources"><summary>' + g[0] + '</summary><p>' + g[1] + '</p></details>').join('');
  };
  $('readbtn').onclick = () => {
    if (reading) return stop();
    const voice = synth && synth.getVoices().find(v => v.lang.toLowerCase().startsWith(L()));
    if (!synth || (L() === 'sw' && !voice)) return alert(T[L()].novoice);
    const parts = [...document.querySelectorAll('main section:not(.off), header:not(.off) .hero-text')]
      .flatMap(s => [...s.querySelectorAll('h1,h2,h3,p,li,summary')]).filter(e => e.offsetParent && e.innerText.trim());
    if (!parts.length) return;
    synth.cancel(); reading = true; label();
    parts.forEach((e, i) => {
      const u = new SpeechSynthesisUtterance(e.innerText);
      u.lang = L() === 'sw' ? 'sw-KE' : 'en-GB'; u.rate = 0.9; if (voice) u.voice = voice;
      if (i === parts.length - 1) u.onend = stop;
      synth.speak(u);
    });
    $('settings').open = false;
  };
  addEventListener('hashchange', () => { stop(); $('settings').open = false; });
  refreshHome();
})();
