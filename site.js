const copy = document.querySelector('#copy');
const feedback = document.querySelector('#feedback');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.email);
    feedback.textContent = '邮箱已复制';
  } catch {
    feedback.textContent = '请选中上方邮箱地址进行复制';
  }
});

const progress = document.querySelector('.progress');
const updateProgress = () => {
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollRange > 0 ? window.scrollY / scrollRange : 0;
  progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
window.addEventListener('load', updateProgress);
updateProgress();

const coverTime = document.querySelector('#cover-time');
const beijingDateTime = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai',
  dateStyle: 'long',
  timeStyle: 'medium',
  hourCycle: 'h23',
});
const updateCoverTime = () => {
  const now = new Date();
  coverTime.dateTime = now.toISOString();
  coverTime.textContent = beijingDateTime.format(now);
};
updateCoverTime();
coverTime.parentElement.hidden = false;
window.setInterval(updateCoverTime, 1000);

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('enter');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-reveal]').forEach((element) => reveal.observe(element));

  const links = Array.from(document.querySelectorAll('.case-nav a'));
  const activeCase = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const link = links.find((item) => item.hash === `#${entry.target.id}`);
      if (entry.isIntersecting) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-28% 0px -59% 0px' });
  document.querySelectorAll('.case').forEach((element) => activeCase.observe(element));
}
