/* Optional analytics, started only by the consent controller in the exact
 * public portfolio. Direct navigation to this file performs no collection. */
(() => {
  const canonical = 'https://den-2020.github.io/project-portfolio/';
  const gaId = 'G-CZ98KRVHK1';
  const ymId = 115764881;
  if (window.parent === window) return;
  try {
    if (parent.location.origin !== 'https://den-2020.github.io' || parent.location.pathname !== '/project-portfolio/') return;
  } catch { return; }
  let started = false, active = true, ready = false;
  const privacy = () => navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes' || navigator.globalPrivacyControl === true;
  const allowed = () => {
    try {
      const consent = JSON.parse(parent.localStorage.getItem('portfolio_analytics_consent_v3') || 'null');
      return active && !privacy() && consent?.version === 3 && consent.choice === 'accepted'
        && parent.location.origin === 'https://den-2020.github.io' && parent.location.pathname === '/project-portfolio/';
    } catch { return false; }
  };
  const stop = () => {
    active = false;
    window[`ga-disable-${gaId}`] = true;
    if (ready && window.ym) window.ym(ymId, 'destruct');
  };
  window.portfolioAnalyticsStop = stop;
  const load = src => new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.async = true; tag.referrerPolicy = 'no-referrer'; tag.src = src;
    tag.onload = resolve; tag.onerror = reject;
    document.head.appendChild(tag);
  });
  const page = { page_location: canonical, page_referrer: '', page_title: 'Public portfolio' };
  const init = async () => {
    if (started || !allowed()) return;
    started = true;
    window.dataLayer = [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('set', { ...page, allow_google_signals: false, allow_ad_personalization_signals: false });
    window.gtag('js', new Date());
    window.gtag('config', gaId, {
      ...page, send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      ignore_referrer: true, cookie_domain: 'none', cookie_prefix: 'portfolio', cookie_path: '/project-portfolio/',
      cookie_expires: 86400, cookie_update: false, cookie_flags: 'SameSite=Lax;Secure',
    });
    window.ym(ymId, 'init', {
      defer: true, url: canonical, referrer: '', sendTitle: false,
      webvisor: false, clickmap: false, trackLinks: false, trackHash: false,
      accurateTrackBounce: false, ecommerce: false, childIframe: false,
    });
    try {
      await Promise.all([
        load(`https://www.googletagmanager.com/gtag/js?id=${gaId}`),
        load(`https://mc.yandex.ru/metrika/tag.js?id=${ymId}`),
      ]);
      if (!allowed()) { stop(); return; }
      ready = true;
      parent.postMessage('portfolio-analytics-ready', 'https://den-2020.github.io');
    } catch {
      stop(); parent.postMessage('portfolio-analytics-failed', 'https://den-2020.github.io');
    }
  };
  window.addEventListener('message', event => {
    if (event.source !== parent || event.origin !== 'https://den-2020.github.io' || !allowed()) { if (!allowed()) stop(); return; }
    if (event.data === 'portfolio-analytics-start') { void init(); return; }
    if (!ready || event.data?.type !== 'portfolio-analytics-event' || !['page_view', 'project_open'].includes(event.data.name)) return;
    window.gtag('event', event.data.name, { ...page, send_to: gaId });
    if (event.data.name === 'page_view') window.ym(ymId, 'hit', canonical, { title: 'Public portfolio', referer: '' });
    else window.ym(ymId, 'reachGoal', 'project_open');
  });
  parent.postMessage('portfolio-analytics-bootstrap', 'https://den-2020.github.io');
})();
