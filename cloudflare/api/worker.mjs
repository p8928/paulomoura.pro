/* api.paulomoura.pro: o endereço público dos formulários, da medição e dos materiais do site.
 *
 * Quem guarda os dados é o Worker do M-Intel (repositório v72), que é de outra conta da
 * Cloudflare: um Worker não atende domínio de outra conta. Este Worker, na conta do
 * paulomoura.pro, é o endereço. Ele atende só as rotas abaixo e repassa cada pedido para lá,
 * com o IP e o país do visitante (lá o pedido parece vir deste Worker) e a chave CHAVE (secret,
 * a mesma do M_INTEL_REPASSE de lá, ver src/server/repasse.ts no v72). A chave só faz o IP e o
 * país valerem; não abre o M-Intel, que tem a própria (cloudflare/intel/).
 *
 * Público → lá:
 *   POST /formularios/candidatura, /formularios/material → /api/formularios/…
 *   POST /contato                                         → /api/contato
 *   POST /medir                                           → /api/medir
 *   GET  /materiais/<slug>?t=…  (o PDF, link de 24 horas) → /api/materiais/<slug>
 * OPTIONS (preflight) vale para as rotas de POST. Cookies não passam em nenhum sentido. */

const MAX_CORPO = 32 * 1024;
const POSTS = new Map([
  ['/formularios/candidatura', '/api/formularios/candidatura'],
  ['/formularios/material', '/api/formularios/material'],
  ['/contato', '/api/contato'],
  ['/medir', '/api/medir'],
]);
const PDF = /^\/materiais\/([a-z0-9][a-z0-9-]{0,88}[a-z0-9])$/;
const REPASSADOS = ['accept', 'accept-language', 'content-type', 'origin', 'referer', 'user-agent',
  'access-control-request-method', 'access-control-request-headers', 'range', 'if-none-match'];

const resposta = (texto, status) => new Response(texto, {
  status,
  headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow', 'content-type': 'text/plain; charset=utf-8' },
});

/* Para onde vai o pedido, ou null. */
function caminhoLa(metodo, caminho) {
  if ((metodo === 'POST' || metodo === 'OPTIONS') && POSTS.has(caminho)) return POSTS.get(caminho);
  const pdf = (metodo === 'GET' || metodo === 'HEAD') && PDF.exec(caminho);
  return pdf ? `/api/materiais/${pdf[1]}` : null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/' && request.method === 'GET') return Response.redirect('https://paulomoura.pro/', 301);
    const destino = caminhoLa(request.method, url.pathname);
    if (!destino) return resposta('Não encontrado.', 404);
    if (!env.CHAVE || env.CHAVE.length < 32 || !env.ORIGEM) return resposta('Fora do ar.', 503);
    if (Number(request.headers.get('content-length') || 0) > MAX_CORPO) return resposta('Grande demais.', 413);

    const cabecalhos = new Headers();
    for (const nome of REPASSADOS) {
      const valor = request.headers.get(nome);
      if (valor !== null) cabecalhos.set(nome, valor);
    }
    cabecalhos.set('x-repasse-chave', env.CHAVE);
    const ip = request.headers.get('cf-connecting-ip');
    if (ip) cabecalhos.set('x-visitante-ip', ip);
    if (request.cf?.country) cabecalhos.set('x-visitante-pais', request.cf.country);

    const la = new URL(destino, env.ORIGEM);
    if (destino.startsWith('/api/materiais/')) la.search = url.search;
    const comCorpo = request.method === 'POST';
    const corpo = comCorpo ? await request.arrayBuffer() : null;
    if (corpo && corpo.byteLength > MAX_CORPO) return resposta('Grande demais.', 413);

    let volta;
    try {
      volta = await fetch(la, { method: request.method, headers: cabecalhos, body: corpo, redirect: 'manual' });
    } catch {
      return resposta('Não deu para responder agora.', 502);
    }
    const saida = new Headers(volta.headers);
    saida.delete('set-cookie');
    saida.set('x-robots-tag', 'noindex, nofollow');
    return new Response(volta.body, { status: volta.status, statusText: volta.statusText, headers: saida });
  },
};
