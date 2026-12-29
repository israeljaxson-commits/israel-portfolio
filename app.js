// ---------------------------------------------------------------
// YOUR FILMS. Edit text here. "file" is the name in assets/web and
// assets/posters. "ig" and "fb" are the IDs in an Instagram or Facebook
// reel link. "yt" is a YouTube video ID, and
// "still" (1, 2 or 3) picks a frame of it as the picture. Without "still"
// the video's own thumbnail is used.
// ---------------------------------------------------------------
const FILMS = {
  // AI short films, Izzy AI Studio
  crown: { title: 'Crown of Ash', meta: '11:58', yt: 'sWj-n61K6H8', wide: true, text: 'They came to harvest Earth. One desert warrior stands in the way.' },
  solaris: { title: 'Solaris', meta: '10:22', yt: 'tTasiAYvEzk', wide: true, text: 'A hidden civilization breaks its silence to stop an alien invasion.' },
  choir: { title: 'The Choir', meta: '9:28', yt: '6fUWV7GXMHU', wide: true, text: 'He thinks he is saving humanity. He is the weapon.' },
  descent: { title: 'One Descent', meta: '3:03', yt: 'JnuevVPHEyQ', wide: true, text: 'She wakes up 40 years early, and someone is hunting her.' },

  // The Plus-One, Instagram series
  plus1: { title: 'Episode 1, The Lobster', meta: '30.8K views', ig: 'Dgm1-JqSWbF', file: 'plus-1', text: 'The Plus-One, a vertical mini-series about a wife, a husband and the woman he brought to dinner.' },
  plus2: { title: 'Episode 2, The Emerald Necklace', meta: '93.3K views', ig: 'DgphfO1P0kO', file: 'plus-2', text: 'The Plus-One, a vertical mini-series about a wife, a husband and the woman he brought to dinner.' },
  plus3: { title: 'Episode 3, The Takeover', meta: '68.8K views', ig: 'DgsGzXsP5d4', file: 'plus-3', text: 'The Plus-One, a vertical mini-series about a wife, a husband and the woman he brought to dinner.' },
  plus4: { title: 'Episode 4, The Envelope', meta: '108K views', ig: 'DgurF_AvvfP', file: 'plus-4', text: 'The Plus-One, a vertical mini-series about a wife, a husband and the woman he brought to dinner.' },
  plus5: { title: 'Episode 5, The Aftermath', meta: '23.3K views', ig: 'DgxPgq5S9FS', file: 'plus-5', text: 'The Plus-One, a vertical mini-series about a wife, a husband and the woman he brought to dinner.' },
  plus6: { title: 'Episode 6, Declined', meta: '7K views', ig: 'Dg2YcZESDTX', file: 'plus-6', text: 'The Plus-One, a vertical mini-series about a wife, a husband and the woman he brought to dinner.' },
  plus7: { title: 'Episode 7, The Fall Guy', meta: '4.9K views', ig: 'Dg7jDycvaoT', file: 'plus-7', text: 'The Plus-One, a vertical mini-series about a wife, a husband and the woman he brought to dinner.' },
  plus8: { title: 'Episode 8, The Alliance', meta: '1.8K views', ig: 'Dg-Hw72vhPB', file: 'plus-8', text: 'The Plus-One, a vertical mini-series about a wife, a husband and the woman he brought to dinner.' },

  // More dramas
  speech: { title: 'The dinner table speech', meta: '63.2K views', ig: 'DgXf2skD9ck', file: 'speech', text: 'Who brings a whole speech to someone else\'s dinner table?' },
  wrong: { title: 'The wrong man', meta: '11.8K views', ig: 'Dgkt4P9ySan', file: 'wrong-man', text: 'Her dirty cop pulled the trigger on the wrong man.' },
  diamonds: { title: 'His mother\'s diamonds', meta: '6.5K views', ig: 'DgfGJd8S5IR', file: 'diamonds', text: 'She wore his mother\'s diamonds while his daughter was locked in the dark.' },
  fall1: { title: 'The Fall, part one', meta: '1:33', file: 'the-fall-1', text: 'An angel is cast out, and the first person to find him is a child.' },
  fall2: { title: 'The Fall, part two', meta: '2:01', file: 'the-fall-2', text: 'Hunted by giants, he shields the girl and finds out what he has left.' },
  angel: { title: 'Angel vs Satan', meta: '0:15', file: 'angel-vs-satan', text: 'Two winged figures, one body between them, and a burning sword.' },

  // Enochian Lore
  beg: { title: 'The angel who begged a mortal', meta: 'Short, 10K views', yt: 'iQbIx_TgmtM', still: 3, text: 'Why did an angel beg a mortal to let go? The most watched Short on Enochian Lore.' },
  enoch: { title: 'Enoch, the Movie', meta: '13:18', yt: 'Dpl4I5Zn6Hw', wide: true, text: 'The prophet who saw heaven.' },
  fallen: { title: 'Watchers, the Movie', meta: '9:08', yt: 'B9FLhbWjeAM', wide: true, text: 'The 200 fallen angels of Mount Hermon.' },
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

  // AI ads
  rental: { title: 'The rental car', meta: '0:26', file: 'car-rental', text: 'Ten years abroad, the same old bag, and a rental car to take him home to his mother. In Romanian.' },
  potato: { title: 'A luxury ad for a potato', meta: '0:14', fb: '1897765028069759', file: 'potato', text: 'A potato, a limousine and a red carpet. No photoshoot and no film crew.' },
  noloc: { title: 'No studio, no model, no location', meta: '0:18', fb: '2740780919711014', file: 'no-location', text: 'Perfume, cars, food, beauty and fashion in one 18-second ad.' },
  cleaning: { title: 'Specialist cleaning commercial', meta: '0:10', fb: '1604055661777212', file: 'cleaning', text: 'A high-end commercial for a small-business service, with no cameras and no studio.' },
  grwm: { title: 'The sunset dress', meta: '0:20', file: 'grwm', text: 'Get ready with me, from first brush stroke to finished look.' },
  jet: { title: 'Golden hour arrival', meta: '0:11', file: 'jet', text: 'A gold dress, a private jet and low sun, with the same character from runway to cabin.' },
  street: { title: 'City blazer', meta: '0:14', file: 'street', text: 'A cream blazer across a city block, cut as a social post.' },

  reel: { title: 'Reel', meta: '0:29', file: 'reel', wide: true, text: 'Drama, fashion and action, written, generated, cut and graded by Israel Ekpenyong.' }
};

