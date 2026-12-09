/* Medição própria do paulomoura.pro, lida no M-Intel (o Room do paulomoura.pro, na Central da
   Stande). Manda páginas vistas e eventos para o coletor da Stande (stande.com.br/api/medir),
   que reconhece o site pela origem do pedido e confere tudo de novo antes de gravar.

   Sem cookie. A visita é um código aleatório guardado na memória da aba (sessionStorage),
   trocado depois de 30 minutos sem página nova: liga as páginas de uma mesma visita e some
   quando a aba fecha. Nada do que a pessoa digita é lido aqui: do formulário saem só o nome
   do campo e o tempo, nunca o valor.

   Eventos na hora em que acontecem:
   - clique em link para fora (`saida:<domínio>`, `saida:email`, `saida:telefone`);
   - etapas da candidatura (`candidatura:<etapa>`, com o tempo desde a etapa anterior);
   - volta no formulário (`form:candidatura:voltou`);
   - clique onde não há nada clicável (`clique-morto`, com a descrição do elemento);
   - erro de JavaScript (`erro:js`, com a mensagem);
   - qualquer elemento com `data-medir="nome"` manda `nome` ao ser clicado.

   Eventos do fim da página, num envio só, quando ela fica oculta: até onde rolou
   (`rolagem`), seções vistas (`secoes`), desempenho medido no aparelho (`vital:*`) e, se a
   candidatura foi começada e não enviada, onde a pessoa parou (`form:candidatura:saiu`).

   Enquanto a página está aberta e à vista, ela avisa de tempos em tempos que continua ali
   (`vivo`), para o "agora no site" do M-Intel.

   Só com o aceite da categoria Analytics no banner (components/site/CookieConsent.astro),
   cada linha leva também um código de visitante deste navegador, e passam a ser medidos a
   posição de cada clique, para o mapa de calor, e o trecho selecionado ou copiado. Não há
   gravação de sessão no paulomoura.pro. */

const COLETOR = 'https://stande.com.br/api/medir';
const HOSTS = new Set(['paulomoura.pro', 'www.paulomoura.pro']);
const CHAVE_DA_VISITA = 'moura:visita';
const CHAVE_DA_ORIGEM = 'moura:origem';
const CHAVE_DO_CONSENTIMENTO = 'moura:cookie-consent';
const CHAVE_DO_VISITANTE = 'moura:visitante';
const CHAVE_NAO_MEDIR = 'moura:nao-medir';
const INATIVIDADE = 30 * 60_000;
const AO_VIVO = { batidaMs: 45_000, maxBatidas: 40 } as const;

/* ---- Consentimento ------------------------------------------------------------------ */

function aceitou(): boolean {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_DO_CONSENTIMENTO) ?? 'null') as { accepted?: string[] } | null;
    return Array.isArray(salvo?.accepted) && salvo!.accepted.includes('analytics');
  } catch {
    return false;
  }
}

/* Código aleatório deste navegador, criado no primeiro uso depois do aceite. Sem aceite, não
   existe, e o que existir é apagado. */
function codigoDoVisitante(): string | null {
  try {
    if (!aceitou()) {
      localStorage.removeItem(CHAVE_DO_VISITANTE);
      return null;
    }
    let codigo = localStorage.getItem(CHAVE_DO_VISITANTE);
    if (!codigo || !/^[0-9a-f-]{36}$/.test(codigo)) {
      codigo = crypto.randomUUID();
      localStorage.setItem(CHAVE_DO_VISITANTE, codigo);
    }
    return codigo;
  } catch {
    return null;
  }
}

/* ---- Visita, origem e desligamento ----------------------------------------------------- */

let reserva = '';
let daPagina = '';
const aleatorio = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => b.toString(16).padStart(2, '0')).join('');

function visita(): string {
  try {
    const agora = Date.now();
    const salvo = JSON.parse(sessionStorage.getItem(CHAVE_DA_VISITA) ?? 'null') as { id: string; ultimo: number } | null;
    const id = daPagina || (salvo && agora - salvo.ultimo < INATIVIDADE ? salvo.id : aleatorio());
    sessionStorage.setItem(CHAVE_DA_VISITA, JSON.stringify({ id, ultimo: agora }));
    return id;
  } catch {
    return (reserva ||= daPagina || aleatorio());
  }
}

