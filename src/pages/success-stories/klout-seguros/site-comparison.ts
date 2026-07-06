const slides = [
  {
    kind: 'image',
    image: '/images/partners/klout/site-comparison/klout-site-legacy-01.webp',
    width: 1362,
    height: 657,
    label: '01 / 05',
    title: 'A conversão aparece antes da construção de confiança.',
    body: 'O formulário ocupa a primeira leitura da página e desloca a atenção para a captura. Para uma consultoria de decisão calculada, o usuário precisa encontrar sinais de competência, método e segurança antes de ser conduzido ao contato.',
  },
  {
    kind: 'image',
    image: '/images/partners/klout/site-comparison/klout-site-legacy-02.webp',
    width: 1365,
    height: 657,
    label: '02 / 05',
    title: 'A linguagem reduz a distinção entre consultoria e corretora genérica.',
    body: 'Quando a comunicação poderia pertencer a muitos concorrentes, a empresa perde parte do direito de ser avaliada pelos critérios certos. O mercado passa a completar a interpretação por preço, conveniência ou familiaridade.',
  },
  {
    kind: 'image',
    image: '/images/partners/klout/site-comparison/klout-site-legacy-03.webp',
    width: 1365,
    height: 657,
    label: '03 / 05',
    title: 'A substância operacional não se transforma em sinais públicos.',
    body: 'A página não tornava legíveis a profundidade técnica, o padrão de atendimento e a leitura individual de cada cenário. Esse vazio enfraquece a autoridade justamente para o perfil que pesquisa antes de decidir.',
  },
  {
    kind: 'video',
    video: '/images/partners/klout/site-comparison/klout-site-current-video.mp4',
    poster: '/images/partners/klout/site-comparison/klout-site-current-hero.png',
    label: '04 / 05',
    title: 'A versão atual organiza a percepção antes do contato.',
    body: 'A nova presença desloca o primeiro julgamento para autoridade, clareza e coerência. O site passa a funcionar como camada proprietária de validação: ele sustenta a confiança de quem veio por anúncio, confirma a sofisticação da consultoria e torna a marca mais legível para busca, usuários e IAs.',
  },
  {
    kind: 'scores',
    label: '05 / 05',
    title: 'A técnica se estende à estrutura.',
    body: 'Visual e qualidade da copy são cruciais, mas um site de alta performance também requer uma base tecnológica moderna para assegurar a melhor experiência do usuário em termos de velocidade e confiabilidade em diferentes tipos de dispositivos.',
    scores: [
      { value: '99,86', label: 'desempenho' },
      { value: '100', label: 'acessibilidade' },
      { value: '100', label: 'práticas recomendadas' },
      { value: '100', label: 'SEO' },
    ],
  },
];

const slideMarkup = slides
  .map((slide, index) => {
    const media =
      slide.kind === 'video'
        ? `<video
            src="${slide.video}"
            poster="${slide.poster}"
            muted
            loop
            playsinline
            preload="metadata"
          ></video>`
        : slide.kind === 'scores'
          ? `<div class="klout-pagespeed-board" aria-label="Notas PageSpeed do site da Klout">
              ${(slide.scores ?? [])
                .map(
                  (score) => `<div class="klout-pagespeed-score">
                    <div class="klout-pagespeed-ring" aria-hidden="true">
                      <strong>${score.value}</strong>
                    </div>
                    <span>${score.label}</span>
                  </div>`
                )
                .join('')}
              <p class="klout-pagespeed-core">core web vitals</p>
            </div>`
          : `<img
            src="${slide.image}"
            alt="Screenshot do site antigo da Klout Seguros"
            width="${slide.width}"
            height="${slide.height}"
            loading="${index === 0 ? 'eager' : 'lazy'}"
            decoding="async"
          />`;

    return `
      <section class="klout-comparison-slide${index === 0 ? ' is-active' : ''}" aria-label="Análise ${slide.label}"${index === 0 ? '' : ' hidden'}>
        <figure class="klout-comparison-shot${slide.kind === 'video' ? ' klout-comparison-shot--video' : ''}${slide.kind === 'scores' ? ' klout-comparison-shot--scores' : ''}">
          ${media}
        </figure>

        <span class="klout-comparison-divider" aria-hidden="true"></span>

        <article class="klout-comparison-copy">
          <p>${slide.label}</p>
          <h2>${slide.title}</h2>
          <div aria-hidden="true"></div>
          <p>${slide.body}</p>
        </article>
      </section>`;
  })
  .join('');

