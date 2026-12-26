// ---------------------------------------------------------------
// YOUR FILMS. Edit text here. "file" is the name in assets/web and
// assets/posters. "yt" is a YouTube video ID, and
// "still" (1, 2 or 3) picks a frame of it as the picture. Without "still"
// the video's own thumbnail is used.
// ---------------------------------------------------------------
const FILMS = {
  // AI short films, Izzy AI Studio
  crown: { title: 'Crown of Ash', meta: '11:58', yt: 'sWj-n61K6H8', wide: true, text: 'They came to harvest Earth. One desert warrior stands in the way.' },
  solaris: { title: 'Solaris', meta: '10:22', yt: 'tTasiAYvEzk', wide: true, text: 'A hidden civilization breaks its silence to stop an alien invasion.' },
  choir: { title: 'The Choir', meta: '9:28', yt: '6fUWV7GXMHU', wide: true, text: 'He thinks he is saving humanity. He is the weapon.' },
  descent: { title: 'One Descent', meta: '3:03', yt: 'JnuevVPHEyQ', wide: true, text: 'She wakes up 40 years early, and someone is hunting her.' },

  // Vertical dramas
  fall1: { title: 'The Fall, part one', meta: '1:33', file: 'the-fall-1', text: 'An angel is cast out, and the first person to find him is a child.' },
  fall2: { title: 'The Fall, part two', meta: '2:01', file: 'the-fall-2', text: 'Hunted by giants, he shields the girl and finds out what he has left.' },
  angel: { title: 'Angel vs Satan', meta: '0:15', file: 'angel-vs-satan', text: 'Two winged figures, one body between them, and a burning sword.' },
  hid: { title: 'Hidden for 12,000 years', meta: '1.1K views', yt: 'KhxlXsQXxeg', still: 1, text: 'They stayed hidden until Earth was targeted. A vertical cut from the world of Solaris.' },
  monolith: { title: 'The monolith', meta: 'Short', yt: 'WVCRqT4sx8M', still: 3, text: 'He touches an ancient monolith and wakes a forgotten power.' },
  nomad: { title: 'The desert nomad', meta: 'Short', yt: 'qqPOB7HDbI4', still: 3, text: 'They thought he was just a desert nomad.' },

  // Enochian Lore
  beg: { title: 'The angel who begged a mortal', meta: 'Short, 10K views', yt: 'iQbIx_TgmtM', still: 3, text: 'Why did an angel beg a mortal to let go? The most watched Short on Enochian Lore.' },
  enoch: { title: 'Enoch, the Movie', meta: '13:18', yt: 'Dpl4I5Zn6Hw', wide: true, text: 'The prophet who saw heaven.' },
  fallen: { title: 'Fallen Angels, the Movie', meta: '9:08', yt: 'B9FLhbWjeAM', wide: true, text: 'The 200 Watchers of Mount Hermon.' },
  methuselah: { title: 'Methuselah', meta: '14:26', yt: '6qpvCPzhy4M', wide: true, text: 'While he lived, the flood could not come.' },
  nephilim: { title: 'Nephilim, the Movie', meta: '4:32', yt: 'Nn_aKkBD8ps', wide: true, text: 'The last days of the giants, from the Book of Giants.' },
  demons: { title: 'The demons left on Earth', meta: '2.9K views', yt: '0pvTlvCMq7s', still: 1, text: 'Why were ten percent of the demons left on Earth?' },
  mercy: { title: 'The Watchers ask for mercy', meta: '2K views', yt: 'CwK-VwdPu74', still: 3, text: 'The Watchers asked Enoch to plead for them. Heaven said no.' },
  michael: { title: 'Michael vs Satan', meta: '1.7K views', yt: '_0dbUkiLl_0', still: 2, text: 'The fight over the body of Moses.' },
  secret: { title: 'The secret of the 200', meta: '1.7K views', yt: 'SqMFTsTVkaE', still: 2, text: 'The secret that got 200 angels chained.' },
  lie: { title: 'The angel you cannot lie to', meta: '1.4K views', yt: 'op7q2yVN6N4', still: 3, text: 'The angel who sees through every lie.' },
  isaac: { title: 'Who asked for Isaac?', meta: '1.4K views', yt: 'uZR7vlH9kRk', still: 2, text: 'Who really told Abraham to sacrifice Isaac?' },

  // Car Shorts, The Rolling Chassis
  cord: { title: 'The car that hid its headlights', meta: '17K views', yt: 'r5m8zcxaI2I', still: 3, text: 'The 1936 Cord 810 and the engineering behind it.' },
  jetcar: { title: 'The jet fighter company car', meta: '6.7K views', yt: 'ivmEtNjN_aQ', still: 1, text: 'Why a jet fighter company built one of the weirdest cars ever.' },
  mazda: { title: 'The engine that saved Mazda', meta: '6.2K views', yt: 'dodbT_J7jE0', still: 3, text: 'The rotary engine that kept Mazda from bankruptcy.' },
  honda: { title: 'Five minutes in the NSX', meta: '2.5K views', yt: 'UbGzH4u3e44', still: 3, text: 'He drove it for five minutes. Honda rebuilt it for eight months.' },
  fan: { title: 'Banned after one race', meta: '2.1K views', yt: 'Bjlc_w_d3hQ', still: 1, text: 'The F1 car that was banned after a single race.' },
  six: { title: 'The six-wheeled F1 car', meta: '2K views', yt: 'puPlp9fvKTg', still: 2, text: 'The six-wheeled F1 car that actually won.' },

  // Fashion spots
  grwm: { title: 'The sunset dress', meta: '0:20', file: 'grwm', spec: true, text: 'Get ready with me, from first brush stroke to finished look.' },
  jet: { title: 'Golden hour arrival', meta: '0:11', file: 'jet', spec: true, text: 'A gold dress, a private jet and low sun, with the same character from runway to cabin.' },
  street: { title: 'City blazer', meta: '0:14', file: 'street', spec: true, text: 'A cream blazer across a city block, cut as a social post.' },
  classic: { title: 'The classic', meta: '0:10', file: 'classic', spec: true, text: 'A silk dress beside a vintage saloon, in one continuous move.' },
  knitwear: { title: 'Grey knit', meta: '0:08', file: 'knitwear', spec: true, text: 'A relaxed knitwear portrait in natural window light.' },

  reel: { title: 'Reel', meta: '0:29', file: 'reel', wide: true, text: 'Drama, fashion and action, written, generated, cut and graded by Israel Ekpenyong.' }
};