/* ?nao-medir=1 desliga a medição neste navegador (o do dono, o de quem testa); ?nao-medir=0
   religa. */
function medicaoDesligada(): boolean {
  try {
    const pedido = new URLSearchParams(location.search).get('nao-medir');
    if (pedido === '1') localStorage.setItem(CHAVE_NAO_MEDIR, '1');
    if (pedido === '0') localStorage.removeItem(CHAVE_NAO_MEDIR);
    return localStorage.getItem(CHAVE_NAO_MEDIR) === '1';
  } catch {
    return false;
  }
}

/* De onde a visita veio, guardado na primeira página da aba: parâmetros de campanha (utm_*) e
   o domínio de quem mandou a visita. Identificadores de clique (gclid, fbclid) ficam de fora. */
const CAMPOS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
function origemDaVisita(): string {
  try {
    const params = new URLSearchParams(location.search);
    const utm = CAMPOS.filter(c => params.get(c)).map(c => `${c}=${(params.get(c) ?? '').slice(0, 40)}`);
    let ref = '';
    try {
      const url = new URL(document.referrer);
      if (url.host !== location.host) ref = url.host;
    } catch { /* sem referência */ }
    if (utm.length > 0 || (ref && !sessionStorage.getItem(CHAVE_DA_ORIGEM))) {
      sessionStorage.setItem(CHAVE_DA_ORIGEM, [...utm, ...(ref ? [`ref=${ref}`] : [])].join('&').slice(0, 200));
    }
    return sessionStorage.getItem(CHAVE_DA_ORIGEM) ?? '';
  } catch {
    return '';
  }
}

/* O detalhe é texto da própria página; mesmo assim, e-mail, número longo e parâmetros de
   endereço nunca saem. O coletor limpa de novo. */
