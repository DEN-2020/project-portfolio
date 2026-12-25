import { projects } from './projects';
import { createProviderFrame, analyticsConfiguration } from './analytics-provider';
export { analyticsConfiguration } from './analytics-provider';

export type AnalyticsEvent = Readonly<{ name: 'page_view' | 'project_open'; page_path: '/project-portfolio/' }>;
export interface AnalyticsDriver { send(event: AnalyticsEvent): void; stop(): void; }
type Choice = 'accepted' | 'rejected' | null;
interface Options {
  enabled?: boolean;
  driverFactory?: (signal: AbortSignal) => AnalyticsDriver | Promise<AnalyticsDriver>;
  getLocation?: () => string;
  privacySignal?: () => boolean;
}
declare global { interface Navigator { globalPrivacyControl?: boolean; } }
export const consentStorageKey = 'portfolio_analytics_consent_v3';
const canonical = 'https://den-2020.github.io/project-portfolio/';
export const isPublicAnalyticsRoute = (value: string) => {
  try { const u = new URL(value); return u.origin === new URL(canonical).origin && u.pathname === '/project-portfolio/'; }
  catch { return false; }
};

export const initAnalytics = (options: Options = {}) => {
  const enabled = options.enabled ?? analyticsConfiguration.enabled;
  const driverFactory = options.driverFactory ?? createProviderFrame;
  const location = options.getLocation ?? (() => window.location.href);
  const privacy = options.privacySignal ?? (() => navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes' || navigator.globalPrivacyControl === true);
  const configured = enabled && Boolean(driverFactory);
  let choice: Choice = null;
  let driver: AnalyticsDriver | null = null;
  let loadingAbort: AbortController | null = null;
  let generation = 0, starting = false, pageSent = false, disposed = false;
  let previousFocus: HTMLElement | null = null;
  const readChoice = (): Choice => {
    try { const v = JSON.parse(localStorage.getItem(consentStorageKey) || 'null'); return v?.version === 3 && ['accepted','rejected'].includes(v.choice) ? v.choice : null; }
    catch { return choice; }
  };
  choice = readChoice();
  const permitted = () => !disposed && configured && choice === 'accepted' && !privacy() && isPublicAnalyticsRoute(location());
  const stop = () => {
    generation++; starting = false; loadingAbort?.abort(); loadingAbort = null;
    try { driver?.stop(); } catch { /* fail closed even if provider cleanup fails */ } finally { driver = null; }
  };
  const send = (name: AnalyticsEvent['name']) => {
    if (!permitted() || !driver) { if (!permitted()) stop(); return; }
    // Closed payload: never DOM/href/referrer/query/hash/project IDs/form/search.
    try { driver.send(Object.freeze({ name, page_path: '/project-portfolio/' })); } catch { stop(); }
  };
  const start = async () => {
    if (!permitted() || driver || starting) return;
    starting = true; const version = generation;
    const abort = new AbortController(); loadingAbort = abort;
    try {
      const loaded = await driverFactory(abort.signal);
      if (version !== generation || !permitted()) { loaded.stop(); return; }
      driver = loaded;
      if (!pageSent) { pageSent = true; send('page_view'); }
    } catch { if (version === generation) stop(); }
    finally { if (version === generation) { starting = false; loadingAbort = null; } }
  };
  const removeBanner = () => document.querySelector('[data-analytics-consent]')?.remove();
  const save = (next: Exclude<Choice, null>) => {
    choice = next;
    try { localStorage.setItem(consentStorageKey, JSON.stringify({ version: 3, choice: next })); } catch { /* session-only */ }
    removeBanner(); if (next === 'rejected') stop(); else void start(); previousFocus?.focus();
  };
  const openSettings = () => {
    removeBanner(); previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const ru = document.documentElement.lang === 'ru';
    const banner = document.createElement('aside'); banner.className = 'analytics-consent'; banner.dataset.analyticsConsent = '';
    banner.setAttribute('role','dialog'); banner.setAttribute('aria-label',ru ? 'Настройки статистики' : 'Statistics preferences');
    const message = !configured
      ? (ru ? 'Статистика выключена: счётчики и подключение провайдеров пока не подтверждены.' : 'Statistics are disabled: counters and provider integration are not confirmed.')
      : privacy()
        ? (ru ? 'Статистика заблокирована настройками DNT/GPC браузера.' : 'Statistics are blocked by your browser DNT/GPC preference.')
        : (ru ? 'Разрешить Google Analytics и Яндекс Метрике считать посещения и общее число открытий проектов? Сервисы получают технические данные соединения и используют аналитические cookie. Не передаём адреса открываемых проектов, поиск, параметры URL и содержимое форм. Реклама, запись сессий и автоматический сбор кликов выключены. Выбор можно отозвать в «Настройках статистики».' : 'Allow Google Analytics and Yandex Metrica to count visits and aggregate project opens? These services receive technical connection data and use analytics cookies. We do not send opened project URLs, searches, URL parameters or form contents. Advertising, session recording and automatic click tracking are disabled. Withdraw in Statistics preferences at any time.');
    banner.innerHTML = `<p>${message}</p><p><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">${ru ? 'Политика Google' : 'Google privacy'}</a> · <a href="https://yandex.com/legal/confidential/" target="_blank" rel="noopener noreferrer">${ru ? 'Политика Яндекса' : 'Yandex privacy'}</a></p><div class="analytics-consent__actions">
      <button type="button" class="card-btn card-btn--primary" data-consent-allow ${!configured || privacy() ? 'disabled' : ''}>${ru ? 'Разрешить' : 'Allow'}</button>
      <button type="button" class="card-btn" data-consent-decline>${ru ? (choice === 'accepted' ? 'Отозвать согласие' : 'Отклонить') : (choice === 'accepted' ? 'Withdraw consent' : 'Decline')}</button>
      <button type="button" class="card-btn" data-consent-close>${ru ? 'Закрыть' : 'Close'}</button></div>`;
    banner.querySelector('[data-consent-allow]')?.addEventListener('click', () => save('accepted'));
    banner.querySelector('[data-consent-decline]')?.addEventListener('click', () => save('rejected'));
    banner.querySelector('[data-consent-close]')?.addEventListener('click', () => { removeBanner(); previousFocus?.focus(); });
    document.body.appendChild(banner); banner.querySelector<HTMLButtonElement>('[data-consent-decline]')?.focus();
  };
  const publicLinks = new Set(projects.filter(p => p.siteUrl).map(p => new URL(p.siteUrl || canonical).href));
  const onClick = (event: MouseEvent) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('[data-analytics-settings]')) { openSettings(); return; }
    const anchor = target?.closest<HTMLAnchorElement>('.project-card a.card-btn--primary[href]');
    if (anchor && event.isTrusted && publicLinks.has(anchor.href)) send('project_open');
  };
  const synchronize = () => { if (!permitted()) stop(); else void start(); };
  const onPageHide = () => stop();
  const onStorage = (event: StorageEvent) => { if (event.key === consentStorageKey || event.key === null) { choice = readChoice(); synchronize(); } };
  const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { removeBanner(); previousFocus?.focus(); } };
  document.addEventListener('click', onClick); document.addEventListener('keydown', onKey); document.addEventListener('visibilitychange', synchronize);
  window.addEventListener('focus', synchronize); window.addEventListener('popstate', synchronize); window.addEventListener('hashchange', synchronize); window.addEventListener('storage', onStorage);
  window.addEventListener('pagehide', onPageHide); window.addEventListener('pageshow', synchronize);
  if (configured && isPublicAnalyticsRoute(location()) && !privacy()) { if (choice === 'accepted') void start(); else if (choice === null) openSettings(); }
  return {
    openSettings,
    dispose() {
      disposed = true; stop(); removeBanner();
      document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', synchronize);
      window.removeEventListener('focus', synchronize); window.removeEventListener('popstate', synchronize); window.removeEventListener('hashchange', synchronize); window.removeEventListener('storage', onStorage);
      window.removeEventListener('pagehide', onPageHide); window.removeEventListener('pageshow', synchronize);
    },
  };
};
