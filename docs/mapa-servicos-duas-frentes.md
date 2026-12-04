# Mapa de serviços em duas frentes

Base para a reformulação do paulomoura.pro. Montado em 16/10/2026 a partir do que foi
construído para a Klout (repositório `web_dev/klout`) e da oferta atual do site. Revisto em
02/11/2026: a frente Alcance saiu da oferta (ver "Fora da oferta") e os nomes de produto
(M-Signature, M-Core, M-Direction) foram abandonados. Ainda não é texto de
página: é o inventário do que se vende e da prova que existe.

Cada item diz se foi **entregue** à Klout ou se está em **plano/infraestrutura** (preparado,
sem campanha medida). Nenhum número de resultado entra aqui sem fonte; os que existem estão em
"Provas e fontes".

---

## A frase e as duas frentes

**Experiência digital** + final animado, alternando:

| Final | Fala com | Frente |
|---|---|---|
| para quem chega até você | o cliente do seu cliente | **Presença** |
| para quem faz acontecer | a equipe do seu cliente | **Ecossistema** |

O "Experiência digital" é parte fixa da frase; o final troca com animação.

As frentes não têm nome de produto. Presença e Ecossistema são descrições, e é assim que
aparecem no menu, nas páginas e no contato.

### O fio entre as duas

A empresa passa a ser **dona do próprio digital, em vez de alugar**. Na Klout, formulários,
medição (com mapa de calor e gravações) e documentos saíram de ferramentas pagas de terceiros e
foram para sistemas próprios. É um argumento que fala com o dono (custo, controle,
independência) e que agência de site e anúncio raramente consegue sustentar.

Presença é a porta de entrada; Ecossistema é a expansão. O case da Klout prova as duas, nessa
ordem.

O método Brand-Driven continua sendo o como: tudo parte do que a empresa sustenta de verdade.

---

## Presença: para quem chega até você

Resolve a empresa que é boa, mas não parece boa para quem procura por ela: no site, no Google ou
numa resposta de IA.

| Serviço | O que se entrega | Na Klout |
|---|---|---|
| Site institucional | estrutura por público (pessoa física e empresa), páginas de serviço, sobre, parceiros, termos e privacidade | entregue |
| Google Business Profile | criação e gestão do perfil, incluindo avaliações | entregue (perfil criado do zero) |
| Busca e respostas de IA (SEO/AEO) | conteúdo legível para buscador e para IA, dados estruturados, sitemap | entregue |
| Conteúdo editorial | blog com editor próprio e publicação agendada | entregue |
| Captação de contato | formulários de análise e atendimento com validação e origem da visita | entregue |
| Carreiras | página de vagas e candidatura | entregue |
| Privacidade e consentimento | banner de cookies, política de cookies, termos | entregue |
| Prova de autoridade | selos de padrão (Star, Supreme, Identity) | já existe no paulomoura.pro |

---

## Ecossistema: para quem faz acontecer

Resolve a equipe que trabalha espalhada em planilha, e-mail, Drive e ferramentas de terceiros,
sem controle de quem vê o quê, e a empresa que paga assinatura para cada uma delas.

| Serviço | O que se entrega | Na Klout |
|---|---|---|
| Central da empresa | painel interno com login, ativação e aprovação de contas, perfil e recuperação de senha | entregue |
| Permissões e trilha de auditoria | papéis por área, ação sensível registrada, nada apagado sem rastro | entregue |
| Formulários próprios | editor de formulários, respostas em planilha, link público, origem de cada envio | entregue |
| Implantação e documentos | processos, arquivos e pastas por cliente, com revisão de documento e lixeira | entregue |
| Cofre | guarda de credenciais e dados sensíveis da operação | entregue |
| Recrutamento | vagas, candidaturas, banco de talentos e notificações ao RH | entregue |
| Equipe comercial | cadastro de vendedores e acompanhamento dos envios | entregue |
| Integrações | ClickUp; Jotform, Pluga e RD Station substituídos pelas ferramentas próprias | ClickUp entregue; remoção das três assinaturas prevista para 2026 |
| Central de inteligência | medição do site no banco da empresa: visitas, funil, mapa de calor, gravações com consentimento, desempenho, perguntas prontas | entregue |