function limparDetalhe(texto: string): string {
  return texto
    .replace(/[^\s@]+@[^\s@]+/g, '[email]')
    .replace(/\+?\(?\d[\d\s.()-]{6,}\d/g, '[número]')
    .replace(/[?#]\S*/g, '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
}

const caminho = () => location.pathname;

/* ---- Envio -------------------------------------------------------------------------- */

type Linha = { tipo: 'pagina' | 'evento'; evento?: string; detalhe?: string; valor?: number };

function linha(l: Linha): string {
  const corpo = new URLSearchParams({ v: visita(), t: l.tipo, c: caminho(), o: origemDaVisita() });
  if (l.evento) corpo.set('e', l.evento.toLowerCase().slice(0, 60));
  if (l.detalhe) corpo.set('d', limparDetalhe(l.detalhe));
  if (l.valor !== undefined && Number.isFinite(l.valor)) corpo.set('n', String(Math.round(l.valor)));
  const visitante = codigoDoVisitante();
  if (visitante) corpo.set('p', visitante);
  return corpo.toString();
}

/* Várias linhas num envio só, uma por linha do corpo. text/plain: o navegador manda sem
   pedir licença antes, e o coletor responde com a origem liberada. */
function despachar(linhas: string[]): void {
  try {
    /* Evento que chega antes do script da página (o formulário monta primeiro): a medição
       começa aqui, com a página vista antes do evento. */
    if (!iniciada) iniciarMedicao();
    if (!linhas.length || !iniciada) return;
    const corpo = new Blob([linhas.slice(0, 20).join('\n')], { type: 'text/plain' });
    if (!navigator.sendBeacon?.(COLETOR, corpo)) {
      fetch(COLETOR, { method: 'POST', body: corpo, keepalive: true, mode: 'cors', credentials: 'omit' }).catch(() => {});
    }
  } catch { /* medir nunca atrapalha a página */ }
}

const enviar = (l: Linha) => despachar([linha(l)]);
export const medirEvento = (nome: string, detalhe?: string, valor?: number) => enviar({ tipo: 'evento', evento: nome, detalhe, valor });

/* ---- Fim da página ------------------------------------------------------------------ */

const noFim: (() => Linha[])[] = [];
let encerrada = false;
function encerrar(): void {
  if (encerrada) return;
  encerrada = true;
  despachar(noFim.flatMap(f => { try { return f(); } catch { return []; } }).map(linha));
}

/* ---- Candidatura -------------------------------------------------------------------- */

let etapaAtual = '';
let etapaDesde = performance.now();
let candidaturaEnviada = false;

/* Etapa da candidatura alcançada, com o tempo gasto na anterior. `inicio` é o formulário
   aberto; quem só abriu não "começou". `envio` é a candidatura enviada. */
export function medirEtapa(passo: string): void {
  const agora = performance.now();
  medirEvento(`candidatura:${passo}`, undefined, agora - etapaDesde);
  if (passo === 'envio') candidaturaEnviada = true;
  etapaAtual = passo;
  etapaDesde = agora;
}

export const medirVolta = () => medirEvento('form:candidatura:voltou', etapaAtual);

noFim.push(() => candidaturaEnviada || !etapaAtual || etapaAtual === 'inicio' ? [] : [{
  tipo: 'evento', evento: 'form:candidatura:saiu', detalhe: `${etapaAtual}:-`, valor: performance.now() - etapaDesde,
}]);

/* ---- Leitura da página ----------------------------------------------------------------- */

function rolagem(): void {
  let maximo = 0;
  const medir = () => {
    const altura = document.documentElement.scrollHeight;
    if (altura > 0) maximo = Math.max(maximo, Math.min(100, ((scrollY + innerHeight) / altura) * 100));
  };
  medir();
  addEventListener('scroll', medir, { passive: true });
  noFim.push(() => [{ tipo: 'evento', evento: 'rolagem', valor: Math.round(maximo / 5) * 5 }]);
}

function secoes(): void {
  if (!('IntersectionObserver' in window)) return;
  const vistas = new Set<string>();
  const todas = Array.from(document.querySelectorAll<HTMLElement>('main section')).filter(s => !s.parentElement?.closest('main section'));
  const nomes = new Map(todas.map((s, i) => [s, s.id || (i === 0 ? 'abertura' : '')]));
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      const nome = nomes.get(e.target as HTMLElement);
      if (!nome || !e.isIntersecting) continue;
      if (e.intersectionRect.height >= innerHeight / 3 || e.intersectionRatio > 0.95) { vistas.add(nome); obs.unobserve(e.target); }
    }
  }, { threshold: [0, 0.25, 0.5, 0.75, 0.96] });
  todas.forEach(s => nomes.get(s) && obs.observe(s));
  noFim.push(() => vistas.size ? [{ tipo: 'evento', evento: 'secoes', detalhe: [...vistas].join(',') }] : []);
}

function vitais(): void {
  if (!('PerformanceObserver' in window)) return;
  let lcp = 0, inp = 0, cls = 0, janela = 0, inicioJanela = 0, ultimo = 0;
  let escondidaEm = document.visibilityState === 'hidden' ? 0 : Infinity;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') escondidaEm = Math.min(escondidaEm, performance.now());
  });
  const observar = (tipo: string, f: (l: PerformanceEntryList) => void, extra: Record<string, unknown> = {}) => {
    try { new PerformanceObserver(l => f(l.getEntries())).observe({ type: tipo, buffered: true, ...extra } as PerformanceObserverInit); } catch { /* sem suporte */ }
  };
  observar('largest-contentful-paint', l => { for (const e of l) if (e.startTime < escondidaEm) lcp = e.startTime; });
  observar('event', l => {
    for (const e of l as (PerformanceEntry & { interactionId?: number })[]) if (e.interactionId) inp = Math.max(inp, e.duration);
  }, { durationThreshold: 16 });
  observar('layout-shift', l => {
    for (const e of l as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
      if (e.hadRecentInput) continue;
      if (e.startTime - ultimo > 1000 || e.startTime - inicioJanela > 5000) { janela = 0; inicioJanela = e.startTime; }
      janela += e.value; ultimo = e.startTime; cls = Math.max(cls, janela);
    }
  });
  noFim.push(() => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const linhas: Linha[] = [];
    if (lcp) linhas.push({ tipo: 'evento', evento: 'vital:lcp', valor: lcp });
    if (inp) linhas.push({ tipo: 'evento', evento: 'vital:inp', valor: inp });
    linhas.push({ tipo: 'evento', evento: 'vital:cls', valor: cls * 1000 });
    if (nav && nav.responseStart > 0) linhas.push({ tipo: 'evento', evento: 'vital:ttfb', valor: nav.responseStart });
    return linhas;
  });
}

