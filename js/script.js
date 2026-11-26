/* EmojiSearch — busca sem acento, tons de pele, recentes, bandeja para copiar vários */

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const banco = {
  ler(k, padrao) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? padrao; } catch { return padrao; } },
  salvar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem storage */ } }
};
const escapar = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// monta a lista a partir do texto em emojis.js
const LISTA = Object.entries(CATEGORIAS).flatMap(([cat, [, txt]]) => txt.trim().split('\n').map((l) => { const [e, nome, extra = ''] = l.split('|'); return { e, nome, extra, cat, chave: norm(`${nome} ${extra}`) }; }));
const TONS = [['', '✋'], ['\u{1F3FB}', '✋🏻'], ['\u{1F3FC}', '✋🏼'], ['\u{1F3FD}', '✋🏽'], ['\u{1F3FE}', '✋🏾'], ['\u{1F3FF}', '✋🏿']];
// emojis que aceitam tom de pele (mãos e pessoas simples)
const COM_TOM = new Set('👋🤚✋👌🤌✌️🤞🤟🤘🤙👈👉👆👇☝️👍👎✊👊👏🙌🫶👐🙏✍️💅💪👶🧒👦👧🧑👨👩🧓👴👵👮👷🙋🙅🙆🤷🤦🏃🚶💃🕺🧘🦸🧙🧛🧜🏋️🚴🏊🏄'.match(/\p{Extended_Pictographic}️?/gu));
let tom = banco.ler('es_tom', ''), recentes = banco.ler('es_recentes', []), selecao = [];

function comTom(e) {
  if (!tom) return e;
  const base = e.replace(/️/g, ''), primeiro = [...base][0];
  if (!COM_TOM.has(primeiro) && !COM_TOM.has(primeiro + '️')) return e;
  // em sequências (ex.: 👩‍⚕️) o tom vai logo depois do primeiro emoji
  return primeiro + tom + base.slice(primeiro.length);
}
const botao = (x) => { const e = comTom(x.e); return `<button class="emoji" data-e="${escapar(e)}" data-nome="${escapar(x.nome)}" aria-label="${escapar(x.nome)}">${e}<span class="dica">${escapar(x.nome)}</span></button>`; };

/* ---------- Busca com pontuação ---------- */
function buscar(q) {
  const termos = norm(q).split(/\s+/).filter(Boolean);
  return LISTA.map((x) => {
    let p = 0; const nome = norm(x.nome);
    for (const t of termos) {
      if (nome === t) p += 100; else if (nome.startsWith(t)) p += 60; else if (new RegExp(`\\b${t}`).test(nome)) p += 40;
      else if (new RegExp(`\\b${t}`).test(x.chave)) p += 25; else if (x.chave.includes(t)) p += 10; else return null;
    }
    return { x, p };
  }).filter(Boolean).sort((a, b) => b.p - a.p || a.x.nome.length - b.x.nome.length).map((r) => r.x);
}

/* ---------- Render ---------- */
function render() {
  const q = $('#busca').value.trim();
  $('#sec-recentes').hidden = !!q || !recentes.length;
  $('#recentes').innerHTML = recentes.map((e) => { const x = LISTA.find((l) => l.e === e) || { e, nome: 'emoji' }; return botao(x); }).join('');
  if (q) {
    const r = buscar(q);
    $('#resultados').innerHTML = r.length ? `<h2>Resultados <small>${r.length} para "${escapar(q)}"</small></h2><div class="grade">${r.map(botao).join('')}</div>` : '';
    $('#nada').hidden = r.length > 0; $('#cats').hidden = true;
  } else {
    $('#nada').hidden = true; $('#cats').hidden = false;
    $('#resultados').innerHTML = Object.entries(CATEGORIAS).map(([k, [titulo]]) => `<h2 id="cat-${k}">${titulo} <small>${LISTA.filter((x) => x.cat === k).length}</small></h2><div class="grade">${LISTA.filter((x) => x.cat === k).map(botao).join('')}</div>`).join('');
  }
  renderTons();
}
function renderTons() { $('#tons').innerHTML = TONS.map(([t, m]) => `<button role="radio" aria-checked="${tom === t}" data-tom="${t}" aria-label="Tom de pele ${t ? TONS.findIndex(([x]) => x === t) : 'padrão'}">${m}</button>`).join(''); }
$('#cats').innerHTML = Object.entries(CATEGORIAS).map(([k, [t]]) => `<a href="#cat-${k}" data-cat="${k}">${t}</a>`).join('');
function renderSelecao() {
  $('#selecao').innerHTML = selecao.length ? escapar(selecao.join('')) : '<span class="ph">Clique nos emojis para juntar vários e copiar de uma vez</span>';
  $('#selecao').scrollLeft = 1e6;
}

