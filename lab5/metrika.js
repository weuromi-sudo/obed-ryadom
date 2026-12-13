if (location.protocol === 'https:' &&
    location.hostname === 'weuromi-sudo.github.io' &&
    location.pathname.startsWith('/obed-ryadom/lab5/')) {
  const counterId = 115064571;
  const tag = document.createElement('script');

  window.ym = window.ym || function (...args) {
    (window.ym.a = window.ym.a || []).push(args);
  };
  window.ym.l = Date.now();

  tag.async = true;
  tag.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + counterId;
  document.head.append(tag);

  window.ym(counterId, 'init', {
    ssr: true,
    url: location.origin + location.pathname,
    accurateTrackBounce: true,
    trackLinks: false,
    clickmap: false,
    webvisor: false
  });
}
