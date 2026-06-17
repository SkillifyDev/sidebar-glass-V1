const labels = ['خانه','پروژه‌ها','پیام‌ها','تقویم','آرشیو','آنالیتیکس','حساب','تنظیمات'];
const icons  = ['ti-home','ti-briefcase','ti-message-circle','ti-calendar','ti-folder','ti-chart-bar','ti-user-circle','ti-settings'];
const colors = ['#a78bfa','#60a5fa','#34d399','#fbbf24','#f97316','#ec4899','#22d3ee','#a3e635'];

const rbs = document.querySelectorAll('.rb');
const fis = document.querySelectorAll('.fi');
const bbs = document.querySelectorAll('.bb-item');
const ptIcon = document.getElementById('ptIcon');
const ptLabel = document.getElementById('ptLabel');
let cur = 0;

function setActive(idx) {
  [rbs[cur], fis[cur], bbs[cur]].forEach(el => el && el.classList.remove('act'));
  if (rbs[cur]) { rbs[cur].querySelector('i').style.color=''; rbs[cur].querySelector('i').style.textShadow=''; }
  cur = idx;
  [rbs[cur], fis[cur], bbs[cur]].forEach(el => el && el.classList.add('act'));
  if (rbs[cur]) {
    rbs[cur].querySelector('i').style.color = colors[idx];
    rbs[cur].querySelector('i').style.textShadow = '0 0 16px ' + colors[idx];
  }
  ptIcon.className = 'ti ' + icons[idx];
  ptIcon.style.color = colors[idx];
  ptIcon.style.textShadow = '0 0 10px ' + colors[idx];
  ptLabel.textContent = labels[idx];
}

rbs.forEach((b,i) => b.addEventListener('click', () => setActive(i)));
fis.forEach((f,i) => f.addEventListener('click', () => setActive(i)));
bbs.forEach((b,i) => {
  b.addEventListener('click', (e) => {
    setActive(i);
    const r = document.createElement('div');
    r.className = 'bb-ripple';
    r.style.left = (e.clientX - b.getBoundingClientRect().left) + 'px';
    r.style.top  = (e.clientY - b.getBoundingClientRect().top)  + 'px';
    b.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
  });
});

// cursor glow
const rail = document.getElementById('rail');
const rg   = document.getElementById('rg');
rail.addEventListener('mousemove', e => {
  const r = rail.getBoundingClientRect();
  rg.style.left = (e.clientX - r.left) + 'px';
  rg.style.top  = (e.clientY - r.top)  + 'px';
  rg.style.opacity = '1';
});
rail.addEventListener('mouseleave', () => { rg.style.opacity = '0'; });

const flyout = document.getElementById('flyout');
const fg     = document.getElementById('fg');
flyout.addEventListener('mousemove', e => {
  const r = flyout.getBoundingClientRect();
  fg.style.left = (e.clientX - r.left) + 'px';
  fg.style.top  = (e.clientY - r.top)  + 'px';
  fg.style.opacity = '1';
});
flyout.addEventListener('mouseleave', () => { fg.style.opacity = '0'; });

setActive(0);