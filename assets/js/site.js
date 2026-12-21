// Comportamentos do site: menu no celular, animação ao rolar e envio do formulário.
{
  // Menu no celular
  const lateral = document.getElementById('lateral');
  const botao = document.getElementById('botao-menu');
  if (botao) botao.addEventListener('click', () => {
    const aberto = lateral.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', aberto);
  });

  // Elementos surgem suavemente ao entrar na tela
  const itens = document.querySelectorAll('.revela');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visivel'), i * 70);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    itens.forEach((el) => obs.observe(el));
  } else {
    itens.forEach((el) => el.classList.add('visivel'));
  }

  // Formulário de contato (Web3Forms)
  const form = document.getElementById('formulario');
  if (form) {
    const aviso = document.getElementById('aviso');
    const msg = (texto, tipo) => { aviso.textContent = texto; aviso.className = 'aviso ' + (tipo || ''); };
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!form.dataset.chave) { msg(form.dataset.naoConfigurado, 'erro'); return; }
      const btn = form.querySelector('button');
      btn.disabled = true;
      msg(form.dataset.enviando);
      try {
        const dados = Object.fromEntries(new FormData(form));
        const r = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(dados)
        });
        const j = await r.json();
        if (j.success) { form.reset(); msg(form.dataset.sucesso, 'ok'); }
        else msg(form.dataset.erro, 'erro');
      } catch (e) {
        msg(form.dataset.erro, 'erro');
      }
      btn.disabled = false;
    });
  }
}

// Contador de visitas no rodapé (total do site, vindo do GoatCounter).
// Se a contagem pública estiver desligada no GoatCounter, o contador continua escondido.
{
  const contador = document.getElementById('contador');
  const conta = contador && contador.dataset.goatcounterSite;
  if (conta) {
    fetch('https://' + conta + '.goatcounter.com/counter/TOTAL.json')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((dados) => {
        const n = parseInt(String(dados.count).replace(/\D/g, ''), 10);
        if (!n) return;
        contador.querySelector('.contador-num').textContent = n.toLocaleString(contador.dataset.idioma || 'pt-BR');
        contador.hidden = false;
      })
      .catch(() => {});
  }
}
