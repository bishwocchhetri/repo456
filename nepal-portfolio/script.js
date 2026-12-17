const peaks = [190,120,150,60,110,20,100,70,140,90,170];
const market = [210,190,200,160,175,130,150,95,110,60,35];
const ridge = document.getElementById('ridge');
function draw(t) {
  const pts = peaks.map((p, i) => `${i * 100},${p + (market[i] - p) * t}`).join(' L');
  ridge.setAttribute('d', `M${pts} L1000,260 L0,260 Z`);
}
draw(0);
document.getElementById('morph').oninput = e => draw(e.target.value / 100);

const clock = document.getElementById('clock');
const tick = () => clock.textContent = 'Nepal ' + new Date().toLocaleTimeString('en-GB',
  {timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit'}) + ' (UTC+5:45)';
tick(); setInterval(tick, 1000);

const items = [...document.querySelectorAll('[data-ne]')];
items.forEach(el => el.dataset.en = el.textContent);
let ne = false;
document.getElementById('lang').onclick = e => {
  ne = !ne;
  items.forEach(el => { el.textContent = el.dataset[ne ? 'ne' : 'en']; el.lang = ne ? 'ne' : 'en'; });
  e.target.textContent = ne ? 'English' : 'नेपाली';
};

if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.from('h1', {y: 40, opacity: 0, duration: 1});
  const o = {t: 1};
  gsap.to(o, {t: 0, duration: 2, ease: 'power3.inOut', onUpdate: () => draw(o.t)});
}
