const fontUrl = 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Schibsted+Grotesk:ital,wght@0,400..700;1,400..700&display=swap';
const icons = {
  welcome: '<path d="M3 8h18v13H3zM2 4h20v4H2zM12 4v17M12 4C5 5 5-2 9 1l3 3Zm0 0c7 1 7-6 3-3l-3 3Z"/>',
  confirmation: '<path d="M6 3h12v19l-3-2-3 2-3-2-3 2V3ZM9 8h6M9 12h6M9 16h3"/>',
  shipping: '<path d="M2 5h13v13H2zM15 10h4l3 4v4h-7M15 14h7"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
  'thank-you': '<path d="m12 21-8-8C-3 5 7-1 12 6c5-7 15-1 8 7l-8 8Z"/>',
  care: '<path d="m12 2 9 8-9 12L3 10l5-8h8M3 10h18M8 2l4 8 4-8M12 10v12"/>',
  unsubscribed: '<rect x="2" y="5" width="20" height="15" rx="2"/><path d="m2 6 10 8L22 6M9 10l6 6m0-6-6 6"/>'
};
const templates = [
  {
    id: 'welcome', name: 'Welcome', description: 'The start of something lovely', type: 'Relationship',
    subject: 'A little something beautiful starts here.', label: 'A LITTLE HELLO FROM OUR STUDIO',
    headline: 'Good things come<br>in little boxes.',
    intro: 'And sometimes, in your inbox. Welcome to Aurelia, a little corner of the world for jewelry with a little more meaning.',
    body: 'Thoughtfully designed, carefully made, and ready to become part of your everyday. We’re so glad you found us.',
    cta: 'Find your everyday favorite', link: 'https://example.com/shop', artwork: true,
    detail: 'welcome', signoff: 'Here’s to the beginning of something beautiful,'
  },
  {
    id: 'confirmation', name: 'Order Confirmation', description: 'A thoughtful little receipt', type: 'Transactional',
    subject: 'It’s official. Your little treasure is on its way to being made.', label: 'ORDER #AU-1048 · CONFIRMED',
    headline: 'You have lovely taste.',
    intro: 'Hi Emma, thank you for choosing something made by hand. Your order is safely with us, and we can’t wait to wrap it up for you.',
    body: 'We’ll send another little note when your jewelry leaves our studio. Until then, here’s what you have to look forward to.',
    cta: 'View your order', link: 'https://example.com/order/AU-1048', artwork: false,
    detail: 'confirmation', signoff: 'Thank you for supporting our small studio,'
  },
  {
    id: 'shipping', name: 'Shipping Update', description: 'Happy mail is on its way', type: 'Transactional',
    subject: 'Signed, sealed, and on its way to you.', label: 'HAPPY MAIL IS COMING',
    headline: 'Something lovely<br>is on its way.',
    intro: 'Hi Emma, your Aurelia order has left our studio, tucked into its little box and ready for its next chapter with you.',
    body: 'Your tracking link will update as your parcel makes its way to you. Please allow a little time for the carrier’s first scan.',
    cta: 'Follow your little parcel', link: 'https://example.com/tracking/AU-1048', artwork: true,
    detail: 'shipping', signoff: 'From our hands to yours, with love,'
  },
  {
    id: 'thank-you', name: 'Thank You', description: 'A small shop, a big thank you', type: 'Relationship',
    subject: 'You made our day. We hope we made yours.', label: 'A NOTE FROM THE MAKER',
    headline: 'Small shop.<br>Very full heart.',
    intro: 'Hi Emma, by now, we hope you’ve opened your little box and found a new favorite. Thank you for making our work part of your story.',
    body: 'Behind each piece is a real pair of hands and a very grateful maker. Your support means we get to keep doing what we love.',
    cta: 'Share your experience', link: 'https://example.com/review/AU-1048', artwork: true,
    detail: 'thank-you', signoff: 'A little more grateful than words can say,'
  },
  {
    id: 'care', name: 'Jewelry Care', description: 'Keep the sparkle a little longer', type: 'Aftercare',
    subject: 'A little care goes a beautifully long way.', label: 'FOR ALL YOUR EVERYDAYS',
    headline: 'Keep your favorites<br>feeling like favorites.',
    intro: 'The pieces you reach for every day deserve a little love, too. These small habits will help keep your Aurelia jewelry looking its lovely best.',
    body: 'These are gentle everyday tips. Always follow the material-specific instructions included with your piece, especially for pearls and delicate stones.',
    cta: 'Explore the care guide', link: 'https://example.com/jewelry-care', artwork: false,
    detail: 'care', signoff: 'Made to be loved, and cared for,'
  },
  {
    id: 'unsubscribed', name: 'Unsubscribed', description: 'A graceful goodbye, for now', type: 'Preferences',
    subject: 'A little goodbye, with lots of love.', label: 'UNTIL WE MEET AGAIN',
    headline: 'Less in your inbox.<br>All our love, still.',
    intro: 'You’ve been unsubscribed from Aurelia’s marketing emails. No more collection launches or studio notes will arrive in your inbox.',
    body: 'If you have an open order, we’ll still send the important updates you need. Thank you for spending a little of your time with us.',
    cta: 'Visit our little shop', link: 'https://example.com/shop', artwork: false,
    detail: 'unsubscribed', signoff: 'Our door is always open,'
  }
];

