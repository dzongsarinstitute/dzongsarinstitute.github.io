// Google Tag Manager loads only after the visitor chooses Accept in the consent popup (_partials/consent.html).
// The choice is kept in localStorage ("dz-consent": granted or denied), not in a cookie. The footer's
// "Cookie settings" reopens the popup. Declining after accepting withdraws consent and reloads the page, because a
// loaded GTM cannot be unloaded; every page seen after a Decline deletes any Google Analytics cookies left behind.
const KEY = 'dz-consent';
let loaded = false;

function load(id) {
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  // The popup asks about analytics only, so Google is told not to use anything for advertising.
  window.gtag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.append(s);
}

function clearGoogleCookies() {
  // Google Analytics sets _ga, _ga_<id> (and _gid, _gat in older set-ups) on the widest domain it can.
  const parts = location.hostname.split('.');
  const domains = parts.map((_, i) => parts.slice(i).join('.')).filter((d) => d.includes('.'));
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_g(a|id|at)/.test(n)).forEach((n) => {
    document.cookie = `${n}=; Max-Age=0; path=/`;
    domains.forEach((d) => { document.cookie = `${n}=; Max-Age=0; path=/; domain=${d}`; });
  });
}

export default function consent() {
  const box = document.getElementById('consent');
  if (!box) return;
  const choice = localStorage.getItem(KEY);
  if (choice === 'granted') load(box.dataset.gtm);
  else if (choice === 'denied') clearGoogleCookies();
  else box.hidden = false;

  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-consent]');
    if (!b) return;
    const before = localStorage.getItem(KEY);
    localStorage.setItem(KEY, b.dataset.consent);
    box.hidden = true;
    if (b.dataset.consent === 'granted') load(box.dataset.gtm);
    else if (before === 'granted') {
      window.gtag('consent', 'update', { analytics_storage: 'denied' });   // no more cookies or hits while leaving
      location.reload();
    }
  });
  document.querySelectorAll('[data-consent-open]').forEach((b) => b.addEventListener('click', () => {
    box.hidden = false;
    box.querySelector('button').focus();
  }));
}