const EMAIL = 'learsiando@gmail.com';
const WHATSAPP = '37360241402';
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const poster = (f) => f.yt ? `https://i.ytimg.com/vi/${f.yt}/maxres${f.still || 'default'}.jpg` : `assets/posters/${f.file}.jpg`;

// Language. ?lang=ro or ?lang=en in the link wins, then the visitor's last
// choice, then English. The Romanian text is in ro.js.
const LANG = (() => {
  const asked = new URLSearchParams(location.search).get('lang');
  try {
    if (asked === 'ro' || asked === 'en') localStorage.setItem('lang', asked);
    return (asked || localStorage.getItem('lang')) === 'ro' ? 'ro' : 'en';
  } catch { return asked === 'ro' ? 'ro' : 'en'; }
})();
const tr = (s) => {
  if (LANG !== 'ro') return s;
  if (Object.hasOwn(RO, s)) return RO[s];
  // View counts: "30.8K views" becomes "30,8K vizualizări"
  return s.replace(/([\d.]+K?) views$/, (_, n) => n.replace('.', ',') + ' vizualizări');
};
document.querySelectorAll('.lang a').forEach((a) => { if (a.lang === LANG) a.setAttribute('aria-current', 'true'); });
if (LANG === 'ro') {
  document.documentElement.lang = 'ro';
  document.title = tr(document.title);
  const desc = $('meta[name=description]');
  desc.content = tr(desc.content);
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode, text = n.data.trim();
    if (text && !n.parentElement.closest('script')) n.data = n.data.replace(text, () => tr(text));
  }
  document.querySelectorAll('body [aria-label], body [alt], body [placeholder]').forEach((el) => {
    ['aria-label', 'alt', 'placeholder'].forEach((k) => { if (el.getAttribute(k)) el.setAttribute(k, tr(el.getAttribute(k))); });
  });
  Object.values(FILMS).forEach((f) => { f.title = tr(f.title); f.text = tr(f.text); f.meta = tr(f.meta); });
}

const canHover = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches;

// Fill every <button data-film="key"> with its poster and caption
document.querySelectorAll('.tile[data-film]').forEach((t) => {
  const f = FILMS[t.dataset.film];
  t.type = 'button';
  t.innerHTML = `<span class="pic"><img src="${poster(f)}" alt="" loading="lazy" onerror="this.remove()">` +
    `</span><span class="cap"><b>${esc(f.title)}</b><span>${t.closest('.big') ? esc(f.text) + ' ' : ''}${esc(f.meta)}</span></span>`;
  if (canHover) addPreview(t, f);
});

