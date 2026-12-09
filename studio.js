// Tabs
const tabs = document.querySelectorAll('.studio-tab');
const panels = document.querySelectorAll('.studio-panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => (p.hidden = true));
    tab.classList.add('active');
    document.getElementById('panel-' + tab.dataset.tab).hidden = false;
  });
});

// 1. VOW & TOAST CREATOR
const vowOutput = document.getElementById('vow-output');
const vowMeta = document.getElementById('vow-meta');

function generateVowText() {
  const type = document.getElementById('vow-type').value;
  const name = document.getElementById('vow-names').value.trim() || 'you';
  const tone = document.getElementById('vow-tone').value;
  const mem = document.getElementById('vow-memories').value.trim() || 'every milestone we have shared together';

  let text = '';
  if (type === 'wedding') {
    if (tone === 'funny') {
      text = `${name}, from ${mem}, you’ve been my favorite teammate and my favorite person to laugh with.\n\nI promise to keep making time for the moments that actually matter, to never take our toughest days too seriously, and to always celebrate our life together with our people close by.\n\nNo matter what comes next, I choose you—today and every day after.`;
    } else if (tone === 'classic') {
      text = `${name}, looking back on ${mem}, I am grateful for every step that brought us here.\n\nI promise to stand beside you with patience, honesty, and joy, and to build a life that feels unmistakably ours.`;
    } else {
      text = `${name}, every chapter with you—from ${mem}—has taught me that the best celebrations aren’t about how much you spend, they’re about who is standing beside you.\n\nToday, I promise to listen first, to carry our plans together with steadiness and humor, and to keep building a life full of light and gratitude. I love you, and I’m so proud to be yours.`;
    }
  } else if (type === 'retirement') {
    text = `Tonight we’re raising a glass to ${name}.\n\nWhether it’s ${mem}, ${name} has always shown up with steadiness, generosity, and zero ego. You made the work better—and you made the people around you better.\n\nHere’s to a next chapter with slower mornings, well-earned adventures, and plenty of reasons to gather again. Cheers to ${name}!`;
  } else if (type === 'birthday') {
    text = `Happy birthday to ${name}!\n\nThinking about ${mem}, it’s easy to see why this room is full tonight. You bring people together effortlessly and make every milestone feel worth celebrating.\n\nHere’s to another year of health, laughter, and great nights with your favorite people.`;
  } else {
    text = `Congratulations to ${name}!\n\nFrom ${mem} to tonight, you’ve put in the work quietly and earned every bit of this moment.\n\nWe’re proud of who you are, excited for what’s next, and grateful to celebrate this milestone together. To ${name}!`;
  }

  vowOutput.textContent = text;
  updateVowMeta();
}

function updateVowMeta() {
  const words = vowOutput.textContent.trim().split(/\s+/).filter(Boolean).length;
  const secs = Math.max(15, Math.round((words / 135) * 60));
  vowMeta.textContent = `~${words} words · ~${secs} sec read`;
}

document.getElementById('gen-vow').addEventListener('click', generateVowText);
vowOutput.addEventListener('input', updateVowMeta);

document.getElementById('copy-vow').addEventListener('click', () => {
  navigator.clipboard?.writeText(vowOutput.textContent);
  const btn = document.getElementById('copy-vow');
  btn.textContent = '✓ Copied';
  setTimeout(() => (btn.textContent = 'Copy'), 1400);
});

document.getElementById('dl-vow').addEventListener('click', () => {
  const blob = new Blob([vowOutput.textContent + '\n'], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'watts-vow-or-toast.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

document.getElementById('speak-vow').addEventListener('click', () => {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(vowOutput.textContent);
  utter.rate = 0.96;
  window.speechSynthesis.speak(utter);
});

generateVowText();

// 2. PHOTO SLIDESHOW MAKER
function makeSampleSlideDataUrl(bg, accent, label, year) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600">
    <rect width="960" height="600" fill="${bg}"/>
    <circle cx="480" cy="250" r="145" fill="none" stroke="${accent}" stroke-width="3" opacity="0.5"/>
    <text x="480" y="242" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="64" font-weight="bold">${year}</text>
    <text x="480" y="302" text-anchor="middle" fill="#F4F8FF" font-family="sans-serif" font-size="24" letter-spacing="3">${label.toUpperCase()}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

let slides = [];
let activeIdx = 0;
let timerId = null;

function loadDefaultSlides() {
  const title = document.getElementById('slide-title').value.trim() || 'Our Favorite Moments';
  slides = [
    { src: makeSampleSlideDataUrl('#0E2A47', '#E2B85E', title, '2019'), caption: '2019 · Where the story started' },
    { src: makeSampleSlideDataUrl('#163A5F', '#E2B85E', 'Family & Friends', '2023'), caption: '2023 · Celebrating together without the debt' },
    { src: makeSampleSlideDataUrl('#091D32', '#BFDCF3', 'To What Comes Next', '2026'), caption: '2026 · Tonight’s milestone celebration' }
  ];
  activeIdx = 0;
  renderSlideshow();
}

function renderSlideshow() {
  if (!slides.length) return;
  const current = slides[activeIdx];
  document.getElementById('slide-img').src = current.src;
  document.getElementById('slide-caption').textContent = current.caption;
  document.getElementById('current-caption').value = current.caption;

  const strip = document.getElementById('thumb-strip');
  strip.innerHTML = '';
  slides.forEach((s, idx) => {
    const d = document.createElement('div');
    d.className = 'thumb' + (idx === activeIdx ? ' active' : '');
    d.innerHTML = `<img src="${s.src}" alt="Slide ${idx + 1}" />`;
    d.addEventListener('click', () => {
      activeIdx = idx;
      renderSlideshow();
    });
    strip.appendChild(d);
  });
}

document.getElementById('slide-files').addEventListener('change', (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  slides = files.map((f, i) => ({
    src: URL.createObjectURL(f),
    caption: f.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ') || `Photo ${i + 1}`
  }));
  activeIdx = 0;
  renderSlideshow();
});

document.getElementById('current-caption').addEventListener('input', (e) => {
  if (!slides[activeIdx]) return;
  slides[activeIdx].caption = e.target.value;
  document.getElementById('slide-caption').textContent = e.target.value;
});

document.getElementById('load-sample-slides').addEventListener('click', loadDefaultSlides);

document.getElementById('play-slides').addEventListener('click', () => {
  const btn = document.getElementById('play-slides');
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    btn.textContent = '▶ Play Slideshow';
    return;
  }
  const speed = Number(document.getElementById('slide-speed').value) || 4000;
  btn.textContent = '⏸ Pause Slideshow';
  timerId = setInterval(() => {
    activeIdx = (activeIdx + 1) % slides.length;
    renderSlideshow();
  }, speed);
});

loadDefaultSlides();

// 3. PRINTABLE MENU & PROGRAM
function syncKeepsake() {
  document.getElementById('prev-eyebrow').textContent = document.getElementById('card-eyebrow').value;
  document.getElementById('prev-title').textContent = document.getElementById('card-title').value;
  document.getElementById('prev-body').textContent = document.getElementById('card-body').value;
}
['card-eyebrow', 'card-title', 'card-body'].forEach((id) => {
  document.getElementById(id).addEventListener('input', syncKeepsake);
});
document.getElementById('print-card').addEventListener('click', () => window.print());
syncKeepsake();
