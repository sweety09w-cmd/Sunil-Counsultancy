const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

let currentLanguage = 'en';
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === 'te' ? 'te' : 'en';
  document.querySelectorAll('[data-en][data-te]').forEach(element => {
    element.innerHTML = element.dataset[language];
  });
  const label = language === 'en' ? 'తెలుగు' : 'English';
  document.getElementById('languageToggle').textContent = label;
  document.getElementById('languageToggleBand').textContent =
    language === 'en' ? 'తెలుగులో చూడండి →' : 'View in English →';
}
document.getElementById('languageToggle').addEventListener('click', () => setLanguage(currentLanguage === 'en' ? 'te' : 'en'));
document.getElementById('languageToggleBand').addEventListener('click', () => setLanguage(currentLanguage === 'en' ? 'te' : 'en'));

// Services carousel: arrow buttons move through all seven service cards.
const track = document.getElementById('servicesTrack');
const cards = Array.from(track.children);
const prev = document.getElementById('servicesPrev');
const next = document.getElementById('servicesNext');
const count = document.getElementById('serviceCount');
const progress = document.getElementById('serviceProgress');
let serviceIndex = 0;
function visibleCards() {
  if (window.innerWidth <= 390) return 1;
  if (window.innerWidth <= 700) return 2;
  if (window.innerWidth <= 900) return 3;
  return 4;
}
function updateCarousel() {
  const visible = visibleCards();
  const maxIndex = Math.max(0, cards.length - visible);
  serviceIndex = Math.min(serviceIndex, maxIndex);
  const cardWidth = cards[0].getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(track).gap) || 0;
  track.style.transform = `translateX(-${serviceIndex * (cardWidth + gap)}px)`;
  count.textContent = `${String(serviceIndex + 1).padStart(2, '0')}–${String(Math.min(serviceIndex + visible, cards.length)).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
  progress.style.width = `${((serviceIndex + visible) / cards.length) * 100}%`;
  prev.disabled = serviceIndex === 0;
  next.disabled = serviceIndex >= maxIndex;
  prev.style.opacity = prev.disabled ? '.45' : '1';
  next.style.opacity = next.disabled ? '.45' : '1';
}
prev.addEventListener('click', () => { serviceIndex = Math.max(0, serviceIndex - 1); updateCarousel(); });
next.addEventListener('click', () => { serviceIndex = Math.min(cards.length - visibleCards(), serviceIndex + 1); updateCarousel(); });
window.addEventListener('resize', updateCarousel);
window.addEventListener('load', updateCarousel);

// Enquiry form: prepares a WhatsApp message; no form data is stored on this site.
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('enquiryName').value.trim();
    const phone = document.getElementById('enquiryPhone').value.trim();
    const service = document.getElementById('enquiryService').value;
    const message = document.getElementById('enquiryMessage').value.trim();
    const text = `Hello Sunil Consultancy, I would like to make an enquiry.\\nName: ${name}\\nPhone: ${phone}\\nService: ${service}\\nMessage: ${message || 'Not provided'}`;
    window.open(`https://wa.me/919948058895?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
}
