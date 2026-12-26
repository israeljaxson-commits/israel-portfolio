// ---------------------------------------------------------------
// YOUR FILMS. Edit text here. "file" is the name in assets/web and
// assets/posters. "yt" is a YouTube video ID, and
// "still" (1, 2 or 3) picks which frame of it is shown as the picture.
// ---------------------------------------------------------------
const FILMS = {
  reel: { title: 'Reel', meta: '29 seconds', file: 'reel', wide: true, text: 'Story films, fashion and action, written, generated, cut and graded by Israel Ekpenyong.' },

  cord: { title: 'The car that hid its headlights', meta: 'YouTube Short, 17K views', yt: 'r5m8zcxaI2I', still: 1, text: 'The 1936 Cord 810 and the engineering behind it. The most watched Short on The Rolling Chassis, my car history channel.' },
  karlmann: { title: 'Karlmann King', meta: 'Car documentary, 9:00', yt: 'vBE7WhuJRdY', still: 2, wide: true, text: 'A nine-minute look at one of the most extreme SUVs ever built, made for The Rolling Chassis.' },
  porsche: { title: 'Porsche 917', meta: 'Car documentary, 5:54', yt: 'otTV06BcB3k', still: 1, wide: true, text: 'Why drivers were afraid of the 917, and how Porsche got it past the rulebook. Made for The Rolling Chassis.' },

  grwm: { title: 'The sunset dress', meta: 'Fashion, 0:20', file: 'grwm', spec: true, text: 'Get ready with me, from first brush stroke to finished look. Close-ups carry the fabric, the brooch and the heels, so the product stays in frame throughout.' },
  jet: { title: 'Golden hour arrival', meta: 'Luxury, 0:11', file: 'jet', spec: true, text: 'A gold dress, a private jet and low sun. The same character and wardrobe hold from the runway to the cabin.' },
  street: { title: 'City blazer', meta: 'Street style, 0:14', file: 'street', spec: true, text: 'A cream blazer across a city block, cut as a social post with an on-screen question to pull comments.' },
  classic: { title: 'The classic', meta: 'Fashion and cars, 0:10', file: 'classic', spec: true, text: 'A silk dress beside a vintage saloon, in one continuous move.' },
  knitwear: { title: 'Grey knit', meta: 'Lifestyle, 0:08', file: 'knitwear', spec: true, text: 'A relaxed knitwear portrait in natural window light.' },
  gym: { title: 'Between sets', meta: 'Activewear, 0:14', file: 'gym', spec: true, text: 'An activewear mirror check that moves into the weight room.' },
  mornings: { title: 'Mornings', meta: 'Lifestyle, 0:11', file: 'mornings', spec: true, text: 'Soft light, a slow start and a first coffee.' },

  crown: { title: 'Crown of Ash', meta: 'Action short, 0:12', file: 'crown-of-ash', wide: true, text: 'A lone fighter crosses a ruined city to face an army. One continuous action beat with a full sound mix.' },
  fall1: { title: 'The Fall, part one', meta: 'Short film, 1:33', file: 'the-fall-1', text: 'An angel is cast out, and the first person to find him is a child.' },
  fall2: { title: 'The Fall, part two', meta: 'Short film, 2:01', file: 'the-fall-2', text: 'Hunted by giants, he shields the girl and finds out what he has left. The same cast is held across the whole film.' },
  angel: { title: 'Angel vs Satan', meta: 'Short film, 0:15', file: 'angel-vs-satan', text: 'Two winged figures, one body between them, and a burning sword.' },
  stand: { title: 'Last stand', meta: 'Action short, 0:12', file: 'last-stand', wide: true, text: 'A swordsman against something far bigger than he is.' },
  enoch: { title: 'Enoch', meta: 'Enochian Lore, 0:47', file: 'enoch', text: 'Enoch, the Watchers and the prayer they asked him to carry. Made for Enochian Lore.' },
  watchers: { title: 'The Watchers', meta: 'Enochian Lore, 1:01', file: 'watchers', text: 'What the Book of Jubilees says happened after the flood. Made for Enochian Lore.' }
};

const EMAIL = 'learsiando@gmail.com';
const WHATSAPP = '37360241402';
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const poster = (f) => f.yt ? `https://i.ytimg.com/vi/${f.yt}/maxres${f.still}.jpg` : `assets/posters/${f.file}.jpg`;

// Fill every <button data-film="key"> with its poster and caption
document.querySelectorAll('.tile[data-film]').forEach((t) => {
  const f = FILMS[t.dataset.film];
  t.type = 'button';
  t.innerHTML = `<span class="pic"><img src="${poster(f)}" alt="" loading="lazy" onerror="this.remove()">` +
    (f.file ? `<video src="assets/web/${f.file}.mp4" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>` : '') +
    `</span><span class="cap"><b>${esc(f.title)}</b><span>${esc(f.meta)}${f.spec ? ', spec' : ''}</span></span>`;
  const v = $('video', t);
  if (v && matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
    t.addEventListener('pointerenter', () => v.play().then(() => t.classList.add('on')).catch(() => {}));
    t.addEventListener('pointerleave', () => { v.pause(); t.classList.remove('on'); });
  }
});

// Player
const dlg = $('#player');
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-film]');
  if (!b) return;
  const f = FILMS[b.dataset.film];
  dlg.classList.toggle('v', !f.wide);
  $('.stage', dlg).innerHTML = f.yt
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${f.yt}?autoplay=1&rel=0&playsinline=1" title="${esc(f.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
    : `<video src="assets/web/${f.file}.mp4" poster="${poster(f)}" controls autoplay playsinline></video>`;
  $('.info', dlg).innerHTML = `<h3 id="ptitle">${esc(f.title)}</h3><p>${esc(f.meta)}${f.spec ? '. Self-initiated spec work' : ''}</p><p>${esc(f.text)}</p>` +
    (f.yt ? `<a class="btn" href="https://www.youtube.com/watch?v=${f.yt}" target="_blank" rel="noopener">Watch on YouTube</a>` : `<a class="btn main" data-close href="${$('#contact') ? '' : 'index.html'}#contact">Start a project</a>`);
  dlg.showModal();
  document.body.style.overflow = 'hidden';
});
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
dlg.addEventListener('close', () => { if (dlg.open) return; $('.stage', dlg).innerHTML = ''; document.body.style.overflow = ''; });

// Respect reduced motion in the hero loop
const loop = $('.screen video');
if (loop && matchMedia('(prefers-reduced-motion:reduce)').matches) { loop.removeAttribute('autoplay'); loop.pause(); }

// Offers preselect the form
document.querySelectorAll('[data-offer]').forEach((a) => a.addEventListener('click', () => { $('#type').value = a.dataset.offer; }));

// Contact form: opens WhatsApp or email with the brief filled in
const form = $('#brief');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const msg = `Hi Israel, I'm ${d.get('name')}.\nI need: ${d.get('type')}\n\n${d.get('msg')}`;
  if (e.submitter?.value === 'email') location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Project: ' + d.get('type'))}&body=${encodeURIComponent(msg)}`;
  else window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
$('#copy')?.addEventListener('click', async (e) => {
  try { await navigator.clipboard.writeText(EMAIL); e.target.textContent = 'Email copied'; }
  catch { e.target.textContent = EMAIL; }
  setTimeout(() => { e.target.textContent = 'Copy email address'; }, 2500);
});
