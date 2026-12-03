const toggle = document.getElementById('toggle-news');
const archive = document.getElementById('earlier-news');
archive.hidden = true;
toggle.hidden = false;
toggle.addEventListener('click', () => {
  archive.hidden = !archive.hidden;
  toggle.setAttribute('aria-expanded', String(!archive.hidden));
  toggle.firstChild.textContent = archive.hidden ? 'Show more updates ' : 'Show fewer updates ';
  toggle.lastElementChild.textContent = archive.hidden ? '+' : '−';
});

const navigation = [...document.querySelectorAll('nav a')];
const sections = navigation.map(link => document.querySelector(link.hash));
function markSection() {
  const offset = document.querySelector('header').offsetHeight + 24;
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) active = section;
  }
  for (const link of navigation) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', markSection, {passive: true});
markSection();

const previewButton = document.querySelector('.video-preview');
const preview = previewButton.querySelector('video');
let pausedByUser = false;

function updatePreviewLabel() {
  const action = preview.paused ? 'Play' : 'Pause';
  const label = action + ' T2V-CompBench preview';
  previewButton.setAttribute('aria-label', label);
  previewButton.title = label;
}

preview.addEventListener('play', updatePreviewLabel);
preview.addEventListener('pause', updatePreviewLabel);
previewButton.addEventListener('click', () => {
  pausedByUser = !preview.paused;
  if (pausedByUser) preview.pause();
  else preview.play().catch(updatePreviewLabel);
});

new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) preview.pause();
  else if (!pausedByUser) preview.play().catch(updatePreviewLabel);
}).observe(preview);
updatePreviewLabel();

const wechat = document.querySelector('.wechat');
const wechatButton = wechat.querySelector('button');
const wechatTip = document.getElementById('wechat-id');

function showWeChat(show) {
  wechatTip.hidden = !show;
  wechatButton.setAttribute('aria-expanded', String(show));
}
wechatButton.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') showWeChat(true);
});
wechat.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !wechatButton.matches(':focus-visible')) showWeChat(false);
});
wechatButton.addEventListener('focus', () => {
  if (wechatButton.matches(':focus-visible')) showWeChat(true);
});
wechatButton.addEventListener('blur', () => showWeChat(false));
wechatButton.addEventListener('click', event => {
  showWeChat(event.pointerType === 'mouse' || wechatTip.hidden);
});
document.addEventListener('pointerdown', event => {
  if (!wechat.contains(event.target)) showWeChat(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') showWeChat(false);
});