function erros(): void {
  let enviados = 0;
  const registrar = (mensagem: string) => { if (enviados++ < 5) medirEvento('erro:js', mensagem || 'erro sem mensagem'); };
  addEventListener('error', (e) => {
    if (!(e instanceof ErrorEvent) || (!e.filename && /^script error\.?$/i.test(e.message))) return;
    const arquivo = (e.filename ?? '').split('/').pop()?.split('?')[0] ?? '';
    registrar(`${e.message}${arquivo ? ` (${arquivo}:${e.lineno})` : ''}`);
  });
  addEventListener('unhandledrejection', (e) => registrar(`promessa: ${e.reason instanceof Error ? e.reason.message : String(e.reason)}`));
}

const NOMES: Record<string, string> = { H1: 'título', H2: 'título', H3: 'título', H4: 'título', IMG: 'imagem', PICTURE: 'imagem', SVG: 'ícone', FIGURE: 'imagem', P: 'texto', SPAN: 'texto', STRONG: 'texto', EM: 'texto', SMALL: 'texto', LI: 'item de lista', TD: 'célula', TH: 'célula', A: 'link', BUTTON: 'botão', SUMMARY: 'pergunta' };
function descrever(el: HTMLElement): string {
  const curto = (t: string | null | undefined) => (t ?? '').trim().replace(/\s+/g, ' ');
  const texto = curto(el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt'));
  const secao = el.closest<HTMLElement>('main section, section, header, footer');
  const titulo = curto(secao?.querySelector('h1, h2, h3')?.textContent);
  const onde = secao?.id ? secao.id : titulo && titulo.length <= 40 && titulo !== texto ? `"${titulo}"` : secao?.tagName === 'FOOTER' ? 'rodapé' : secao?.tagName === 'HEADER' ? 'cabeçalho' : '';
  return `${NOMES[el.tagName.toUpperCase()] ?? 'elemento'}${texto && texto.length <= 60 ? ` "${texto.slice(0, 50)}"` : ' sem texto'}${onde ? `, na seção ${onde}` : ''}`;
}

const CLICAVEL = 'a, button, input, select, textarea, label, summary, details, video, [role="button"], [tabindex], [data-medir], [contenteditable]';
const CONTEUDO = 'h1, h2, h3, h4, h5, h6, img, picture, svg, figure, li, p, span, strong, em, small, td, th';
function cliquesMortos(): void {
  let enviados = 0;
  document.addEventListener('click', (e) => {
    const alvo = e.target instanceof Element ? e.target : null;
    if (!alvo || e.detail > 1 || alvo.closest(CLICAVEL) || alvo.closest('form') || enviados >= 5) return;
    if (!getSelection()?.isCollapsed) return;
    const el = alvo.closest<HTMLElement>(CONTEUDO);
    if (!el) return;
    const texto = (el.innerText ?? '').trim();
    if (!/^(IMG|PICTURE|SVG|FIGURE)$/i.test(el.tagName) && !(texto && texto.length <= 60)) return;
    enviados++;
    medirEvento('clique-morto', descrever(el));
  });
}

/* ---- Só com o aceite ------------------------------------------------------------------- */

function trechos(): void {
  let enviados = 0;
  let ultimo = '';
  let espera = 0;
  const registrar = (evento: 'selecao' | 'copia') => {
    if (!aceitou() || enviados >= 4) return;
    const sel = getSelection();
    if (!sel || sel.isCollapsed) return;
    const no = sel.anchorNode;
    const el = (no instanceof Element ? no : no?.parentElement) as HTMLElement | null;
    if (!el || el.closest('form, input, textarea, [contenteditable]')) return;
    const texto = sel.toString().trim().replace(/\s+/g, ' ');
    if (texto.length < 8) return;
    const chave = `${evento}|${texto.slice(0, 50)}`;
    if (chave === ultimo) return;
    ultimo = chave;
    enviados++;
    const secao = el.closest<HTMLElement>('main section, section, header, footer');
    medirEvento(evento, `"${texto.slice(0, 50)}${texto.length > 50 ? '…' : ''}"${secao?.id ? `, na seção ${secao.id}` : ''}`);
  };
  document.addEventListener('selectionchange', () => {
    clearTimeout(espera);
    espera = window.setTimeout(() => registrar('selecao'), 900);
  });
  document.addEventListener('copy', () => registrar('copia'));
}

function mapaDeCalor(): void {
  let fila: string[] = [];
  let enviados = 0;
  const esvaziar = () => { if (fila.length) despachar(fila); fila = []; };
  document.addEventListener('click', (e) => {
    const visitante = codigoDoVisitante();
    const largura = document.documentElement.scrollWidth;
    const altura = document.documentElement.scrollHeight;
    if (!visitante || !largura || !altura || enviados >= 60) return;
    const corpo = new URLSearchParams({
      t: 'clique', c: caminho(), p: visitante,
      x: String(Math.round((e.pageX / largura) * 1000)),
      y: String(Math.round((e.pageY / altura) * 10000)),
    });
    const alvo = e.target instanceof Element ? e.target : null;
    const controle = alvo?.closest<HTMLElement>('a, button, summary, [role="button"], [data-medir]');
    const el = controle ?? (alvo as HTMLElement | null);
    if (el && !el.closest('form, input, select, textarea')) {
      const texto = (el.innerText || el.getAttribute('aria-label') || '').trim();
      if (controle || (texto && texto.length <= 60)) corpo.set('d', limparDetalhe(descrever(el)));
    }
    fila.push(corpo.toString());
    enviados++;
    if (fila.length >= 15) esvaziar();
  }, { capture: true });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') esvaziar(); });
  addEventListener('pagehide', esvaziar);
}

let comAceiteIniciado = false;
function iniciarComAceite(): void {
  if (comAceiteIniciado || !aceitou()) return;
  comAceiteIniciado = true;
  trechos();
  mapaDeCalor();
}

/* ---- Agora no site ---------------------------------------------------------------------- */

function avisarQueContinua(): void {
  let avisos = 0;
  const timer = setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    if (++avisos > AO_VIVO.maxBatidas) return clearInterval(timer);
    despachar([new URLSearchParams({ v: daPagina, t: 'vivo', c: caminho() }).toString()]);
  }, AO_VIVO.batidaMs);
}

