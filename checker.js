// ---- Message checker + "I've been scammed" help. Runs in the browser; nothing is sent anywhere. ----
(function () {
  const RULES = [
    [/\b(pin|otp|password|passcode|verification code|nenosiri|namba ya siri)\b/i, 'Mentions a PIN, password or code. Never share these.', 'Inataja PIN, nenosiri au msimbo. Usimpe mtu yeyote.'],
    [/\b(urgent\w*|immediately|right now|today only|expires?|suspended|locked|blocked|haraka|sasa hivi|leo tu|itafungwa)\b/i, 'Pushes you to act fast.', 'Inakushinikiza uchukue hatua haraka.'],
    [/\b(won|winner|prize|reward|giveaway|free|congratulations|umeshinda|zawadi|bure|hongera)\b/i, 'Promises a prize or free money.', 'Inaahidi zawadi au pesa za bure.'],
    [/(send (it )?back|by mistake|reverse|processing fee|registration fee|pay .{0,20}fee|send money|nirudishie|kwa makosa|tuma pesa|lipa)/i, 'Asks you to send or return money.', 'Inakuomba utume au urudishe pesa.'],
    [/(https?:\/\/|www\.|bit\.ly|tinyurl|\b[a-z0-9-]+\.(com|net|xyz|top|info|link|co\.ke)\b)/i, 'Contains a link. Type the official address yourself.', 'Ina kiungo. Andika anwani rasmi mwenyewe.'],
    [/(do ?n[o']t call|do not tell|keep (this )?secret|new number|temporary number|usipige|usimwambie|namba mpya)/i, 'Asks for secrecy or uses a new number.', 'Inaomba siri au inatumia namba mpya.'],
    [/(forward (this )?to|share (this )?with \d|send to \d+|sambaza|tuma kwa watu)/i, 'Asks you to forward it.', 'Inakuomba uisambaze.']
  ];
  const T = {
    en: { h: 'Check a message', lead: 'Paste a suspicious SMS or WhatsApp message. It stays on your device.', label: 'Message', btn: 'Check message', none: 'No common warning signs found. This does not prove it is safe. Still use the 3-step check.', some: 'Warning signs found: ', empty: 'Paste a message first.',
      hh: 'Already sent money or shared a code?', items: ['Contact your bank or mobile money provider now and ask them to stop or reverse the payment.', 'Change your PIN and passwords.', 'On Safaricom, forward the scam message or number to <b>333</b> (free). Safaricom calls only from 0722 000 000.', 'Report to KE-CIRT: <a href="mailto:incidents@ke-cirt.go.ke">incidents@ke-cirt.go.ke</a> or <a href="tel:+254703042700">+254 703 042700</a>.', 'Report to the police and keep screenshots.'] },
    sw: { h: 'Kagua ujumbe', lead: 'Bandika SMS au ujumbe wa WhatsApp unaotia shaka. Unabaki kwenye kifaa chako.', label: 'Ujumbe', btn: 'Kagua ujumbe', none: 'Hakuna dalili za kawaida zilizopatikana. Hii haithibitishi kuwa ni salama. Bado fanya ukaguzi wa hatua 3.', some: 'Dalili za tahadhari: ', empty: 'Bandika ujumbe kwanza.',
      hh: 'Umeshatuma pesa au kutoa msimbo?', items: ['Wasiliana na benki au mtoa huduma wa pesa za simu sasa, uombe malipo yasitishwe au yarudishwe.', 'Badilisha PIN na nywila zako.', 'Ukiwa Safaricom, tuma ujumbe au namba ya tapeli kwa <b>333</b> (bure). Safaricom hupiga simu kutoka 0722 000 000 pekee.', 'Ripoti kwa KE-CIRT: <a href="mailto:incidents@ke-cirt.go.ke">incidents@ke-cirt.go.ke</a> au <a href="tel:+254703042700">+254 703 042700</a>.', 'Ripoti polisi na uhifadhi picha za skrini.'] }
  };
  const $ = id => document.getElementById(id);
  let checked = false;
  const L = () => lang === 'sw' ? 'sw' : 'en';
  function result() {
    const t = T[L()], v = $('msgin').value.trim(), out = $('msgout');
    if (!v) { out.className = ''; out.textContent = t.empty; return; }
    const hits = RULES.filter(r => r[0].test(v));
    out.className = 'result ' + (hits.length ? 'no' : 'note');
    out.innerHTML = hits.length ? '<b>' + t.some + hits.length + '</b><ul>' + hits.map(r => '<li>' + r[L() === 'sw' ? 2 : 1] + '</li>').join('') + '</ul>' : t.none;
  }
  window.refreshChecker = () => {
    const t = T[L()];
    $('ck-h').textContent = t.h; $('ck-lead').textContent = t.lead; $('ck-label').textContent = t.label; $('ck-btn').textContent = t.btn;
    $('help-h').textContent = t.hh; $('help-list').innerHTML = t.items.map(x => '<li>' + x + '</li>').join('');
    if (checked) result();
  };
  $('ck-btn').onclick = () => { checked = true; result(); };
  refreshChecker();
})();