// Muted preview while the pointer rests on a clip. Instagram and Facebook
// do not autoplay in embeds, so those clips need a file in assets/previews and
// "clip: true" on their line above.
function addPreview(t, f) {
  const pic = $('.pic', t);
  let timer, el;
  const show = () => t.classList.add('on');
  const stop = () => { clearTimeout(timer); t.classList.remove('on'); el?.remove(); el = null; };
  const start = () => {
    if (f.clip || (f.file && !f.ig && !f.fb)) {
      el = document.createElement('video');
      Object.assign(el, { src: f.clip ? `assets/previews/${f.file}.mp4` : `assets/web/${f.file}.mp4`, muted: true, loop: true, playsInline: true });
      el.onplaying = show;
      pic.append(el);
      el.play().catch(() => {});
    } else if (f.yt) {
      el = document.createElement('iframe');
      el.allow = 'autoplay; encrypted-media';
      el.tabIndex = -1;
      el.className = 'yt';
      el.src = `https://www.youtube-nocookie.com/embed/${f.yt}?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&disablekb=1&fs=0&iv_load_policy=3&enablejsapi=1&start=${f.start ?? (f.wide ? 30 : 2)}&origin=${encodeURIComponent(location.origin)}`;
      el.onload = () => el?.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: f.yt }), '*');
      el.onplay = show;
      pic.append(el);
    }
  };
  t.addEventListener('pointerenter', () => { timer = setTimeout(start, 180); });
  t.addEventListener('pointerleave', stop);
  t.addEventListener('click', stop);
}

// YouTube tells us when a preview is really playing, so the poster stays until then
addEventListener('message', (e) => {
  if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
  let d; try { d = JSON.parse(e.data); } catch { return; }
  if (d.info?.playerState !== 1 && !(d.event === 'onStateChange' && d.info === 1)) return;
  document.querySelectorAll('iframe.yt').forEach((i) => { if (i.contentWindow === e.source) i.onplay?.(); });
});

// Player
const dlg = $('#player');
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-film]');
  if (!b) return;
  const f = FILMS[b.dataset.film];
  dlg.classList.toggle('v', !f.wide);
  const link = f.ig ? ['Instagram', `https://www.instagram.com/reel/${f.ig}/`] : f.fb ? ['Facebook', `https://www.facebook.com/reel/${f.fb}/`] : f.yt ? ['YouTube', `https://www.youtube.com/watch?v=${f.yt}`] : null;
  $('.stage', dlg).innerHTML = f.ig || f.fb
    ? `<iframe src="${f.ig ? link[1] + 'embed/' : 'https://www.facebook.com/plugins/video.php?show_text=false&width=394&height=700&href=' + encodeURIComponent(link[1])}" title="${esc(f.title)}" allow="autoplay; encrypted-media; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe>`
    : f.yt
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${f.yt}?autoplay=1&rel=0&playsinline=1" title="${esc(f.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
    : `<video src="assets/web/${f.file}.mp4" poster="${poster(f)}" controls autoplay playsinline></video>`;
  $('.info', dlg).innerHTML = `<h3 id="ptitle">${esc(f.title)}</h3><p>${esc(f.meta)}</p><p>${esc(f.text)}</p>` +
    (link ? `<a class="btn" href="${link[1]}" target="_blank" rel="noopener">${tr('Open on')} ${link[0]}</a>` : `<a class="btn main" data-close href="#contact">${tr('Start a project')}</a>`);
  dlg.showModal();
  document.body.style.overflow = 'hidden';
});
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
dlg.addEventListener('close', () => { if (dlg.open) return; $('.stage', dlg).innerHTML = ''; document.body.style.overflow = ''; });

// Respect reduced motion in the hero loop
const loop = $('.hero video');
if (loop && matchMedia('(prefers-reduced-motion:reduce)').matches) { loop.removeAttribute('autoplay'); loop.pause(); }

// Offers preselect the form
document.querySelectorAll('[data-offer]').forEach((a) => a.addEventListener('click', () => { $('#type').value = a.dataset.offer; updateLinks(); }));

// Contact form. The buttons are real links that are kept up to date as the
// visitor types, so no browser can block them. Computers open Gmail in a new
// tab, because a mailto link does nothing where no mail app is set up.
const form = $('#brief');
const onPhone = matchMedia('(pointer:coarse)').matches;
const gmail = (subject, body) => `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const newTab = (a, href) => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; };
let message = '';
function updateLinks() {
  const d = new FormData(form);
  const name = d.get('name').trim(), msg = d.get('msg').trim(), need = $('#type').selectedOptions[0].textContent, subject = `${tr('Project')}: ${need}`;
  message = `${tr('Hi Israel')}${name ? `${LANG === 'ro' ? '. ' : ', '}${tr("I'm")} ${name}` : ''}.\n${tr('I need')}: ${need}${msg ? '\n\n' + msg : ''}`;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  $('#send-wa').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  $('#mail-app').href = mailto;
  if (onPhone) $('#send-mail').href = mailto; else newTab($('#send-mail'), gmail(subject, message));
}
form.addEventListener('input', updateLinks);
form.addEventListener('submit', (e) => { e.preventDefault(); $('#send-wa').click(); });
if (!onPhone) newTab($('#mail-link'), gmail(tr('Project enquiry'), ''));
updateLinks();

async function copy(button, text) {
  const label = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = tr('Copied'); }
  catch { prompt(tr('Copy this:'), text); }
  setTimeout(() => { button.textContent = label; }, 2500);
}
$('#copy').addEventListener('click', (e) => copy(e.target, EMAIL));
$('#copy-msg').addEventListener('click', (e) => copy(e.target, message));
