/* Lápis — páginas de artigo: céu do topo, ouvir em voz alta e mandar para alguém. */
(function (root) {
  /* O mesmo céu da página inicial, parado. */
  for (const cv of document.querySelectorAll('canvas.stars')) {
    const draw = () => {
      const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w || !h) return;
      cv.width = w * d; cv.height = h * d;
      const g = cv.getContext('2d'); g.scale(d, d);
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = Math.round(w * h / 2600); i > 0; i--) {
        g.globalAlpha = .25 + rnd() * .7; g.fillStyle = rnd() < .12 ? '#ffe3a1' : '#ffffff';
        g.beginPath(); g.arc(rnd() * w, rnd() * h, rnd() < .92 ? rnd() * .9 + .2 : rnd() * 1.4 + .9, 0, 7); g.fill();
      }
    };
    draw(); new ResizeObserver(draw).observe(cv);
  }

  const art = document.getElementById('artigo'); if (!art) return;
  const titulo = art.querySelector('h1').textContent, slug = art.dataset.slug;
  const medir = (n, p) => { if (root.LapisMedida) root.LapisMedida.track(n, p); };
  medir('artigo_aberto', { artigo: slug });
  root.LapisLeitor.attach(art);

  /* No celular abre a lista de aplicativos do aparelho; no computador, o WhatsApp. */
  document.getElementById('art-mandar').onclick = async () => {
    const msg = `Li este texto e lembrei de você: ${titulo}`, url = location.origin + location.pathname;
    medir('convite', { convite: 'artigo', onde: slug });
    if (navigator.share && matchMedia('(pointer:coarse)').matches) {
      try { await navigator.share({ title: titulo, text: msg, url }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    root.open('https://wa.me/?text=' + encodeURIComponent(`${msg}\n${url}`), '_blank', 'noopener');
  };
})(window);