function nomeDaSaida(link: HTMLAnchorElement): string | null {
  if (link.protocol === 'mailto:') return 'saida:email';
  if (link.protocol === 'tel:') return 'saida:telefone';
  if (!/^https?:$/.test(link.protocol) || link.host === location.host) return null;
  return `saida:${link.hostname.replace(/^www\./, '')}`;
}

let iniciada = false;
export function iniciarMedicao(): void {
  /* Dentro de um quadro (a prévia do mapa de calor no M-Intel), a página não é uma visita. */
  if (iniciada || window.self !== window.top || !HOSTS.has(location.hostname) || medicaoDesligada()) return;
  iniciada = true;
  daPagina = visita();
  enviar({ tipo: 'pagina' });
  document.addEventListener('click', (e) => {
    const alvo = e.target instanceof Element ? e.target : null;
    const declarado = alvo?.closest<HTMLElement>('[data-medir]');
    if (declarado?.dataset.medir) medirEvento(declarado.dataset.medir);
    const link = alvo?.closest<HTMLAnchorElement>('a[href]');
    const saida = link && nomeDaSaida(link);
    if (saida) medirEvento(saida);
  }, { capture: true });
  rolagem();
  secoes();
  vitais();
  erros();
  cliquesMortos();
  avisarQueContinua();
  iniciarComAceite();
  /* Aceite dado com a página aberta: liga na hora. */
  addEventListener('moura:consent', iniciarComAceite);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') encerrar();
    else encerrada = false;
  });
  addEventListener('pagehide', encerrar);
}
