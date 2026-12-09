/* Krom Yapı · Son Tasarım — ana sayfadaki kaydırılabilir duyuru listesi. Süzgeç, lightbox, video: /assets/cekirdek.js */
(function () {
  'use strict';
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };

  /* R11 · Hizmet & Ürünler ürün araması: [data-urun-ara="#kap"] yazdıkça kap içindeki [data-urun-metin] öğelerini süzer;
     [data-arama-yok] aramada gizlenir, [data-arama-var] aramada görünür; [data-urun-blok] içinde eşleşme kalmazsa gizlenir */
  var kucukHarf = function (t) { return (t || '').toLocaleLowerCase('tr'); };
  $$('[data-urun-ara]').forEach(function (girdi) {
    var kap = $(girdi.dataset.urunAra);
    if (!kap) return;
    var ogeler = $$('[data-urun-metin]', kap), bos = $('[data-urun-bos]', kap);
    girdi.addEventListener('input', function () {
      var q = kucukHarf(girdi.value.trim()), n = 0;
      ogeler.forEach(function (o) { var ok = !q || o.dataset.urunMetin.indexOf(q) >= 0; o.classList.toggle('hidden', !ok); if (ok) n++; });
      $$('[data-urun-blok]', kap).forEach(function (b) { b.classList.toggle('hidden', !!q && !$$('[data-urun-metin]:not(.hidden)', b).length); });
      $$('[data-arama-yok]', kap).forEach(function (x) { x.classList.toggle('hidden', !!q); });
      $$('[data-arama-var]', kap).forEach(function (x) { x.classList.toggle('hidden', !q); x.classList.toggle('grid', !!q); });
      if (bos) bos.classList.toggle('hidden', !q || n > 0);
    });
  });

  /* Sahadan: kaydırılabilir duyuru listesi — sona gelince alttaki "kaydırın" ipucu kaybolur */
  $$('[data-kaydir-liste]').forEach(function (liste) {
    var ipucu = $('[data-kaydir-ipucu]', liste.parentNode);
    if (!ipucu) return;
    var guncelle = function () { ipucu.classList.toggle('opacity-0', liste.scrollTop + liste.clientHeight >= liste.scrollHeight - 8); };
    liste.addEventListener('scroll', guncelle, { passive: true });
    guncelle();
  });
})();