A central de inteligência mora aqui, mas é a ponte com a Presença: é ela que mostra o que o site
traz.

**Segurança aparece como princípio, nunca como detalhe técnico.** "Construído com segurança
desde o primeiro dia" fica na página do serviço. A arquitetura da Klout não aparece em lugar
nenhum, nem no case.

---

## Fora da oferta

**Tráfego pago (antiga frente Alcance).** Foi aprendido e a infraestrutura existe na Klout
(plano de Google Ads, landings, registro de conversões, piloto de anúncios no ChatGPT, tag do
LinkedIn), mas não há resultado medido. Sem resultado, a página venderia plano. Volta a ser
considerado quando houver uma campanha com retorno medido.

Fontes no repositório da Klout, para quando voltar: `docs/plano-google-ads-b2b-landings-klout.md`,
`docs/plano-piloto-openai-ads-klout.md`, `docs/runbook-ledger-conversoes-worker-d1.md`,
`docs/runbook-google-data-manager-worker.md`, `docs/runbook-segmentacao-b2b50-worker-d1.md`,
`docs/runbook-verificacao-servicos-financeiros-google-ads.md`.

**Direção contínua (antigo M-Direction) e carta de serviços contínuos.** Saem da oferta,
decidido em 02/11/2026. As páginas são redirecionadas (ver "Redirecionamentos").

---

## Provas e fontes

Conferido em 02/11/2026 no conector de indicadores da Klout (cópia atualizada em 02/11/2026,
07:29) e nas páginas da Contentsquare.

### Conversão do site: 139% acima da referência

| Dado | Valor | Fonte |
|---|---|---|
| Período | 11/10/2026 a 01/11/2026 (22 dias; a medição começa em 11/10) | indicadores Klout, conjunto `site` |
| Visitas | 503 (celular 353, computador 147, tablet 3) | idem |
| Pedidos de análise enviados | 29 (celular 28, computador 1) | idem |
| Conversão da Klout | 5,77% (29 ÷ 503) | cálculo |
| Peso do computador | 29,2% (147 ÷ 503); tablet somado ao celular | cálculo |
| Referência do mercado | computador 3,4%, celular 2,0% | Contentsquare, *Digital Experience Benchmarks*, guia de serviços financeiros (publicado em 22/10/2025, atualizado em 26/02/2026) |
| Referência pesada | 2,41% (0,292 × 3,4 + 0,708 × 2,0) | cálculo |
| Resultado | 5,77 ÷ 2,41 = 2,39 → **139% acima** | cálculo |

Texto de apoio do número pesado (substituído pelo do celular em 02/11/2026): "Conversão de sites de serviços financeiros, pesada pela divisão de
aparelhos da Klout (29,2% no computador). Fonte: Contentsquare, Digital Experience Benchmarks."

**Número escolhido (02/11/2026): "4x mais conversões pelo celular do que a média do setor financeiro".** Celular da
Klout 7,93% (28 ÷ 353) contra 2,0% da referência = 3,96 vezes.

Condições para manter o "4x":

- refazer a conta no dia de publicar; abaixo de 3,5 vezes, o "4x" não vale e a frase muda;
- a nota diz que é taxa (pedidos por visita no celular), o período e a fonte (Contentsquare,
  serviços financeiros);
- "média" é a do setor financeiro, não do mercado em geral.

Cuidados antes de publicar:

- **Por aparelho, o computador fica abaixo da referência:** 1 pedido em 147 visitas (0,7%)
  contra 3,4%. O resultado vem do celular: 28 em 353 (7,9%) contra 2,0%. Quem refizer a conta
  por aparelho vai ver isso. Opções: manter o número pesado (correto como está), ou trocar por
  "conversão no celular quase 4 vezes a referência", que é mais forte e não esconde nada.
- **Base pequena:** 22 dias e 29 pedidos. Atualizar o número antes de publicar, com o período
  escrito junto.
- **Pedido não é venda:** os 29 pedidos estão como "Novo" na Central. O texto fala em pedidos
  de análise, nunca em clientes ou vendas.
