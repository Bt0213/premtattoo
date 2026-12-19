const DEMO_WHATSAPP = '918594822012';
const STUDIO_PHONE = '+918770062992';
const waUrl = (message) => `https://wa.me/${DEMO_WHATSAPP}?text=${encodeURIComponent(message)}`;

function openWhatsApp(message) {
  window.open(waUrl(message), '_blank', 'noopener,noreferrer');
}

document.querySelectorAll('[data-demo-whatsapp]').forEach((element) => {
  element.addEventListener('click', (event) => {
    event.preventDefault();
    const href = element.getAttribute('href');
    const context = element.textContent.trim().replace(/↗/g, '').trim();
    let message = `Hi Tattoo Prem Studio, I’m exploring the demo website and would like to ${context.toLowerCase()}.`;
    if (element.id === 'send-estimate') message = buildEstimateMessage();
    if (element.id === 'discuss-idea') message = `Hi Tattoo Prem Studio, I’d like to discuss this tattoo idea:\n\n${ideaText.textContent}`;
    openWhatsApp(message);
    if (href && href.startsWith('#')) document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  });
});

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const syncHeaderState = () => document.body.classList.toggle('is-scrolled', window.scrollY > 18);
syncHeaderState();
window.addEventListener('scroll', syncHeaderState, { passive: true });
navToggle?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('is-open');
  navToggle.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
});
navMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navMenu.classList.remove('is-open'); navToggle.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.image-frame img').forEach((image) => {
  image.addEventListener('error', () => image.parentElement.classList.add('is-fallback'));
});
document.querySelectorAll('.brand-logo').forEach((image) => {
  image.addEventListener('error', () => image.parentElement.classList.add('is-fallback'));
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const filters = document.querySelectorAll('.filter-button');
const cards = document.querySelectorAll('.gallery-card');
filters.forEach((filter) => filter.addEventListener('click', () => {
  filters.forEach((item) => item.classList.remove('active'));
  filter.classList.add('active');
  const selected = filter.dataset.filter;
  cards.forEach((card) => card.classList.toggle('is-hidden', selected !== 'all' && card.dataset.category !== selected));
}));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
function closeLightbox() { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
cards.forEach((card) => card.addEventListener('click', () => {
  lightboxImage.src = card.dataset.image;
  lightboxImage.alt = card.querySelector('img')?.alt || card.dataset.caption;
  lightboxCaption.textContent = card.dataset.caption;
  lightbox.classList.add('is-open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
}));
lightboxImage?.addEventListener('error', () => {
  lightboxImage.removeAttribute('src');
  lightboxImage.alt = 'Tattoo Prem Studio image unavailable';
  lightboxCaption.textContent = `${lightboxCaption.textContent} / Image unavailable`;
});
document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLightbox(); });

const estimateBase = { small: [1500, 3000], medium: [2500, 5000], large: [5000, 9000], xl: [9000, 16000] };
const placementAdd = { Arm: 0, Forearm: 0, Leg: 1000, Chest: 1500, Back: 2500, Other: 500 };
const styleAdd = { Minimal: -500, Tribal: 500, Realism: 1500, Traditional: 500, Lettering: 0, Other: 300 };
const colourAdd = { 'Black & Grey': 0, Colour: 1000 };
const getValue = (id) => document.getElementById(id)?.value;
function money(value) { return `₹${value.toLocaleString('en-IN')}`; }
function estimateRange() {
  const size = getValue('size-select'); const placement = getValue('placement-select'); const style = getValue('style-select'); const colour = getValue('colour-select');
  const [low, high] = estimateBase[size];
  const add = (placementAdd[placement] || 0) + (styleAdd[style] || 0) + (colourAdd[colour] || 0);
  return [Math.max(1000, low + add), Math.max(1800, high + add)];
}
function updateEstimate() {
  const [low, high] = estimateRange();
  document.getElementById('estimate-value').textContent = `${money(low)} — ${money(high)}`;
}
function buildEstimateMessage() {
  const [low, high] = estimateRange();
  return `Hi Tattoo Prem Studio, I’d like a personalised tattoo quote.\n\nSize: ${getValue('size-select')}\nPlacement: ${getValue('placement-select')}\nStyle: ${getValue('style-select')}\nColour: ${getValue('colour-select')}\nIndicative demo range: ${money(low)} — ${money(high)}\n\nI understand the final price will be confirmed by the artist.`;
}
['size-select', 'placement-select', 'style-select', 'colour-select'].forEach((id) => document.getElementById(id)?.addEventListener('change', updateEstimate));

const ideaText = document.getElementById('idea-text');
let lastIdeaKey = '';
const concepts = {
  Dragon: ['A {style} dragon for the {placement} — coiled around a small symbol that represents your next chapter, with the head angled toward the future.', 'A {style} dragon on the {placement}, built from layered scales, quiet movement, and one unmistakable focal point.'],
  Lion: ['A {style} lion for the {placement} — calm eyes, textured mane, and a composed presence that feels powerful without shouting.', 'A {style} lion on the {placement}, framed by a subtle sun geometry to hold strength and balance together.'],
  Spiritual: ['A {style} spiritual piece for the {placement} — a central form surrounded by fine rays and negative space, designed to read softly from a distance.', 'A {style} spiritual symbol on the {placement}, with an open halo and a quiet detail only you know the meaning of.'],
  Nature: ['A {style} nature study for the {placement} — layered leaves, quiet movement, and a focal detail that reveals itself up close.', 'A {style} nature piece on the {placement}, pairing a familiar plant with a small unexpected element from your own story.'],
  Tribal: ['A {style} tribal composition for the {placement} — bold rhythm, clean negative space, and a silhouette designed for the body’s natural movement.', 'A {style} tribal mark on the {placement}, shaped around strong bands and one personal symbol at its centre.'],
  Mythology: ['A {style} mythology piece for the {placement} — a timeless figure reduced to its strongest gesture, framed by purposeful linework.', 'A {style} myth-inspired piece on the {placement}, balancing an old story with a modern, minimal silhouette.'],
  Minimal: ['A {style} minimal mark for the {placement} — one clean symbol, one considered line, and enough breathing room to keep it timeless.', 'A {style} minimal tattoo on the {placement}, small in footprint but precise in meaning.'],
  Custom: ['A {style} custom concept for the {placement} — start with the feeling, then let the artist translate it into a symbol that is unmistakably yours.', 'A {style} custom mark on the {placement}, built from your reference, your memory, and one detail nobody else could choose.']
};
function generateIdea() {
  const theme = getValue('theme-select'); const placement = getValue('idea-placement-select'); const style = getValue('idea-style-select');
  const options = concepts[theme] || concepts.Custom;
  let index = Math.floor(Math.random() * options.length);
  const nextKey = `${theme}-${placement}-${style}-${index}`;
  if (options.length > 1 && nextKey === lastIdeaKey) index = (index + 1) % options.length;
  lastIdeaKey = `${theme}-${placement}-${style}-${index}`;
  const template = options[index];
  ideaText.textContent = template.replace('{style}', style.toLowerCase()).replace('{placement}', placement.toLowerCase());
}
document.getElementById('generate-idea')?.addEventListener('click', generateIdea);
document.getElementById('generate-another')?.addEventListener('click', generateIdea);
document.getElementById('copy-idea')?.addEventListener('click', async () => {
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(ideaText.textContent);
    else { const helper = document.createElement('textarea'); helper.value = ideaText.textContent; document.body.appendChild(helper); helper.select(); document.execCommand('copy'); helper.remove(); }
    showToast('Idea copied to clipboard');
  } catch { showToast('Select and copy the idea manually'); }
});
function showToast(text) { const toast = document.getElementById('toast'); toast.textContent = text; toast.classList.add('show'); window.clearTimeout(showToast.timer); showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2200); }