const EMAIL = 'learsiando@gmail.com';
const WHATSAPP = '37360241402';
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const poster = (f) => f.yt ? `https://i.ytimg.com/vi/${f.yt}/maxres${f.still || 'default'}.jpg` : `assets/posters/${f.file}.jpg`;

// Fill every <button data-film="key"> with its poster and caption
document.querySelectorAll('.tile[data-film]').forEach((t) => {
  const f = FILMS[t.dataset.film];
  t.type = 'button';
  t.innerHTML = `<span class="pic"><img src="${poster(f)}" alt="" loading="lazy" onerror="this.remove()">` +
    (f.file ? `<video src="assets/web/${f.file}.mp4" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>` : '') +
    `</span><span class="cap"><b>${esc(f.title)}</b><span>${t.closest('.big') ? esc(f.text) + ' ' : ''}${esc(f.meta)}${f.spec ? ', spec' : ''}</span></span>`;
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
    (f.yt ? `<a class="btn" href="https://www.youtube.com/watch?v=${f.yt}" target="_blank" rel="noopener">Watch on YouTube</a>` : `<a class="btn main" data-close href="#contact">Start a project</a>`);
  dlg.showModal();
  document.body.style.overflow = 'hidden';
});
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
dlg.addEventListener('close', () => { if (dlg.open) return; $('.stage', dlg).innerHTML = ''; document.body.style.overflow = ''; });

// Respect reduced motion in the hero loop
const loop = $('.hero video');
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