- **Definição de conversão:** na Klout, pedido enviado por visita. A Contentsquare mede
  sessões que convertem. Próximas o bastante para comparar, mas o texto de apoio deve dizer o
  que foi contado.
- Uma versão resumida do guia citada em busca trazia 3,81% e 2,03%; as três URLs da
  Contentsquare abertas em 02/11/2026 mostram 3,4% e 2,0%. Vale o que está na página.
  - contentsquare.com/guides/financial-services/conversions
  - contentsquare.com/guides/financial-services-digital-experience/conversions/
  - contentsquare.com/en/guides/financial-services-digital-experience/conversions/

### Uso dos sistemas internos

| Dado | 11/10 a 01/11/2026 | 19/09 a 10/10/2026 |
|---|---|---|
| Processos abertos na implantação | 83 | 103 |
| Documentos anexados | 924 | 967 |

Fonte: indicadores Klout, conjunto `implantacao` (Jurídico e lixeira fora). Prova que a equipe
usa o sistema no dia a dia.

### Assinaturas substituídas

| Dado | Valor | Fonte |
|---|---|---|
| Ferramentas | Jotform, Pluga e RD Station | informado por Paulo em 02/11/2026 |
| Custo somado | aproximadamente R$ 21 mil por ano | idem |
| Situação | removidas ao longo de 2026 ("a princípio") | idem |

Cuidados antes de publicar:

- **Só publicar o que já foi cancelado.** Se alguma das três ainda estiver ativa no dia, ela sai
  da lista e o valor cai junto.
- **Valor com base:** guardar as faturas ou os planos contratados de cada uma, para o número
  não depender de memória. Publicar como "cerca de R$ 21 mil por ano".
- **Nomes das ferramentas:** citados pelo nome (decidido em 02/11/2026). O texto diz que foram
  substituídas por ferramentas próprias, sem comparar qualidade.

### Pendentes

| Prova | O que falta |
|---|---|
| Google Business Profile: 79 avaliações, nota 4,9 | revisto por Paulo no dia de publicar, com o mês escrito junto |
| Pedidos ao longo do tempo | a Central tem pedidos desde 02/06/2026; o site só é medido desde 11/10 |

---

## O que atravessa as duas

- **Medição própria:** a mesma ferramenta serve à Presença (o site) e ao Ecossistema
  (indicadores na Central).
- **Independência:** sistemas próprios no lugar de assinaturas.
- **LGPD:** consentimento, retenção e política nas duas frentes, sem prometer o que só um
  advogado pode garantir.
- **Brand-Driven:** o método por trás de tudo.

---

## Diploma em Cibersegurança

Entra sem virar argumento técnico, em três lugares possíveis:

1. **Sobre:** uma linha factual na apresentação.
2. **Rodapé da frente Ecossistema:** assinatura curta, ligando o princípio de segurança a quem
   o aplica.
3. **Fim do case da Klout:** na apresentação de quem fez o trabalho, não no meio da história.

Dado informado em 17/10/2026: **Tecnólogo em Cibersegurança, UNIASSELVI, 2025**.

Sobre a instituição: o diploma não precisa ser o argumento. A prova é o trabalho, o sistema da
Klout funcionando. O diploma entra como dado factual, na apresentação, sem destaque de manchete:

- no Sobre e no fim do case: "Tecnólogo em Cibersegurança (2025)", com a instituição na linha
  de formação, como em qualquer currículo. Esconder a instituição pareceria evasivo para quem
  conferir;
- nunca como selo, título de seção ou frase de venda;
- certificações de mercado somam ao diploma (ordem abaixo). Não são condição para a
  reformulação.

### Certificações: ordem sugerida (revista em 02/11/2026)

Critério: quem precisa confiar em você em cada frente. A Presença quase não depende de
certificado; ali o portfólio fala. Onde pesa é no Ecossistema. Com o tráfego fora da oferta, o
Google Ads deixou de ser o primeiro.

1. **CompTIA Security+.** Frente Ecossistema. A certificação de segurança mais reconhecida
   fora do meio acadêmico; o melhor par para o tecnólogo e o que equilibra a percepção sobre a
   instituição.
