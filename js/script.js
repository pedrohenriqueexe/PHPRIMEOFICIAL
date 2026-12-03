window.phok = true;
/* ========= EDITE AQUI ========= */
const CONFIG = {
  whatsapp: "5581989174422",
  instagram: "",   // cole o link do seu Instagram (ex: https://instagram.com/seuperfil). Vazio = não aparece
  aparelhos: [
    ["tv","Samsung"],["tv","LG"],["tv","Roku"],["tv","Android TV"],["tv","Fire TV"],
    ["phone","Android"],["phone","iPhone / iPad"],["pc","Windows PC / Notebook"]
  ],
  // Depoimentos REAIS de clientes (com autorização). Se ficar vazio, a seção some.
  // Exemplo de como adicionar:  {txt:"Texto do cliente", nome:"Nome"},
  depoimentos: [],
  faq: [
    {q:"Quais aparelhos são compatíveis?", a:"Trabalhamos com opções para Smart TVs Samsung e LG, Roku, Android TV, Fire TV, celulares, tablets, iPhone, iPad, PC e notebook."},
    {q:"Como sei qual aplicativo usar?", a:"Depende do aparelho. Informe o modelo e a PH Prime verifica uma opção adequada."},
    {q:"O aplicativo precisa de licença?", a:"Depende do aplicativo. Antes de ativar, informamos como funciona a opção escolhida, com valor e validade. As licenças são anuais."},
    {q:"A PH Prime ajuda na instalação?", a:"Sim. O suporte orienta na escolha, instalação e configuração do aplicativo compatível com o seu aparelho."},
    {q:"Posso trocar de aparelho?", a:"Sim. Se trocar de TV, celular ou computador, fale com a gente para verificarmos as opções do novo aparelho."}
  ]
};
/* ============================== */

const $ = s => document.querySelector(s);
const ICONS = {
  tv:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  pc:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4V8z"/>',
  support:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>'
};
const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
document.querySelectorAll('[data-ic]').forEach(el => el.innerHTML = svg(el.dataset.ic));
$('#chips').innerHTML = CONFIG.aparelhos.map(([i,t]) => `<span class="chip">${svg(i)}${t}</span>`).join('');
$('#faqList').innerHTML = CONFIG.faq.map(f => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('');
if (CONFIG.instagram){ const i=$('#foot-insta'); i.href=CONFIG.instagram; i.hidden=false; }
$('#year').textContent = new Date().getFullYear();

/* depoimentos (só aparecem se houver) */
if (CONFIG.depoimentos.length){
  $('#depoimentos').hidden = false;
  $('#quotes').innerHTML = CONFIG.depoimentos.map((d,i) => `<div class="quote ${i?'':'on'}"><p>“${d.txt}”</p><span>${d.nome}</span></div>`).join('');
  $('#dots').innerHTML = CONFIG.depoimentos.map((_,i) => `<button class="${i?'':'on'}" aria-label="Depoimento ${i+1}"></button>`).join('');
  const q = [...document.querySelectorAll('.quote')], d = [...document.querySelectorAll('#dots button')];
  let i = 0, timer;
  const go = n => { q[i].classList.remove('on'); d[i].classList.remove('on'); i = n; q[i].classList.add('on'); d[i].classList.add('on'); };
  const auto = () => { clearInterval(timer); timer = setInterval(() => { if (!document.hidden) go((i+1) % q.length); }, 5500); };
  d.forEach((b,n) => b.addEventListener('click', () => { go(n); auto(); }));
  auto();
}

/* menu mobile */
const nav = $('#nav'), menu = $('#menu');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }));

/* cabeçalho */
let tick = false;
addEventListener('scroll', () => {
  if (tick) return; tick = true;
    requestAnimationFrame(() => { $('#top').classList.toggle('solid', scrollY > 40); $('#totop').classList.toggle('show', scrollY > 600); tick = false; });
}, {passive:true});

/* animações entram e saem: ao voltar, tocam de novo */
const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)),
  {threshold:.12, rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
new IntersectionObserver(([e]) => document.body.classList.toggle('off', !e.isIntersecting && scrollY > innerHeight)).observe($('#hero'));

/* botões dos apps já escolhem o assunto no formulário */
document.querySelectorAll('[data-interesse]').forEach(b => b.addEventListener('click', () => { $('#f-assunto').value = b.dataset.interesse; }));

/* formulário -> WhatsApp */
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const assunto = $('#f-assunto').value, suporte = assunto === 'Preciso de suporte';
  let t = suporte ? 'Olá! Vim pelo site da PH Prime e preciso de suporte.' : 'Olá! Vim pelo site da PH Prime.';
  t += `\n\nNome: ${$('#f-nome').value.trim()}\nAparelho: ${$('#f-aparelho').value}\nAssunto: ${assunto}`;
  const m = $('#f-msg').value.trim(); if (m) t += `\n\nMensagem: ${m}`;
  window.open(`https://api.whatsapp.com/send?phone=${CONFIG.whatsapp}&text=${encodeURIComponent(t)}`, '_blank', 'noopener');
});

/* menu destaca a seção em que o cliente está */
(function(){
  const links = [...document.querySelectorAll('nav a[href^="#"]:not(.btn)')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(es => es.forEach(e => {
    const a = map.get(e.target.id);
    if (a && e.isIntersecting){ links.forEach(l => l.classList.remove('active')); a.classList.add('active'); }
  }), {rootMargin:'-45% 0px -50% 0px'});
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
})();

/* botão voltar ao início */
$('#totop').addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));