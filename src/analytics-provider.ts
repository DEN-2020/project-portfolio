import type { AnalyticsDriver, AnalyticsEvent } from './analytics';

export const analyticsConfiguration = Object.freeze({
  enabled: true,
  ga4: Object.freeze({ enabled: true, measurementId: 'G-CZ98KRVHK1' }),
  metrika: Object.freeze({ enabled: true, counterId: 115764881 }),
});

// Providers run in a disposable, empty document. They never receive the portfolio
// DOM, search or form fields. Removing the frame ends SDK timers/listeners too.
// This is lifecycle isolation, not a security sandbox against a malicious SDK.
export const createProviderFrame = (signal: AbortSignal): Promise<AnalyticsDriver> => new Promise((resolve, reject) => {
  if (signal.aborted || window.location.origin !== 'https://den-2020.github.io' || window.location.pathname !== '/project-portfolio/') {
    reject(new Error('Analytics unavailable on this route')); return;
  }
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = 'Optional analytics';
  frame.setAttribute('aria-hidden', 'true');
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
  frame.referrerPolicy = 'no-referrer';
  frame.dataset.analyticsRuntime = '';
  let stopped = false, settled = false;
  const timer = window.setTimeout(() => fail(), 15000);
  const stop = () => {
    if (stopped) return;
    stopped = true;
    window.clearTimeout(timer);
    window.removeEventListener('message', onMessage);
    signal.removeEventListener('abort', fail);
    try {
      const runtime = frame.contentWindow as (Window & { portfolioAnalyticsStop?: () => void }) | null;
      runtime?.portfolioAnalyticsStop?.();
    } finally { frame.remove(); }
    // Only our own prefixed/path-scoped GA cookies. Never delete shared Yandex
    // cookies or cookies belonging to neighbouring GitHub Pages projects.
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.trim().split('=')[0];
      if (/^portfolio_ga(?:_|$)/.test(name)) document.cookie = `${name}=; Max-Age=0; Path=/project-portfolio/; Secure; SameSite=Lax`;
    }
  };
  function fail() {
    stop();
    if (!settled) { settled = true; reject(new Error('Optional analytics stopped')); }
  }
  const onMessage = (event: MessageEvent) => {
    if (stopped || signal.aborted || event.source !== frame.contentWindow || event.origin !== window.location.origin) return;
    if (event.data === 'portfolio-analytics-bootstrap') frame.contentWindow?.postMessage('portfolio-analytics-start', window.location.origin);
    if (event.data === 'portfolio-analytics-failed') fail();
    if (event.data === 'portfolio-analytics-ready' && !settled) {
      settled = true; window.clearTimeout(timer);
      resolve({
        send(event: AnalyticsEvent) {
          if (stopped || signal.aborted) return;
          if (!['page_view', 'project_open'].includes(event.name) || event.page_path !== '/project-portfolio/') return;
          frame.contentWindow?.postMessage({ type: 'portfolio-analytics-event', name: event.name }, window.location.origin);
        },
        stop,
      });
    }
  };
  window.addEventListener('message', onMessage);
  signal.addEventListener('abort', fail, { once: true });
  frame.src = new URL('/project-portfolio/analytics-frame.html', window.location.origin).href;
  document.body.appendChild(frame);
});