2. **Conforme a direção:**
   - **ISO/IEC 27001** (Foundation, ou Lead Implementer), por PECB, EXIN ou BSI, se o foco for
     o sistema interno para empresas, sobretudo de setor regulado;
   - **IAPP CDPO/BR** (exame de LGPD + CIPM, em português), se o foco for privacidade e LGPD.
3. **Google Ads (Pesquisa e Mensuração), no Skillshop.** Só se o tráfego voltar à oferta.
   Básicas gratuitas, valem um ano.

Fora da lista: ISC2 CC (o programa gratuito encerrou novas inscrições em 20/05/2026; hoje é
pago e pesa menos que o Security+) e certificações de teste de invasão (CEH, OSCP), que apontam
para outro trabalho.

Preços e regras de renovação mudam: conferir no site oficial de cada uma antes de decidir.

Fontes: [ISC2, encerramento do One Million Certified](https://www.isc2.org/insights/2026/04/one-million-certified-cyber-conclusion),
[IAPP CDPO/BR](https://iapp.org/certify/cdpo/br),
[guia Google Ads 2026 (Markampus)](https://markampus.com/blog/google-ads-certification-free-guide-2026/),
[revisão do Skillshop (Reliablesoft)](https://www.reliablesoft.net/google-skillshop-review/).

---

## Decisões

| Ponto | Situação |
|---|---|
| Número de frentes | **duas** (Presença e Ecossistema), decidido em 02/11/2026. Alcance sai até haver resultado medido de mídia. |
| Nomes de produto | **nenhum**, decidido em 02/11/2026. M-Signature, M-Core e M-Direction saem; as frentes se chamam Presença e Ecossistema. |
| Direção contínua e carta de serviços contínuos | **saem da oferta**, decidido em 02/11/2026. |
| Selos e nomes "Moura" | **ficam**, decidido em 02/11/2026: Moura High Standards, Star, Supreme, Identity e M High Standards Klout são selos, não produtos, e a regra de não ter nome vale só para a oferta. |
| Landing de arquitetura em São Paulo | **sai**, decidido em 02/11/2026. Redireciona para Presença. |
| Pacotes e entrada | a rever. A venda mediante análise restritiva sai. |
| Número de conversão no site | **o do celular**, decidido em 02/11/2026: "4x mais conversões pelo celular do que a média do setor financeiro". Ver condições em "Provas e fontes". |
| Ferramentas no texto | **citar pelo nome** (Jotform, Pluga e RD Station), decidido em 02/11/2026. |
| Autorização da Klout para o case | **autorizado**, informado por Paulo em 02/11/2026, incluindo Central e indicadores. Guardar por escrito junto da autorização do site (`docs/autorizacao-publicacao-success-story-klout-seguros.*`). |
| Guia de copy | a definir; a ideia é algo 100% autoral. O sistema de copy da Stande não se aplica. |

### Sobre a entrada (para a revisão dos pacotes)

Hoje: candidatura com tamanho, orçamento e canal → "avaliação de compatibilidade" → resposta
só "caso exista aderência inicial ao método". O ponto mais restritivo é o último: quem não se
encaixa fica sem resposta.

Entrada possível por frente:

| Frente | Entrada |
|---|---|
| Presença | escopo e preço visíveis; pedido direto |
| Ecossistema | conversa de levantamento, porque cada operação é diferente; começa pelo que a empresa paga hoje em ferramentas (na Klout, cerca de R$ 21 mil por ano em três assinaturas) |

Regra para as duas: todo contato recebe resposta, mesmo quando é "agora não".

---

## Simplificação do site (proposta de 17/10/2026, revista em 02/11/2026)

### O problema

Hoje o visitante precisaria estudar antes de decidir abrir o formulário:

- **nomes próprios para aprender:** pelo menos nove (Brand-Driven e "método Brand-Driven",
  M-Signature, M-Direction, Moura High Standards, Star, Supreme, Identity, M High Standards
  Klout, carta de serviços contínuos). "Brand-Driven" aparece 10 vezes só na home;
- **home:** oito seções antes do formulário, cerca de 790 palavras (contagem aproximada do
  código) e um bloco interativo do método;
- **páginas:** 22 (produtos, selos, setores, landing de campanha, método em duas versões,
  autor, case);
- **formulário:** é candidatura (tamanho, orçamento, canal de aquisição, motivos), e a
  resposta só vem "caso exista aderência".

### Estrutura proposta

| Página | O que tem |
|---|---|
| Home | a frase animada, as duas frentes em uma linha cada, o case da Klout, quem faz e um contato curto |
| Presença | o que se entrega (site e Google Business Profile), o padrão dos selos e como começa |
| Ecossistema | o que se entrega, quanto a empresa deixa de pagar em ferramentas e como começa (conversa de levantamento) |
| Case Klout | a história e o resultado, sem detalhe de segurança |
| Sobre | Paulo, a formação, e o Brand-Driven como "como eu trabalho", numa página só |
| Editorial | continua: é o que traz busca e autoridade |
| Contato | nome, e-mail ou WhatsApp, qual das duas frentes, mensagem opcional; todo mundo recebe resposta |

### Sai do caminho principal

- **Selos (decidido em 17/10/2026: continuam existindo).** Star, Supreme e Identity, sob o
  High Standards, saem do menu principal e passam a morar na frente Presença: lá aparecem como
  o padrão que o site entregue cumpre, com uma página própria que explica os três e é ligada a
  partir de Presença, do case e do rodapé. Quem chega à home não precisa aprender os selos para
  entender a oferta; quem quer saber o padrão encontra tudo num lugar só.
- **Método:** as duas páginas do Brand-Driven viram uma seção do Sobre.
- **Fora do menu, mas no ar:** setores, para busca.
- **Landing de arquitetura em São Paulo (sai):** foi feita para campanha e perdeu a função com o
  tráfego fora da oferta. Junto com ela saem o link vindo de `setores/[slug].astro`, a parte
  dela no `cloudflare/landing-events-worker` (ver se o worker serve a mais alguma coisa antes de
  desligar) e o plano `docs/estrategia-google-ads-m-signature-arquitetura-sao-paulo.md`, que
  fica só como histórico. Se alguma campanha do Google Ads ainda aponta para ela, pausar antes
  de publicar.
- **Redirecionamento:** todo endereço que sair aponta para a página nova (301), para não
  perder o que o Google já indexou. Lista em "Redirecionamentos".

### Redirecionamentos

Endereços atuais com nome de produto (levantados em `src/pages` em 02/11/2026). O destino exato
depende das URLs novas; a coluna mostra a página.

| Endereço atual | Vai para |
|---|---|
| `/m-signature` | Presença |
| `/m-signature/arquitetura-sao-paulo` | Presença (a landing sai) |
| `/m-direction` | Home |
| `/m-direction/carta-de-servicos-continuos` | Home |
| `/brand-driven`, `/metodo-brand-driven` | Sobre (seção do método) |

Além das páginas, o nome aparece em `src/data/navigation.ts`, `src/data/brand.ts`, no menu
(`HeroNavigation.svelte`), no rodapé, no case da Klout, em termos, privacidade, candidatura e
setores. Tudo isso muda junto.

**Como redirecionar:** o site é estático no GitHub Pages, que não faz 301 de verdade. O
`redirects` do `astro.config.mjs` gera páginas com redirecionamento por meta refresh, que o
Google aceita como mudança de endereço, mas é mais lento para transferir a indexação. Se o
domínio passar pelo Cloudflare, dá para fazer 301 real com Redirect Rules. Decidir na
implementação.

### Teste da versão nova

Em 30 segundos na home, a pessoa sabe o que você faz, para quem e como começar, sem aprender
nenhum nome próprio.

### Relacionado

A M-Intel (o paulomoura.pro como segundo espaço na Central da Stande, com o Stande Room)
espera a definição do site. Ver a conversa de 16/10/2026: seletor na barra da Central, mesma
medição, Room completo; Operação, Sites, Diagnóstico e Blog ficam só na Stande.
