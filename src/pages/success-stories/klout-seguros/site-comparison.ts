const slides = [
  {
    kind: 'image',
    image: '/images/partners/klout/site-comparison/legacy/klout_01.png',
    width: 1362,
    height: 657,
    label: '01 / 05',
    title: 'Contato antes da confiança.',
    body: 'Na primeira dobra, a captura assumia o lugar da interpretação. Para uma consultoria cuja decisão depende de leitura técnica, o contato precisa ser consequência de competência percebida, não a primeira exigência do percurso.',
    caption: 'Primeira dobra do site antigo: conversão antes da construção de confiança.',
  },
  {
    kind: 'image',
    image: '/images/partners/klout/site-comparison/legacy/klout_02.png',
    width: 1365,
    height: 657,
    label: '02 / 05',
    title: 'A linguagem diluía a distinção da Klout.',
    body: 'Quando o texto poderia pertencer a muitas corretoras, a empresa perde o direito de ser lida pelos seus próprios critérios. A distinção operacional fica comprimida em promessas familiares, e o mercado completa o sentido por preço, conveniência ou reconhecimento imediato.',
    caption: 'Página interna do site antigo: sinais verbais próximos ao padrão genérico de corretoras.',
  },
  {
    kind: 'image',
    image: '/images/partners/klout/site-comparison/legacy/klout_03.png',
    width: 1365,
    height: 657,
    label: '03 / 05',
    title: 'O valor real ficava fora dos sinais públicos.',
    body: 'Profundidade técnica, atendimento individual e leitura de cenário eram práticas centrais da operação, mas apareciam pouco como evidência pública. Para quem pesquisa antes de decidir, essa ausência reduz a autoridade no momento em que ela deveria se tornar mais nítida.',
    caption: 'Página de conteúdo do site antigo: substância operacional pouco convertida em evidência.',
  },
  {
    kind: 'video',
    video: '/images/partners/klout/site-comparison/new/klout_brand-driven-site_video.mp4',
    poster: '/images/partners/klout/site-comparison/new/klout_brand-driven-site.png',
    label: '04 / 05',
    title: 'A versão atual organiza a confiança antes do contato.',
    body: 'A nova presença desloca o primeiro julgamento para autoridade, clareza e coerência. O site passa a funcionar como camada proprietária de validação: sustenta a confiança de quem veio por anúncio, confirma a sofisticação da consultoria e torna a marca mais legível para busca, usuários e IAs.',
    caption: 'Versão atual: narrativa, interface e prova técnica operando no mesmo sistema.',
  },
  {
    kind: 'scores',
    label: '05 / 05',
    title: 'A técnica se estende à estrutura.',
    body: 'A percepção de qualidade não se sustenta apenas na superfície. Performance, acessibilidade, boas práticas e SEO tornam a experiência mais confiável para pessoas, motores de busca e sistemas generativos.',
    caption: '',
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
        ? `<div class="klout-comparison-artifact klout-comparison-artifact--video">
            <video
              src="${slide.video}"
              poster="${slide.poster}"
              muted
              loop
              playsinline
              preload="metadata"
            ></video>
          </div>`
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
          : `<div class="klout-comparison-artifact">
            <img
              src="${slide.image}"
              alt="Screenshot do site antigo da Klout Seguros"
              width="${slide.width}"
              height="${slide.height}"
              loading="${index === 0 ? 'eager' : 'lazy'}"
              decoding="async"
            />
          </div>`;

    const caption = slide.caption
      ? `<figcaption class="klout-comparison-caption">${slide.caption}</figcaption>`
      : '';

    return `
      <section class="klout-comparison-slide${index === 0 ? ' is-active' : ''}" aria-label="Análise ${slide.label}"${index === 0 ? '' : ' hidden'}>
        <figure class="klout-comparison-shot${slide.kind === 'video' ? ' klout-comparison-shot--video' : ''}${slide.kind === 'scores' ? ' klout-comparison-shot--scores' : ''}">
          ${media}
          ${caption}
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
          background:
            linear-gradient(135deg, rgba(255, 255, 255, 0.44), transparent 34%),
            var(--moura-paper);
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
          grid-template-columns: minmax(0, 1fr) auto minmax(22rem, 0.5fr);
          align-items: center;
          gap: clamp(2.5rem, 4.6vw, 5.25rem);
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
          gap: clamp(0.9rem, 1.25vw, 1.25rem);
          width: 100%;
          margin: 0;
        }

        .klout-comparison-artifact {
          box-sizing: border-box;
          width: 100%;
          padding: clamp(0.55rem, 0.9vw, 0.85rem);
          border: 1px solid rgba(107, 75, 31, 0.12);
          background:
            linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(249, 246, 239, 0.94) 46%, rgba(238, 232, 218, 0.78)),
            rgba(248, 245, 237, 0.92);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.86),
            inset 0 -1px 0 rgba(107, 75, 31, 0.055),
            0 2rem 5rem rgba(8, 8, 8, 0.09),
            0 0.35rem 1rem rgba(167, 124, 61, 0.07);
        }

        .klout-comparison-artifact img,
        .klout-comparison-artifact video {
          box-sizing: border-box;
          display: block;
          width: 100%;
          height: auto;
          max-height: calc(min(60vh, 41rem) - clamp(1.1rem, 1.8vw, 1.7rem));
          object-fit: contain;
          object-position: top center;
          border: 1px solid rgba(8, 8, 8, 0.055);
          box-shadow: 0 0.45rem 1.45rem rgba(8, 8, 8, 0.06);
          filter: saturate(0.78) contrast(0.88) brightness(0.965);
        }

        .klout-comparison-artifact video {
          aspect-ratio: 16 / 10;
          background: rgba(8, 8, 8, 0.08);
        }

        .klout-comparison-caption {
          max-width: min(100%, 42rem);
          margin: 0;
          font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
          font-size: clamp(0.62rem, 0.72vw, 0.78rem);
          font-weight: 300;
          line-height: 1.45;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(8, 8, 8, 0.42);
        }

        .klout-comparison-shot--video .klout-comparison-artifact video {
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
          gap: clamp(0.9rem, 1.35vw, 1.2rem);
          width: min(100%, 32rem);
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
          max-width: 30rem;
          margin: 0;
          font-family: "Outfit", "Avenir Next", "Segoe UI", sans-serif;
          font-size: clamp(2rem, 3.55vw, 3.9rem);
          font-weight: 100;
          line-height: 1.02;
          letter-spacing: 0;
          color: rgba(8, 8, 8, 0.86);
        }

        .klout-comparison-copy div {
          width: clamp(2rem, 4vw, 4.25rem);
          height: 1px;
          background: rgba(167, 124, 61, 0.34);
        }

        .klout-comparison-copy > p:last-child {
          max-width: 29rem;
          margin: 0;
          font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
          font-size: clamp(0.98rem, 1.02vw, 1.1rem);
          font-weight: 300;
          line-height: 1.62;
          letter-spacing: 0.005em;
          color: rgba(8, 8, 8, 0.62);
        }

        .klout-comparison-controls {
          position: fixed;
          right: clamp(1.5rem, 4vw, 4.5rem);
          bottom: clamp(1.5rem, 3vw, 2.4rem);
          z-index: 3;
          display: flex;
          align-items: center;
          gap: clamp(1.1rem, 1.8vw, 1.6rem);
        }

        .klout-comparison-prev,
        .klout-comparison-next {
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
          transition: color 220ms ease, border-color 220ms ease, opacity 220ms ease, transform 220ms ease;
        }

        .klout-comparison-prev:hover,
        .klout-comparison-prev:focus-visible,
        .klout-comparison-next:hover,
        .klout-comparison-next:focus-visible {
          color: rgba(8, 8, 8, 0.84);
          border-color: rgba(167, 124, 61, 0.76);
          outline: 0;
        }

        .klout-comparison-prev:hover,
        .klout-comparison-prev:focus-visible {
          transform: translateX(-0.18rem);
        }

        .klout-comparison-next:hover,
        .klout-comparison-next:focus-visible {
          transform: translateX(0.18rem);
        }

        .klout-comparison-prev:disabled {
          opacity: 0.28;
          cursor: default;
          transform: none;
        }

        @media (max-width: 980px) {
          .klout-comparison-slide {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto auto;
            align-content: center;
            gap: clamp(1.25rem, 3.8vw, 2rem);
            padding: clamp(5.5rem, 12vw, 6.5rem) clamp(1.25rem, 5vw, 2.5rem) clamp(7.25rem, 16vw, 8.5rem);
          }

          .klout-comparison-shot {
            gap: 0.7rem;
          }

          .klout-comparison-artifact {
            padding: 0.5rem;
            box-shadow:
              inset 0 1px 0 rgba(255, 255, 255, 0.82),
              0 1rem 2.8rem rgba(8, 8, 8, 0.075);
          }

          .klout-comparison-artifact img,
          .klout-comparison-artifact video {
            max-height: calc(38vh - 1rem);
          }

          .klout-comparison-caption {
            max-width: 100%;
            font-size: clamp(0.56rem, 1.7vw, 0.68rem);
            line-height: 1.35;
          }

          .klout-comparison-divider {
            width: min(11rem, 40vw);
            height: 1px;
            background: linear-gradient(90deg, transparent, rgba(8, 8, 8, 0.12), transparent);
          }

          .klout-comparison-copy {
            width: min(100%, 42rem);
            gap: 0.8rem;
          }

          .klout-comparison-copy h2 {
            max-width: 36rem;
            font-size: clamp(1.95rem, 7vw, 3.15rem);
            line-height: 1.03;
          }

          .klout-comparison-copy > p:last-child {
            max-width: 40rem;
            font-size: clamp(0.94rem, 2.6vw, 1.04rem);
            line-height: 1.52;
          }

          .klout-pagespeed-board {
            width: min(78vw, 17rem);
          }

          .klout-pagespeed-score {
            gap: 0.48rem;
          }

          .klout-pagespeed-ring {
            --score-ring-size: clamp(3rem, 14vw, 4.1rem);
          }

          .klout-pagespeed-ring strong {
            font-size: clamp(1rem, 4.4vw, 1.35rem);
          }

          .klout-pagespeed-score span {
            max-width: 5.8rem;
            font-size: clamp(0.5rem, 1.55vw, 0.58rem);
            letter-spacing: 0.14em;
          }

          .klout-pagespeed-core {
            font-size: clamp(0.52rem, 1.7vw, 0.62rem);
            letter-spacing: 0.16em;
          }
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

      <div class="klout-comparison-controls" aria-label="Navegação do comparativo">
        <button class="klout-comparison-prev" type="button" data-klout-comparison-prev disabled>← Anterior</button>
        <button class="klout-comparison-next" type="button" data-klout-comparison-next>Seguinte →</button>
      </div>
    </div>`,
    {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    }
  );
