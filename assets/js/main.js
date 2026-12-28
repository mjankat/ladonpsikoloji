// Mobil menü
const menuDugmesi = document.querySelector('.menu-ac');
const menu = document.querySelector('.menu');
function menuyuAyarla(acik) {
  menu.classList.toggle('acik', acik);
  menuDugmesi.setAttribute('aria-expanded', acik);
  menuDugmesi.textContent = acik ? 'Kapat' : 'Menü';
}
menuDugmesi.addEventListener('click', () => menuyuAyarla(!menu.classList.contains('acik')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('acik')) {
    menuyuAyarla(false);
    menuDugmesi.focus();
  }
});

// Videolar: YouTube yalnızca tıklanınca yüklenir.
// Site bilgisayardan dosya olarak açıldığında YouTube gömülü oynatmaya izin vermez;
// o durumda bağlantı normal şekilde YouTube'a gider.
const videolar = document.querySelectorAll('[data-video]');
if (videolar.length && location.protocol !== 'file:' && window.HTMLDialogElement) {
  const pencere = document.createElement('dialog');
  pencere.innerHTML = '<button type="button">Kapat</button>';
  document.body.append(pencere);
  pencere.querySelector('button').addEventListener('click', () => pencere.close());
  pencere.addEventListener('click', (e) => { if (e.target === pencere) pencere.close(); });
  pencere.addEventListener('close', () => pencere.querySelector('iframe')?.remove());
  videolar.forEach((v) => v.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const cerceve = document.createElement('iframe');
    cerceve.src = `https://www.youtube-nocookie.com/embed/${v.dataset.video}?autoplay=1&rel=0`;
    cerceve.title = v.textContent.trim();
    cerceve.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    cerceve.referrerPolicy = 'strict-origin-when-cross-origin';
    pencere.append(cerceve);
    pencere.setAttribute('aria-label', cerceve.title);
    pencere.showModal();
  }));
}

// İletişim formu: mesajı hazırlar, WhatsApp'ta veya e-postada açar. Hiçbir veri saklanmaz.
const form = document.querySelector('#randevu-formu');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = new FormData(form);
    const ad = v.get('ad').trim();
    const mesaj = v.get('mesaj').trim();
    const metin = [
      `Merhaba${ad ? `, ben ${ad}` : ''}.`,
      `${v.get('konu')} hakkında bilgi ve randevu almak istiyorum.`,
      mesaj,
    ].filter(Boolean).join('\n');
    if (e.submitter?.value === 'eposta') {
      location.href = `mailto:ladonpsikoloji@gmail.com?subject=${encodeURIComponent('Randevu talebi')}&body=${encodeURIComponent(metin)}`;
    } else {
      window.open(`https://wa.me/905461484749?text=${encodeURIComponent(metin)}`, '_blank', 'noopener');
    }
  });
}