export const GET = () =>
  new Response(
    `<div
      class="klout-comparison-page"
      data-klout-comparison-app
      data-current-slide="0"
      aria-label="Comparativo tecnico Klout Seguros"
      tabindex="-1"
    >
      <style>
        .klout-comparison-page {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 100vh;
          overflow: hidden;
          outline: 0;
          background: var(--moura-paper);
          color: var(--moura-black);
        }

        .klout-comparison-close {
          position: fixed;
          top: clamp(1.5rem, 3vw, 2rem);
          right: clamp(1.5rem, 4vw, 2.5rem);
          z-index: 3;
          display: grid;
          width: 3.5rem;
          height: 2.75rem;
          place-items: center;
          border: 0;
          background: transparent;
          padding: 0;
          cursor: pointer;
          transition: transform 520ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .klout-comparison-close:hover,
        .klout-comparison-close:focus-visible {
          transform: rotate(90deg) scale(0.92);
          outline: 0;
        }

        .klout-comparison-close-icon {
          position: relative;
          display: block;
          width: 2.5rem;
          height: 1.25rem;
        }

        .klout-comparison-close-icon span {
          position: absolute;
          right: 0;
          display: block;
          height: 1px;
          background: rgba(8, 8, 8, 0.82);
          transition: box-shadow 520ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .klout-comparison-close-icon span:first-child {
          top: 0;
          width: 2.5rem;
          transform: translateY(9px) rotate(45deg);
        }

        .klout-comparison-close-icon span:nth-child(2) {
          top: 9px;
          width: 0;
          opacity: 0;
        }

        .klout-comparison-close-icon span:last-child {
          top: 18px;
          width: 2.5rem;
          transform: translateY(-9px) rotate(-45deg);
        }

        .klout-comparison-close:hover .klout-comparison-close-icon span:first-child,
        .klout-comparison-close:hover .klout-comparison-close-icon span:last-child,
        .klout-comparison-close:focus-visible .klout-comparison-close-icon span:first-child,
        .klout-comparison-close:focus-visible .klout-comparison-close-icon span:last-child {
          box-shadow: 0 0 14px rgba(8, 8, 8, 0.18);
        }

        .klout-comparison-track {
          position: relative;
          left: 0;
          display: flex;
          width: max-content;
          height: 100%;
          transition: left 680ms cubic-bezier(0.16, 1, 0.3, 1);
          will-change: left;
        }

        .klout-comparison-slide {
          box-sizing: border-box;
          flex: 0 0 100vw;
          display: grid;
          grid-template-columns: minmax(0, 0.94fr) auto minmax(22rem, 0.58fr);
          align-items: center;
          gap: clamp(2.75rem, 5vw, 5.75rem);
          width: 100vw;
          height: 100vh;
          padding: clamp(6rem, 8vw, 8rem) clamp(1.5rem, 4vw, 4.5rem) clamp(5.5rem, 7vw, 7rem);
        }

        .klout-comparison-slide[hidden] {
          display: none;
        }

        .klout-comparison-slide.is-active {
          animation: klout-comparison-slide-in 520ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes klout-comparison-slide-in {
          from {
            opacity: 0;
            transform: translateX(1.2rem);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .klout-comparison-shot {
          display: grid;
          align-items: center;
          width: 100%;
          margin: 0;
        }

        .klout-comparison-shot img,
        .klout-comparison-shot video {
          display: block;
          width: 100%;
          height: auto;
          max-height: min(62vh, 42rem);
          object-fit: contain;
          object-position: top center;
          filter: contrast(0.86) brightness(0.94);
        }

        .klout-comparison-shot video {
          aspect-ratio: 16 / 10;
          background: rgba(8, 8, 8, 0.08);
        }

        .klout-comparison-shot--video video {
          filter: contrast(0.92) brightness(0.96);
        }

        .klout-comparison-shot--scores {
          justify-items: stretch;
        }

        .klout-pagespeed-board {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-template-rows: repeat(3, minmax(0, 1fr));
          width: min(100%, 34rem);
          aspect-ratio: 1;
          justify-items: center;
          align-items: center;
        }

        .klout-pagespeed-score {
          position: relative;
          z-index: 1;
          display: grid;
          justify-items: center;
          align-items: center;
          gap: clamp(0.65rem, 1vw, 0.9rem);
          width: min-content;
        }

        .klout-pagespeed-score:nth-child(1) {
          grid-column: 2;
          grid-row: 1;
          align-self: start;
        }

        .klout-pagespeed-score:nth-child(2) {
          grid-column: 3;
          grid-row: 2;
          justify-self: end;
        }

        .klout-pagespeed-score:nth-child(3) {
          grid-column: 2;
          grid-row: 3;
          align-self: end;
        }

        .klout-pagespeed-score:nth-child(4) {
          grid-column: 1;
          grid-row: 2;
          justify-self: start;
        }

        .klout-pagespeed-core {
          grid-column: 2;
          grid-row: 2;
          align-self: center;
          justify-self: center;
          margin: 0;
          font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
          font-size: clamp(0.68rem, 0.84vw, 0.92rem);
          font-weight: 300;
          line-height: 1.1;
          letter-spacing: 0.24em;
          text-align: center;
          text-transform: uppercase;
          color: rgba(8, 8, 8, 0.42);
        }

        .klout-pagespeed-ring {
          --score-ring-size: clamp(4.2rem, 7vw, 6.2rem);
          position: relative;
          display: grid;
          width: var(--score-ring-size);
          height: var(--score-ring-size);
          place-items: center;
          border-radius: 50%;
          background:
            radial-gradient(circle, var(--moura-paper) 0 77%, transparent 78%),
            conic-gradient(from 220deg, rgba(107, 75, 31, 0.42) 0 7%, rgba(214, 178, 104, 0.95) 28%, rgba(255, 239, 185, 0.86) 43%, rgba(167, 124, 61, 0.78) 72%, rgba(107, 75, 31, 0.36) 99.4%, rgba(8, 8, 8, 0.04) 99.4% 100%);
          filter: drop-shadow(0 0 8px rgba(167, 124, 61, 0.12));
        }

        .klout-pagespeed-ring strong {
          position: relative;
          z-index: 1;
          display: block;
          font-family: "Outfit", "Avenir Next", "Segoe UI", sans-serif;
          font-size: clamp(1.25rem, 2.35vw, 2rem);
          font-weight: 200;
          line-height: 1;
          letter-spacing: -0.035em;
          color: rgba(8, 8, 8, 0.76);
        }

        .klout-pagespeed-score span {
          display: block;
          margin-top: 0;
          font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
          font-size: clamp(0.58rem, 0.66vw, 0.72rem);
          font-weight: 300;
          line-height: 1.25;
          letter-spacing: 0.2em;
          text-align: center;
          text-transform: uppercase;
          color: rgba(8, 8, 8, 0.44);
        }

        .klout-comparison-divider {
          display: block;
          width: 1px;
          height: min(52vh, 28rem);
          background: linear-gradient(180deg, transparent, rgba(8, 8, 8, 0.12), transparent);
        }

        .klout-comparison-copy {
          display: grid;
          align-content: center;
          gap: clamp(1rem, 1.65vw, 1.45rem);
          width: min(100%, 34rem);
        }

        .klout-comparison-copy > p:first-child {
          margin: 0;
          font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
          font-size: clamp(0.62rem, 0.72vw, 0.78rem);
          font-weight: 300;
          line-height: 1;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: rgba(167, 124, 61, 0.72);
        }

        .klout-comparison-copy h2 {
          max-width: 31rem;
          margin: 0;
          font-family: "Outfit", "Avenir Next", "Segoe UI", sans-serif;
          font-size: clamp(2.35rem, 4.5vw, 5rem);
          font-weight: 100;
          line-height: 0.96;
          letter-spacing: 0;
          color: rgba(8, 8, 8, 0.86);
        }

        .klout-comparison-copy div {
          width: clamp(2rem, 4vw, 4.25rem);
          height: 1px;
          background: rgba(167, 124, 61, 0.34);
        }

        .klout-comparison-copy > p:last-child {
          max-width: 31rem;
          margin: 0;
          font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
          font-size: clamp(1rem, 1.12vw, 1.18rem);
          font-weight: 300;
          line-height: 1.52;
          letter-spacing: 0.01em;
          color: rgba(8, 8, 8, 0.66);
        }

        .klout-comparison-next {
          position: fixed;
          right: clamp(1.5rem, 4vw, 4.5rem);
          bottom: clamp(1.5rem, 3vw, 2.4rem);
          z-index: 3;
          border: 0;
          border-bottom: 1px solid rgba(167, 124, 61, 0.34);
          background: transparent;
          padding: 0 0 0.32rem;
          font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
          font-size: clamp(0.68rem, 0.78vw, 0.84rem);
          font-weight: 300;
          line-height: 1;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(8, 8, 8, 0.58);
          cursor: pointer;
          transition: color 220ms ease, border-color 220ms ease, transform 220ms ease;
        }

        .klout-comparison-next:hover,
        .klout-comparison-next:focus-visible {
          color: rgba(8, 8, 8, 0.84);
          border-color: rgba(167, 124, 61, 0.76);
          outline: 0;
          transform: translateX(0.18rem);
        }
      </style>

      <button class="klout-comparison-close" type="button" aria-label="Fechar comparativo" data-comparison-close>
        <span class="klout-comparison-close-icon" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      <div class="klout-comparison-track">
        ${slideMarkup}
      </div>

      <button class="klout-comparison-next" type="button" data-klout-comparison-next>Seguinte →</button>
    </div>`,
    {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    }
  );