/* ---------- Ações ---------- */
async function copiar(txt, msg) { try { await navigator.clipboard.writeText(txt); toast(msg); return true; } catch { toast('Não foi possível copiar — selecione e copie manualmente'); return false; } }
function voar(el) {
  const r = el.getBoundingClientRect(), alvo = $('#selecao').getBoundingClientRect();
  const v = document.createElement('span'); v.className = 'voa'; v.textContent = el.dataset.e; v.style.left = r.left + 'px'; v.style.top = r.top + 'px'; document.body.append(v);
  requestAnimationFrame(() => { v.style.transform = `translate(${alvo.left + Math.min(alvo.width - 40, selecao.length * 28) - r.left}px, ${alvo.top - r.top}px) scale(.8)`; v.style.opacity = '.3'; });
  setTimeout(() => v.remove(), 480);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('.emoji'); if (!b) return;
  const em = b.dataset.e;
  // clique simples junta na bandeja; com Shift (ou duplo toque) copia direto
  if (e.shiftKey) { copiar(em, `${em} copiado!`); }
  else { selecao.push(em); voar(b); renderSelecao(); }
  recentes = [em, ...recentes.filter((x) => x !== em)].slice(0, 24); banco.salvar('es_recentes', recentes);
  $('#pisca').textContent = em;
});
document.addEventListener('dblclick', (e) => { const b = e.target.closest('.emoji'); if (!b) return; selecao.splice(-2, 2); renderSelecao(); copiar(b.dataset.e, `${b.dataset.e} copiado!`); });
$('#copiar-tudo').addEventListener('click', async () => { if (!selecao.length) return toast('Escolha alguns emojis primeiro'); if (await copiar(selecao.join(''), `${selecao.join('')} copiado!`)) { selecao = []; renderSelecao(); } });
$('#apagar-um').addEventListener('click', () => { selecao.pop(); renderSelecao(); });
$('#tons').addEventListener('click', (e) => { const b = e.target.closest('[data-tom]'); if (!b) return; tom = b.dataset.tom; banco.salvar('es_tom', tom); render(); });
$('#busca').addEventListener('input', render);
$('#limpar-rec').addEventListener('click', () => { recentes = []; banco.salvar('es_recentes', []); render(); });
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== $('#busca')) { e.preventDefault(); $('#busca').focus(); $('#busca').select(); }
  if (e.key === 'Escape' && document.activeElement === $('#busca')) { $('#busca').value = ''; render(); }
  if (e.key === 'Enter' && document.activeElement === $('#busca')) { const p = $('#resultados .emoji'); if (p) p.click(); }
});
// destaca a categoria visível
const obs = new IntersectionObserver((its) => its.forEach((it) => { if (it.isIntersecting) $$('.cats a').forEach((a) => a.classList.toggle('ativa', a.dataset.cat === it.target.id.slice(4))); }), { rootMargin: '-110px 0px -60% 0px' });
const observar = () => $$('h2[id^="cat-"]').forEach((h) => obs.observe(h));
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 1600); }
render(); observar(); renderSelecao();
$('#busca').addEventListener('input', () => { if (!$('#busca').value) observar(); });
