# Mapa de serviços em três frentes

Base para a reformulação do paulomoura.pro. Montado em 16/10/2026 a partir do que foi
construído para a Klout (repositório `web_dev/klout`) e da oferta atual do site. Ainda não é
texto de página: é o inventário do que se vende e da prova que existe.

Cada item diz se foi **entregue** à Klout ou se está em **plano/infraestrutura** (preparado,
sem campanha medida). Resultado de campanha não foi conferido, e nenhum número de resultado
entra aqui sem fonte.

---

## A frase e as três frentes

**Experiência digital** + final animado, alternando:

| Final | Fala com | Frente | Produto |
|---|---|---|---|
| para quem chega até você | o cliente do seu cliente | **Presença** | M-Signature (já existe) |
| para quem faz acontecer | a equipe do seu cliente | **Ecossistema** | M-Core (ou nome descritivo, ver Decisões) |
| para quem deseja levar a marca mais longe | o dono | **Alcance** | M-Direction ampliado com mídia |

A terceira frase fala com o dono, de propósito. O "Experiência digital" é parte fixa da frase;
o final troca com animação.

O método Brand-Driven continua sendo o fio entre as três: tudo parte do que a empresa sustenta
de verdade.

---

## Presença: para quem chega até você

Resolve a empresa que é boa, mas não parece boa para quem procura por ela: no site, no Google ou
numa resposta de IA.

| Serviço | O que se entrega | Na Klout |
|---|---|---|
| Site institucional | estrutura por público (pessoa física e empresa), páginas de serviço, sobre, parceiros, termos e privacidade | entregue |
| Busca e respostas de IA (SEO/AEO) | conteúdo legível para buscador e para IA, dados estruturados, sitemap | entregue |
| Conteúdo editorial | blog com editor próprio e publicação agendada | entregue |
| Captação de contato | formulários de análise e atendimento com validação e origem da visita | entregue |
| Carreiras | página de vagas e candidatura | entregue |
| Privacidade e consentimento | banner de cookies, política de cookies, termos | entregue |
| Prova de autoridade | selos de padrão (Star, Supreme, Identity) | já existe no paulomoura.pro |

---

## Ecossistema: para quem faz acontecer

Resolve a equipe que trabalha espalhada em planilha, e-mail, Drive e ferramentas de terceiros,
sem controle de quem vê o quê. É a frente que diferencia: agência que faz site e anúncio existe
bastante; quem entrega o sistema interno da empresa com segurança desde o começo é raro.

| Serviço | O que se entrega | Na Klout |
|---|---|---|
| Central da empresa | painel interno com login, ativação e aprovação de contas, perfil e recuperação de senha | entregue |
| Permissões e trilha de auditoria | papéis por área, ação sensível registrada, nada apagado sem rastro | entregue |
| Formulários próprios | editor de formulários, respostas em planilha, link público, origem de cada envio | entregue |
| Implantação e documentos | processos, arquivos e pastas por cliente, com revisão de documento e lixeira | entregue |
| Cofre | guarda de credenciais e dados sensíveis da operação | entregue |
| Recrutamento | vagas, candidaturas, banco de talentos e notificações ao RH | entregue |
| Equipe comercial | cadastro de vendedores e acompanhamento dos envios | entregue |
| Integrações | ClickUp; trocar o Jotform pela ferramenta própria está em plano | parte entregue, parte em plano |
| Indicadores próprios | medição do site no banco da empresa: visitas, funil, mapa de calor, gravações com consentimento, desempenho, perguntas prontas | entregue |

**Segurança aparece como princípio, nunca como detalhe técnico.** "Construído com segurança
desde o primeiro dia" fica na página do serviço. A arquitetura da Klout não aparece em lugar
nenhum, nem no case.

---

## Alcance: para quem deseja levar a marca mais longe

Resolve o dono que quer crescer e não sabe o que cada real em mídia traz de volta.

| Serviço | O que se entrega | Na Klout |
|---|---|---|
| Google Ads | plano de campanha com protocolo de decisão, landings técnicas e sensoriais por produto, verificação de serviços financeiros | plano, landings e infraestrutura prontos |
| Conversão medida de verdade | registro próprio das conversões, segmentação do lead e envio ao Google | construído, nasce desligado |
| Anúncios no ChatGPT (OpenAI Ads) | piloto com orçamento fechado e três grupos de anúncio | plano de piloto |
| LinkedIn | tag de conversão com consentimento; campanhas por cargo e porte no ciclo seguinte | tag entregue, campanha em plano |
| Atribuição | UTM e origem gravadas em cada contato; tela de anúncios na Central | entregue |
| Direção contínua | o M-Direction de hoje: autoridade, conteúdo e reputação ao longo do tempo | já existe |

**Antes de publicar esta frente:** depois que as campanhas da Klout rodarem, ela precisa de
um resultado medido. Sem isso, a página vende plano.

Fontes no repositório da Klout: `docs/plano-google-ads-b2b-landings-klout.md`,
`docs/plano-piloto-openai-ads-klout.md`, `docs/runbook-ledger-conversoes-worker-d1.md`,
`docs/runbook-google-data-manager-worker.md`, `docs/runbook-segmentacao-b2b50-worker-d1.md`,
`docs/runbook-verificacao-servicos-financeiros-google-ads.md`.

---

## O que atravessa as três

