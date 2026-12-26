// ---- Tabs + share buttons ----
window.shareRow = function (url, title) {
  const u = encodeURIComponent(url), t = encodeURIComponent(title), sw = lang === 'sw';
  const bar = document.createElement('div'); bar.className = 'sharebar';
  const nets = [
    ['wa', 'WhatsApp', 'fa-brands fa-whatsapp', 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url)],
    ['tg', 'Telegram', 'fa-brands fa-telegram', 'https://t.me/share/url?url=' + u + '&text=' + t],
    ['fb', 'Facebook', 'fa-brands fa-facebook-f', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
    ['xx', 'X', 'fa-brands fa-x-twitter', 'https://twitter.com/intent/tweet?text=' + t + '&url=' + u],
    ['li', 'LinkedIn', 'fa-brands fa-linkedin-in', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u],
    ['em', 'Email', 'fa-solid fa-envelope', 'mailto:?subject=' + t + '&body=' + u],
    ['cp', sw ? 'Nakili' : 'Copy', 'fa-solid fa-link', '']
  ];
  nets.forEach(([k, name, icon, href]) => {
    const e = document.createElement(href ? 'a' : 'button');
    if (href) { e.href = href; if (k !== 'em') { e.target = '_blank'; e.rel = 'noopener noreferrer'; } } else e.type = 'button';
    e.className = 'sh ' + k;
    e.innerHTML = '<i class="' + icon + '" aria-hidden="true"></i><span>' + name + '</span>';
    if (!href) e.onclick = async () => {
      try { await navigator.clipboard.writeText(url); e.lastChild.textContent = sw ? 'Imenakiliwa' : 'Copied'; }
      catch (x) { window.prompt(sw ? 'Nakili kiungo hiki:' : 'Copy this link:', url); }
    };
    bar.appendChild(e);
  });
  return bar;
};
(function () {
  const VIEWS = { check: ['top', 'check', 'watch', 'checklist'], learn: ['spot', 'quiz', 'who', 'signs', 'tools'], news: ['news'], articles: ['articles'], help: ['help', 'about'] };
  function go() {
    const id = location.hash.slice(1);
    const view = id.startsWith('a-') ? 'articles' : Object.keys(VIEWS).find(v => v === id || VIEWS[v].includes(id)) || 'check';
    Object.entries(VIEWS).forEach(([v, ids]) => ids.forEach(i => document.getElementById(i).classList.toggle('off', v !== view)));
    document.querySelectorAll('.tabs a').forEach(a => a.getAttribute('href') === '#' + view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const target = document.getElementById(id);
    if (!target || id === view || id === 'top') scrollTo({ top: 0, behavior: 'instant' });
    else if (!id.startsWith('a-')) target.scrollIntoView();
  }
  addEventListener('hashchange', go);
  go();
  window.refreshShare = () => {
    const box = document.getElementById('sharesite');
    document.getElementById('share-h').textContent = lang === 'sw' ? 'Shiriki CheckFirst' : 'Share CheckFirst';
    box.replaceChildren(shareRow(location.href.split('#')[0], lang === 'sw' ? 'Ikague kabla ya kuisambaza' : 'Check it before you share it'));
  };
  refreshShare();
})();