const serif = "'Bodoni Moda', Georgia, serif";
const sans = "'Schibsted Grotesk', Arial, sans-serif";
const ink = '#304b3f';
const muted = '#5f665d';
const paper = '#fffdf8';
const gold = '#9c783e';
const textStyle = `font-family:${sans};font-size:14px;line-height:1.85;color:${muted};`;

// Original vector artwork, kept self-contained for the template collection.
// Replace SVG with a hosted JPG/PNG before sending in an email platform.
function jewelryArt(compact = false) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="${compact ? '220' : '280'}" viewBox="0 0 600 280" role="img" aria-label="Illustration of a gold pendant and sculptural gold hoops on a soft sage jewelry display" style="display:block;width:100%;height:auto;">
  <defs>
    <linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e9e9db"/><stop offset="1" stop-color="#d4d9c9"/></linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#79511e"/><stop offset=".22" stop-color="#b58a42"/><stop offset=".47" stop-color="#eed797"/><stop offset=".65" stop-color="#a87c32"/><stop offset=".86" stop-color="#dfc27a"/><stop offset="1" stop-color="#896125"/></linearGradient>
    <linearGradient id="stone" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fcf9ee"/><stop offset="1" stop-color="#dddac9"/></linearGradient>
    <filter id="shadow" x="-40%" y="-40%" width="200%" height="200%"><feDropShadow dx="5" dy="9" stdDeviation="6" flood-color="#454a37" flood-opacity=".18"/></filter>
  </defs>
  <rect width="600" height="280" fill="url(#surface)"/>
  <path d="M0 16C98 30 123 104 131 280H0Z" fill="#f7f4e9"/><path d="M0 37C64 67 82 160 70 280" fill="none" stroke="#e6e2d4" stroke-width="2"/>
  <path d="M600 0H470c9 76 56 122 130 139Z" fill="#c5cebc"/>
  <g transform="translate(160 53) rotate(-9 130 120)" filter="url(#shadow)"><rect x="0" y="5" width="244" height="226" rx="115" fill="url(#stone)"/><path d="M15 120C15-23 226-22 229 120" fill="none" stroke="#fffdf4" stroke-width="1.5"/>
  <path d="M53 35c-3 72 9 122 70 147 60-25 75-75 69-147" fill="none" stroke="#a6854c" stroke-width="2.7"/><path d="M53 35c-3 72 9 122 70 147 60-25 75-75 69-147" fill="none" stroke="#ebcf86" stroke-width="1" stroke-dasharray="1 3"/>
  <ellipse cx="123" cy="181" rx="4" ry="7" fill="none" stroke="url(#metal)" stroke-width="2.5"/><ellipse cx="123" cy="200" rx="14" ry="19" fill="url(#metal)"/><ellipse cx="122" cy="199" rx="10.5" ry="15" fill="#c3a064"/><path d="m122 188 2 8 6 3-6 2-2 9-2-9-5-2 5-3Z" fill="#f1dca5"/></g>
  <g transform="translate(438 143) rotate(20)" filter="url(#shadow)"><ellipse cx="0" cy="0" rx="20" ry="30" fill="none" stroke="url(#metal)" stroke-width="8"/><ellipse cx="39" cy="20" rx="20" ry="30" fill="none" stroke="url(#metal)" stroke-width="8"/><path d="M-12-21c-9 9-11 23-7 35M27-1c-8 9-10 22-6 35" fill="none" stroke="#edda9b" stroke-width="1.5"/></g>
  <path d="M520 254c-1-38 16-58 53-68m-45 43c18 1 30-5 38-18m-36 12c-10-15-11-28-5-39m22 19c11-1 21-8 27-22" fill="none" stroke="#84917c" stroke-width="1.3"/>
  </svg>`;
}

function note(content, background = '#f0f1e8') {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;background:${background};"><tr><td style="padding:22px 24px;${textStyle}font-size:13px;text-align:center;">${content}</td></tr></table>`;
}
function detailFor(id) {
  if (id === 'welcome') return note(`<span style="font-size:10px;letter-spacing:2px;color:${ink};">A LITTLE GIFT FOR YOUR FIRST ORDER</span><br><span style="font-family:${serif};font-size:30px;color:${ink};line-height:1.8;">Your first little sparkle, 10% off.</span><br>Use <strong style="letter-spacing:1px;color:${ink};">HELLO10</strong> at checkout.<br><span style="font-size:10px;">Sample offer · first order only · excludes custom pieces</span>`);
  if (id === 'confirmation') return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;border-top:1px solid #dce0d4;border-bottom:1px solid #dce0d4;${textStyle}"><tr><td width="70" style="padding:20px 14px 20px 0;"><div style="background:#e9ebdf;padding:8px;text-align:center;color:${gold};font-family:Georgia,serif;font-size:36px;">♧</div></td><td style="padding:20px 0;text-align:left;"><strong style="color:${ink};font-weight:500;">Solstice Pendant Necklace</strong><br><span style="font-size:11px;">Gold vermeil · 18-inch chain · Qty 1</span></td><td align="right" style="white-space:nowrap;color:${ink};">$68.00</td></tr><tr><td colspan="2" style="padding:6px 0;text-align:left;font-size:12px;">Shipping</td><td align="right" style="font-size:12px;">$0.00</td></tr><tr><td colspan="2" style="padding:6px 0;text-align:left;font-size:12px;">Tax</td><td align="right" style="font-size:12px;">$5.44</td></tr><tr><td colspan="2" style="padding:12px 0 20px;text-align:left;color:${ink};"><strong>Total · USD</strong></td><td align="right" style="padding-bottom:8px;color:${ink};"><strong>$73.44</strong></td></tr></table>${note(`<strong style="color:${ink};">A little time, a lot of care.</strong><br>Your piece will be ready to ship in 3–5 business days.<br>Shipping to Emma R. · Portland, Oregon`)}`;
  if (id === 'shipping') return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0 8px;${textStyle}font-size:11px;text-align:center;"><tr><td style="width:33%;color:${ink};">✓ &nbsp; Thoughtfully made</td><td style="width:34%;color:${ink};">✓ &nbsp; On its way</td><td style="width:33%;">○ &nbsp; Yours to love</td></tr></table>${note(`<span style="font-size:10px;letter-spacing:2px;color:${ink};">YOUR LITTLE DELIVERY</span><br><span style="font-family:${serif};font-size:26px;color:${ink};line-height:1.8;">Expected in 3–5 business days</span><br>Order #AU-1048 · Standard delivery<br><span style="font-size:11px;">Delivery timing is an estimate, not a promise.</span>`)}`;
  if (id === 'thank-you') return note(`<span style="font-family:${serif};font-size:26px;color:${ink};">A few words mean the world.</span><br>If you have a moment, we’d love an honest review of your piece.<br>Your experience helps other people find our little shop.<br><span style="font-size:11px;">Every kind of feedback is welcome.</span>`);
  if (id === 'care') return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:26px 0;${textStyle}text-align:left;">${[
    ['Keep it dry', 'Slip your jewelry off before swimming, showering, or working out. Put it on after lotions and perfume have dried.'],
    ['Give it a soft landing', 'Store each piece separately in a soft pouch, away from humidity and direct sunlight. A little space helps prevent scratches.'],
    ['Be gentle with the shine', 'Wipe gently with a clean, soft, dry cloth after wearing. Avoid abrasive cleaners, and check your piece’s care card before using a polishing product.']
  ].map(([title, copy], index) => `<tr><td width="38" valign="top" style="padding:18px 0;border-bottom:1px solid #e0e3d8;font-family:${serif};font-size:25px;color:${gold};">${index + 1}.</td><td style="padding:18px 0;border-bottom:1px solid #e0e3d8;"><strong style="display:block;color:${ink};font-size:14px;font-weight:500;margin-bottom:5px;">${title}</strong><span style="font-size:12px;">${copy}</span></td></tr>`).join('')}</table>`;
  return note(`<span style="font-family:${serif};font-size:27px;color:${ink};">A graceful goodbye. No strings attached.</span><br>Your marketing email preference has been updated.<br>Changed your mind? You can opt in again through our shop.`);
}

function emailHTML(template) {
  const art = template.artwork ? `<tr><td style="padding:0;">${jewelryArt()}</td></tr>` : '';
  const welcomeFeatures = template.id === 'welcome' ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:32px;border-top:1px solid #e0e3d8;${textStyle}font-size:10px;"><tr><td style="padding:20px 2px 0;text-align:center;">Thoughtfully handmade</td><td style="padding:20px 2px 0;text-align:center;">Gift-ready, always</td><td style="padding:20px 2px 0;text-align:center;">A little more meaningful</td></tr></table>` : '';
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Aurelia — ${template.name}</title><link href="${fontUrl.replaceAll('&', '&amp;')}" rel="stylesheet"><style>body{margin:0;padding:0;background:${paper};}table{border-collapse:collapse;}a:focus-visible{outline:2px solid ${ink};outline-offset:4px;}a:hover{text-decoration:underline!important;}@media(max-width:480px){.email-pad{padding-left:24px!important;padding-right:24px!important;}.email-title{font-size:36px!important;}.email-logo{font-size:34px!important;}.email-header{padding:26px 20px 22px!important;}}</style></head>
<body><div style="display:none;font-size:1px;color:${paper};line-height:1px;max-height:0;max-width:0;overflow:hidden;">${template.subject}</div><div class="email-root"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${paper};"><tr><td align="center"><table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:${paper};">
<tr><td class="email-header" style="padding:26px 30px 24px;text-align:center;border-bottom:1px solid #e3e5db;"><a href="https://example.com/shop" style="text-decoration:none;color:${ink};"><span class="email-logo" style="font-family:${serif};font-size:38px;line-height:1.2;letter-spacing:-2px;">aurelia<span style="font-size:18px;vertical-align:top;letter-spacing:0;">✧</span></span></a><br><span style="font-family:${sans};font-size:8px;letter-spacing:3px;color:${muted};line-height:2.2;">LITTLE TREASURES. LASTING MEANING.</span></td></tr>
<tr><td class="email-pad" style="padding:32px 54px 28px;text-align:center;"><p style="font-family:${sans};font-size:9px;letter-spacing:2px;color:${muted};margin:0 0 16px;line-height:1.6;">${template.label}</p><h1 class="email-title" style="font-family:${serif};font-weight:400;font-size:47px;line-height:1.12;letter-spacing:-1.6px;color:${ink};margin:0 0 19px;">${template.headline}</h1><p style="${textStyle}font-size:12px;line-height:1.9;margin:0;">${template.intro}</p></td></tr>
${art}
<tr><td class="email-pad" style="padding:28px 48px 34px;text-align:center;"><p style="${textStyle}font-size:12px;margin:0 0 22px;">${template.body}</p>${detailFor(template.id)}<table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:26px auto;"><tr><td bgcolor="${ink}" style="background:${ink};border-radius:2px;text-align:center;"><a href="${template.link}" style="font-family:${sans};font-size:12px;font-weight:500;color:${paper};text-decoration:none;display:inline-block;padding:15px 25px;border:1px solid ${ink};border-radius:2px;">${template.cta} &nbsp; ↗</a></td></tr></table><p style="${textStyle}font-size:11px;margin:25px 0 0;">${template.signoff}</p><p style="font-family:${serif};font-size:28px;font-style:italic;color:${ink};margin:5px 0 0;line-height:1.4;">Sophie &amp; the Aurelia studio</p>${welcomeFeatures}</td></tr>
<tr><td class="email-pad" style="padding:26px 48px;background:#edf0e6;text-align:center;"><p style="font-family:${serif};font-size:22px;color:${ink};margin:0 0 10px;">Little things. Beautifully considered.</p><p style="font-family:${sans};font-size:10px;line-height:1.9;color:${muted};margin:0;"><a href="https://example.com/shop" style="color:${ink};text-underline-offset:3px;">Shop on Etsy</a> &nbsp; · &nbsp; <a href="https://example.com/contact" style="color:${ink};text-underline-offset:3px;">Say hello</a> &nbsp; · &nbsp; <a href="https://example.com/care" style="color:${ink};text-underline-offset:3px;">Jewelry care</a></p><p style="font-family:${sans};font-size:9px;line-height:1.9;color:${muted};margin:18px 0 0;">Aurelia Jewelry · Independent maker · Portland, Oregon<br>${template.id === 'unsubscribed' ? 'You’re no longer subscribed to marketing emails.' : 'A little note from your favorite small jewelry studio.'}<br>${template.id === 'unsubscribed' ? '<a href="https://example.com/preferences" style="color:#304b3f;">Email preferences</a>' : '<a href="https://example.com/unsubscribe" style="color:#304b3f;">Unsubscribe</a> &nbsp; · &nbsp; <a href="https://example.com/preferences" style="color:#304b3f;">Email preferences</a>'}</p></td></tr>
</table></td></tr></table></div></body></html>`;
}

const list = document.querySelector('#template-list');
const frame = document.querySelector('#email-preview');
let current = templates[0];
let toastTimer;
let frameObserver;
let measureFrame = () => {};

list.innerHTML = templates.map(template => `<button class="template-button${template.id === current.id ? ' active' : ''}" data-template="${template.id}" aria-pressed="${template.id === current.id}" type="button"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[template.id]}</svg><span><strong>${template.name}</strong><small>${template.description}</small></span><span class="active-indicator" aria-hidden="true"></span></button>`).join('');

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3800);
}
function selectTemplate(id) {
  const template = templates.find(item => item.id === id);
  if (!template) return;
  current = template;
  document.querySelectorAll('[data-template]').forEach(button => {
    const active = button.dataset.template === id;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('#template-title').textContent = template.name;
  document.querySelector('#template-type').textContent = template.type;
  document.querySelector('#email-subject').textContent = template.subject;
  frame.title = `${template.name} email preview`;
  frame.srcdoc = emailHTML(template);
}
list.addEventListener('click', event => {
  const button = event.target.closest('[data-template]');
  if (button) selectTemplate(button.dataset.template);
});
frame.addEventListener('load', () => {
  const doc = frame.contentDocument;
  if (!doc) return;
  if (frameObserver) frameObserver.disconnect();
  const root = doc.querySelector('.email-root');
  if (!root) return;
  let queued = false;
  measureFrame = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const height = Math.ceil(root.getBoundingClientRect().height);
      if (height > 0) frame.style.height = `${height}px`;
    });
  };
  frameObserver = new ResizeObserver(measureFrame);
  frameObserver.observe(root);
  measureFrame();
  if (doc.fonts) doc.fonts.ready.then(measureFrame);
  doc.addEventListener('click', event => {
    if (event.target.closest('a')) {
      event.preventDefault();
      showToast('Demo link — add your own shop URL before sending.');
    }
  });
});

const desktopButton = document.querySelector('#desktop-preview');
const mobileButton = document.querySelector('#mobile-preview');
function setPreviewSize(mobile) {
  document.querySelector('#preview-stage').classList.toggle('mobile', mobile);
  desktopButton.classList.toggle('active', !mobile);
  mobileButton.classList.toggle('active', mobile);
  desktopButton.setAttribute('aria-pressed', String(!mobile));
  mobileButton.setAttribute('aria-pressed', String(mobile));
  document.querySelector('#preview-width').textContent = mobile ? 'Mobile · 375 px' : 'Desktop · 600 px';
  measureFrame();
}
desktopButton.addEventListener('click', () => setPreviewSize(false));
mobileButton.addEventListener('click', () => setPreviewSize(true));

function downloadHTML() {
  const blob = new Blob([emailHTML(current)], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `aurelia-${current.id}.html`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  showToast(`${current.name} HTML downloaded. Make it yours before sending.`);
}
document.querySelector('#download-html').addEventListener('click', downloadHTML);
document.querySelector('#copy-html').addEventListener('click', async () => {
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(emailHTML(current));
    showToast(`${current.name} HTML copied to your clipboard.`);
  } catch {
    showToast('Clipboard unavailable here. Use Download HTML instead.');
  }
});
selectTemplate('welcome');