- **Medição própria:** a mesma ferramenta serve à Presença (o site), ao Ecossistema
  (indicadores na Central) e ao Alcance (o retorno da mídia).
- **LGPD:** consentimento, retenção e política nas três frentes, sem prometer o que só um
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

### Certificações: ordem sugerida (17/10/2026)

Critério: quem precisa confiar em você em cada frente. A Presença quase não depende de
certificado; ali o portfólio fala. Onde pesa é no Ecossistema e no Alcance.

1. **Google Ads (Pesquisa e Mensuração), no Skillshop.** Frente Alcance. Básicas gratuitas,
   valem um ano; sai em semanas. Opcional depois: Google Analytics e LinkedIn Marketing Labs
   (pesam menos).
2. **CompTIA Security+.** Frente Ecossistema. A certificação de segurança mais reconhecida
   fora do meio acadêmico; o melhor par para o tecnólogo e o que equilibra a percepção sobre a
   instituição.
3. **Conforme a direção:**
   - **ISO/IEC 27001** (Foundation, ou Lead Implementer), por PECB, EXIN ou BSI, se o foco for
     o sistema interno para empresas, sobretudo de setor regulado;
   - **IAPP CDPO/BR** (exame de LGPD + CIPM, em português), se o foco for privacidade e LGPD.

Fora da lista: ISC2 CC (o programa gratuito encerrou novas inscrições em 20/05/2026; hoje é
pago e pesa menos que o Security+) e certificações de teste de invasão (CEH, OSCP), que apontam
para outro trabalho.

Preços e regras de renovação mudam: conferir no site oficial de cada uma antes de decidir. Na
contagem e nos detalhes atuais das certificações de Google Ads, as fontes divergem; o Skillshop
é a fonte certa.

Fontes: [ISC2, encerramento do One Million Certified](https://www.isc2.org/insights/2026/04/one-million-certified-cyber-conclusion),
[IAPP CDPO/BR](https://iapp.org/certify/cdpo/br),
[guia Google Ads 2026 (Markampus)](https://markampus.com/blog/google-ads-certification-free-guide-2026/),
[revisão do Skillshop (Reliablesoft)](https://www.reliablesoft.net/google-skillshop-review/).

---

## Decisões

| Ponto | Situação |
|---|---|
| Nome da frente Ecossistema | **M-Core**. Alternativa em aberto: abandonar os nomes M- e usar nomes descritivos nas três frentes (Presença, Ecossistema, Alcance), o que combina com a simplificação abaixo. |
| Pacotes e entrada | a rever. A venda mediante análise restritiva sai. |
| Autorização da Klout para o case | pendente: conversar com a Klout. A autorização atual foi pensada para o site; o case vai além (Central e campanhas). |
| Guia de copy | a definir; a ideia é algo 100% autoral. O sistema de copy da Stande não se aplica. |

### Sobre a entrada (para a revisão dos pacotes)

Hoje: candidatura com tamanho, orçamento e canal → "avaliação de compatibilidade" → resposta
só "caso exista aderência inicial ao método". O ponto mais restritivo é o último: quem não se
encaixa fica sem resposta.

Entrada possível por frente:

| Frente | Entrada |
|---|---|
| Presença | escopo e preço visíveis; pedido direto |
| Ecossistema | conversa de levantamento, porque cada operação é diferente |
| Alcance | diagnóstico de mídia: o que a empresa gasta e o que volta |

Regra para as três: todo contato recebe resposta, mesmo quando é "agora não".

---

## Simplificação do site (proposta de 17/10/2026)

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
| Home | a frase animada, as três frentes em uma linha cada, o case da Klout, quem faz e um contato curto |
| Presença | o que se entrega, o padrão dos selos e como começa |
| M-Core (ou Ecossistema) | o que se entrega e como começa (conversa de levantamento) |
| Alcance | mídia e direção contínua; a carta de serviços contínuos entra aqui |
| Case Klout | a história e o resultado, sem detalhe de segurança |
| Sobre | Paulo, a formação, e o Brand-Driven como "como eu trabalho", numa página só |
| Editorial | continua: é o que traz busca e autoridade |
| Contato | nome, e-mail ou WhatsApp, qual das três frentes, mensagem opcional; todo mundo recebe resposta |

### Sai do caminho principal

- **Selos (decidido em 17/10/2026: continuam existindo).** Star, Supreme e Identity, sob o
  High Standards, saem do menu principal e passam a morar na frente Presença: lá aparecem como
  o padrão que o site entregue cumpre, com uma página própria que explica os três e é ligada a
  partir de Presença, do case e do rodapé. Quem chega à home não precisa aprender os selos para
  entender a oferta; quem quer saber o padrão encontra tudo num lugar só.
- **Método:** as duas páginas do Brand-Driven viram uma seção do Sobre.
- **Fora do menu, mas no ar:** setores e a landing de arquitetura em São Paulo, para campanha
  e busca.
- **Redirecionamento:** todo endereço que sair aponta para a página nova (301), para não
  perder o que o Google já indexou.

### Teste da versão nova

Em 30 segundos na home, a pessoa sabe o que você faz, para quem e como começar, sem aprender
nenhum nome próprio.

### Relacionado

A M-Intel (o paulomoura.pro como segundo espaço na Central da Stande, com o Stande Room)
espera a definição do site. Ver a conversa de 16/10/2026: seletor na barra da Central, mesma
medição, Room completo; Operação, Sites, Diagnóstico e Blog ficam só na Stande.
