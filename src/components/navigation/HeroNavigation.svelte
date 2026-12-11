<script lang="ts">
  import { onMount } from 'svelte';

  let open = $state(false);
  let lightSurface = $state(false);
  let darkSurface = $state(true);
  let transitionSurface = $state(false);
  let logoLightSurface = $state(false);
  let logoTransitionSurface = $state(false);
  let navSurfaceProgress = $state(0);
  let logoLink: HTMLAnchorElement;
  let menuButton: HTMLButtonElement;

  const overlayLinks = [
    { label: 'Moura', href: '/moura' },
    { label: 'Brand-Driven', href: '/brand-driven' },
    { label: 'M-Signature', href: '/m-signature' },
    { label: 'M-Direction', href: '/m-direction' },
    { label: 'Editorial', href: '/editorial' },
    { label: 'Materiais', href: '/materiais' },
  ];

  const socialLinks = [
    {
      label: 'Instagram',
      href: '#',
      path: 'M10.202,2.098c-1.49,.07-2.507,.308-3.396,.657-.92,.359-1.7,.84-2.477,1.619-.776,.779-1.254,1.56-1.61,2.481-.345,.891-.578,1.909-.644,3.4-.066,1.49-.08,1.97-.073,5.771s.024,4.278,.096,5.772c.071,1.489,.308,2.506,.657,3.396,.359,.92,.84,1.7,1.619,2.477,.779,.776,1.559,1.253,2.483,1.61,.89,.344,1.909,.579,3.399,.644,1.49,.065,1.97,.08,5.771,.073,3.801-.007,4.279-.024,5.773-.095s2.505-.309,3.395-.657c.92-.36,1.701-.84,2.477-1.62s1.254-1.561,1.609-2.483c.345-.89,.579-1.909,.644-3.398,.065-1.494,.081-1.971,.073-5.773s-.024-4.278-.095-5.771-.308-2.507-.657-3.397c-.36-.92-.84-1.7-1.619-2.477s-1.561-1.254-2.483-1.609c-.891-.345-1.909-.58-3.399-.644s-1.97-.081-5.772-.074-4.278,.024-5.771,.096m.164,25.309c-1.365-.059-2.106-.286-2.6-.476-.654-.252-1.12-.557-1.612-1.044s-.795-.955-1.05-1.608c-.192-.494-.423-1.234-.487-2.599-.069-1.475-.084-1.918-.092-5.656s.006-4.18,.071-5.656c.058-1.364,.286-2.106,.476-2.6,.252-.655,.556-1.12,1.044-1.612s.955-.795,1.608-1.05c.493-.193,1.234-.422,2.598-.487,1.476-.07,1.919-.084,5.656-.092,3.737-.008,4.181,.006,5.658,.071,1.364,.059,2.106,.285,2.599,.476,.654,.252,1.12,.555,1.612,1.044s.795,.954,1.051,1.609c.193,.492,.422,1.232,.486,2.597,.07,1.476,.086,1.919,.093,5.656,.007,3.737-.006,4.181-.071,5.656-.06,1.365-.286,2.106-.476,2.601-.252,.654-.556,1.12-1.045,1.612s-.955,.795-1.608,1.05c-.493,.192-1.234,.422-2.597,.487-1.476,.069-1.919,.084-5.657,.092s-4.18-.007-5.656-.071M21.779,8.517c.002,.928,.755,1.679,1.683,1.677s1.679-.755,1.677-1.683c-.002-.928-.755-1.679-1.683-1.677,0,0,0,0,0,0-.928,.002-1.678,.755-1.677,1.683m-12.967,7.496c.008,3.97,3.232,7.182,7.202,7.174s7.183-3.232,7.176-7.202c-.008-3.97-3.233-7.183-7.203-7.175s-7.182,3.233-7.174,7.203m2.522-.005c-.005-2.577,2.08-4.671,4.658-4.676,2.577-.005,4.671,2.08,4.676,4.658,.005,2.577-2.08,4.671-4.658,4.676-2.577,.005-4.671-2.079-4.676-4.656h0',
    },
    {
      label: 'Facebook',
      href: '#',
      path: 'M16,2c-7.732,0-14,6.268-14,14,0,6.566,4.52,12.075,10.618,13.588v-9.31h-2.887v-4.278h2.887v-1.843c0-4.765,2.156-6.974,6.835-6.974,.887,0,2.417,.174,3.043,.348v3.878c-.33-.035-.904-.052-1.617-.052-2.296,0-3.183,.87-3.183,3.13v1.513h4.573l-.786,4.278h-3.787v9.619c6.932-.837,12.304-6.74,12.304-13.897,0-7.732-6.268-14-14-14Z',
    },
    {
      label: 'LinkedIn',
      href: '#',
      path: 'M26.111,3H5.889c-1.595,0-2.889,1.293-2.889,2.889V26.111c0,1.595,1.293,2.889,2.889,2.889H26.111c1.595,0,2.889-1.293,2.889-2.889V5.889c0-1.595-1.293-2.889-2.889-2.889ZM10.861,25.389h-3.877V12.87h3.877v12.519Zm-1.957-14.158c-1.267,0-2.293-1.034-2.293-2.31s1.026-2.31,2.293-2.31,2.292,1.034,2.292,2.31-1.026,2.31-2.292,2.31Zm16.485,14.158h-3.858v-6.571c0-1.802-.685-2.809-2.111-2.809-1.551,0-2.362,1.048-2.362,2.809v6.571h-3.718V12.87h3.718v1.686s1.118-2.069,3.775-2.069,4.556,1.621,4.556,4.975v7.926Z',
    },
  ];
  const activeSocialLinks = socialLinks.filter((social) => social.href !== "#");

  onMount(() => {
    let frame = 0;
    const getSurface = (x: number, y: number) => {
      for (const element of document.elementsFromPoint(x, y)) {
        const surface = element.closest<HTMLElement>('[data-nav-surface]');
        if (surface) return surface;
      }

      return null;
    };

    const updateTheme = () => {
      frame = 0;

      if (!logoLink || !menuButton) {
        darkSurface = true;
        lightSurface = false;
        transitionSurface = false;
        logoLightSurface = false;
        logoTransitionSurface = false;
        return;
      }

      const logoBox = logoLink.getBoundingClientRect();
      const menuBox = menuButton.getBoundingClientRect();
      const logoSurface = getSurface(logoBox.left + logoBox.width / 2, logoBox.top + logoBox.height / 2);
      const menuSurface = getSurface(menuBox.left + menuBox.width / 2, menuBox.top + menuBox.height / 2);
      const menuNavSurface = (menuSurface || logoSurface)?.dataset.navSurface;
      const logoNavSurface = (logoSurface || menuSurface)?.dataset.navSurface;

      transitionSurface = menuNavSurface === 'transition';
      darkSurface = menuNavSurface !== 'light' && menuNavSurface !== 'transition';
      lightSurface = menuNavSurface === 'light';
      logoLightSurface = logoNavSurface === 'light';
      logoTransitionSurface = logoNavSurface === 'transition';
    };

    const requestThemeUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateTheme);
    };

    const handleSurfaceProgress = (event: Event) => {
      const progress = Number((event as CustomEvent<number>).detail ?? 0);
      navSurfaceProgress = Number.isFinite(progress) ? Math.min(Math.max(progress, 0), 1) : 0;
      requestThemeUpdate();
    };

    updateTheme();
    window.addEventListener('scroll', requestThemeUpdate, { passive: true });
    window.addEventListener('resize', requestThemeUpdate);
    window.addEventListener('moura:nav-surface-progress', handleSurfaceProgress as EventListener);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestThemeUpdate);
      window.removeEventListener('resize', requestThemeUpdate);
      window.removeEventListener('moura:nav-surface-progress', handleSurfaceProgress as EventListener);
    };
  });

  const clampedNavProgress = $derived(Math.min(Math.max(navSurfaceProgress, 0), 1));
  const lightMode = $derived(!open && darkSurface);
  const logoDarkOpacity = $derived(open ? 1 : logoTransitionSurface ? clampedNavProgress : logoLightSurface ? 1 : 0);
  const logoSilverOpacity = $derived(open ? 0 : logoTransitionSurface ? 1 - clampedNavProgress : logoLightSurface ? 0 : 1);
  const lineToneClass = $derived(open ? 'hamburger-line-dark' : transitionSurface ? 'hamburger-line-transition' : lightMode ? 'hamburger-line-silver' : 'hamburger-line-dark');
  const transitionLineStyle = $derived(!open && transitionSurface ? `--nav-progress: ${clampedNavProgress * 100}%;` : '');

  $effect(() => {
    document.documentElement.classList.toggle('is-overlay-open', open);
    document.body.classList.toggle('is-overlay-open', open);
    window.dispatchEvent(new CustomEvent('moura:scroll-lock', { detail: open }));

    return () => {
      document.documentElement.classList.remove('is-overlay-open');
      document.body.classList.remove('is-overlay-open');
      window.dispatchEvent(new CustomEvent('moura:scroll-lock', { detail: false }));
    };
  });
</script>

<a
  bind:this={logoLink}
  href="/"
  aria-label="Moura - pagina inicial"
  class="fixed left-6 top-6 z-50 block transition duration-500 lg:left-10 lg:top-8"
>
  <span class="relative block w-20 lg:w-24">
    <img
      src="/images/logo/main_logo_silver.svg"
      alt="Moura"
      class="block h-auto w-full transition-opacity duration-300"
      style={`opacity: ${logoSilverOpacity}`}
    />
    <img
      src="/images/logo/main_logo_dark.svg"
      alt=""
      aria-hidden="true"
      class="absolute inset-0 h-auto w-full transition-opacity duration-300"
      style={`opacity: ${logoDarkOpacity}`}
    />
  </span>
</a>

<button
  bind:this={menuButton}
  class={`group fixed right-6 top-6 z-50 grid h-11 w-14 place-items-center lg:right-10 lg:top-8 ${open ? 'is-close-button' : ''}`}
  type="button"
  aria-label={open ? 'Fechar menu' : 'Abrir menu'}
  aria-expanded={open}
  aria-controls="hero-overlay-menu"
  onclick={() => (open = !open)}
>
  <span class="relative block h-5 w-10" aria-hidden="true">
    <span
      class={`absolute right-0 top-0 h-px transition-all duration-500 ease-out ${lineToneClass} ${open ? 'w-10 translate-y-[9px] rotate-45' : 'w-10 group-hover:w-8'}`}
      style={transitionLineStyle}
    ></span>
    <span
      class={`absolute right-0 top-[9px] h-px transition-all duration-500 ease-out ${lineToneClass} ${open ? 'w-0 opacity-0' : 'w-6 group-hover:w-10'}`}
      style={transitionLineStyle}
    ></span>
    <span
      class={`absolute right-0 top-[18px] h-px transition-all duration-500 ease-out ${lineToneClass} ${open ? 'w-10 -translate-y-[9px] -rotate-45' : 'w-8 group-hover:w-5'}`}
      style={transitionLineStyle}
    ></span>
  </span>
</button>

<div
  id="hero-overlay-menu"
  class={`fixed inset-0 z-40 bg-ivory text-moura-black transition duration-700 ease-out ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
  role="dialog"
  aria-label="Menu principal"
  inert={!open}
>
  <div class="relative min-h-screen px-6 lg:px-10">
    <nav aria-label="Menu aberto" class="overlay-menu-nav absolute left-6 lg:left-10">
      <ul class="grid gap-2 lg:gap-3">
        {#each overlayLinks as link, index}
          <li
            class={`overlay-menu-item ${open ? 'overlay-menu-item-open' : ''}`}
            style={`--item-index: ${index}`}
          >
            <a class="overlay-menu-link" href={link.href} onclick={() => (open = false)}>{link.label}</a>
          </li>
        {/each}
      </ul>
    </nav>

    <aside class={`overlay-auxiliary ${open ? "overlay-auxiliary-open" : ""}`} aria-label="Contato e atuação">
      <dl class="overlay-contact">
        <div class="overlay-contact-item">
          <dt>whatsapp</dt>
          <dd><a href="https://wa.me/5511922305905">(11) 92230-5905</a></dd>
        </div>
        <div class="overlay-contact-item">
          <dt>e-mail</dt>
          <dd><a href="mailto:contato@paulomoura.pro">contato@paulomoura.pro</a></dd>
        </div>
        <div class="overlay-contact-item overlay-contact-item-region">
          <dt>atuação</dt>
          <dd>
            <span>Presencial em <span class="overlay-nowrap">São Paulo</span> e região.</span>
            <span>Projetos remotos sob critério.</span>
          </dd>
        </div>
      </dl>

      <a class="overlay-application-link" href="/candidatura" onclick={() => (open = false)}>
        <span>Iniciar candidatura</span>
        <span aria-hidden="true">→</span>
      </a>

      {#if activeSocialLinks.length > 0}
        <div class="overlay-social" aria-label="Redes sociais">
        {#each activeSocialLinks as social}
          <a class="overlay-social-link" href={social.href} aria-label={social.label}>
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <path d={social.path} fill-rule={social.label === "LinkedIn" ? "evenodd" : undefined}></path>
            </svg>
          </a>
        {/each}
        </div>
      {/if}
    </aside>
  </div>
</div>

<style>
  .hamburger-line-silver {
    background: linear-gradient(105deg, #d2cec5 0%, #eee9df 42%, #c7c2b9 100%);
    background-size: 120% 100%;
    background-position: 50% 50%;
  }

  .hamburger-line-dark {
    background: #090909;
  }

  .hamburger-line-transition {
    background: linear-gradient(
      105deg,
      color-mix(in srgb, #d2cec5, #090909 var(--nav-progress, 0%)) 0%,
      color-mix(in srgb, #eee9df, #090909 var(--nav-progress, 0%)) 42%,
      color-mix(in srgb, #c7c2b9, #090909 var(--nav-progress, 0%)) 100%
    );
    background-size: 120% 100%;
    background-position: 50% 50%;
  }

  .overlay-menu-item {
    opacity: 0;
    transform: translateY(18px);
    transition:
      opacity 680ms cubic-bezier(0.16, 1, 0.3, 1),
      transform 680ms cubic-bezier(0.16, 1, 0.3, 1);
    transition-delay: calc(var(--item-index) * 72ms + 180ms);
  }

  .overlay-menu-nav {
    top: 50%;
    transform: translateY(calc(-50% + 2rem));
  }

  .overlay-menu-item-open {
    opacity: 1;
    transform: translateY(0);
  }

  .overlay-menu-link {
    display: inline-flex;
    align-items: center;
    font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
    font-size: clamp(2.9rem, 7.35vw, 7.85rem);
    font-weight: 700;
    min-height: 44px;
    line-height: 0.86;
    letter-spacing: 0;
    color: rgba(8, 8, 8, 0.9);
    transition: color 420ms cubic-bezier(0.16, 1, 0.3, 1), transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .overlay-menu-link:hover {
    color: rgba(8, 8, 8, 0.7);
    transform: translateX(0.12em);
  }

  .overlay-auxiliary {
    position: absolute;
    right: 1.5rem;
    bottom: 2rem;
    display: grid;
    width: min(23.5rem, calc(100vw - 3rem));
    gap: 1.15rem;
    text-align: right;
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity 760ms cubic-bezier(0.16, 1, 0.3, 1),
      transform 760ms cubic-bezier(0.16, 1, 0.3, 1);
    transition-delay: 440ms;
  }

  .overlay-auxiliary-open {
    opacity: 1;
    transform: translateY(0);
  }

  .overlay-contact {
    display: grid;
    gap: 0.82rem;
    margin: 0;
    font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
    font-size: clamp(0.82rem, 0.92vw, 0.96rem);
    font-weight: 300;
    line-height: 1.38;
    letter-spacing: 0.02em;
    color: rgba(8, 8, 8, 0.74);
  }

  .overlay-contact-item {
    display: grid;
    gap: 0.18rem;
    justify-items: end;
  }

  .overlay-contact dt,
  .overlay-contact dd {
    margin: 0;
  }

  .overlay-contact dt {
    color: rgba(8, 8, 8, 0.68);
    font-size: 0.66rem;
    font-weight: 300;
    letter-spacing: 0.16em;
    line-height: 1.2;
    text-transform: uppercase;
  }

  .overlay-contact a,
  .overlay-social-link {
    color: rgba(8, 8, 8, 0.86);
    transition:
      color 360ms cubic-bezier(0.16, 1, 0.3, 1),
      opacity 360ms cubic-bezier(0.16, 1, 0.3, 1),
      transform 360ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .overlay-contact a:hover,
  .overlay-social-link:hover {
    color: rgba(8, 8, 8, 0.72);
  }

  .overlay-contact a {
    display: inline-flex;
    min-height: 38px;
    align-items: center;
  }

  .overlay-contact-item-region {
    justify-self: end;
    width: min(100%, 31ch);
    margin-top: 0.12rem;
    border-top: 1px solid rgba(8, 8, 8, 0.1);
    padding-top: 0.9rem;
  }

  .overlay-contact-item-region dd {
    display: grid;
    gap: 0.32rem;
    max-width: 31ch;
    color: rgba(8, 8, 8, 0.7);
    line-height: 1.52;
  }

  .overlay-contact-item-region dd span + span {
    color: rgba(8, 8, 8, 0.68);
  }

  .overlay-nowrap {
    white-space: nowrap;
  }

  .overlay-application-link {
    display: inline-flex;
    justify-self: end;
    align-items: center;
    justify-content: flex-end;
    width: min(100%, 31ch);
    gap: 0.58rem;
    min-height: 44px;
    border-top: 1px solid rgba(8, 8, 8, 0.1);
    padding-top: 0.78rem;
    font-family: "Neue Haas Display", "Outfit", "Avenir Next", sans-serif;
    font-size: 0.68rem;
    font-weight: 300;
    letter-spacing: 0.16em;
    line-height: 1.2;
    text-transform: uppercase;
    color: rgba(8, 8, 8, 0.72);
    transition:
      color 360ms cubic-bezier(0.16, 1, 0.3, 1),
      transform 360ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .overlay-application-link:hover {
    color: rgba(8, 8, 8, 0.94);
    transform: translateX(0.12rem);
  }

  .overlay-social {
    display: flex;
    justify-content: flex-end;
    gap: 0.72rem;
    padding-top: 0.15rem;
  }

  .overlay-social-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    opacity: 0.72;
  }

  .overlay-social-link:hover {
    opacity: 1;
    transform: translateY(-1px);
  }

  .overlay-social-link svg {
    width: 1.28rem;
    height: 1.28rem;
  }

  @media (min-width: 1024px) {
    .overlay-auxiliary {
      right: 2.5rem;
      bottom: 2.5rem;
    }
  }

  @media (max-width: 640px) {
    .overlay-menu-nav {
      transform: translateY(calc(-50% - 4rem));
    }

    .overlay-menu-link {
      min-height: 48px;
      line-height: 0.94;
    }

    .overlay-auxiliary {
      inset-inline: 1.5rem;
      bottom: 1.35rem;
      width: auto;
      gap: 0.9rem;
      text-align: left;
    }

    .overlay-contact {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 1rem;
      row-gap: 0.72rem;
      align-items: start;
      font-size: 0.82rem;
      line-height: 1.32;
    }

    .overlay-contact dd {
      min-width: 0;
    }

    .overlay-contact-item {
      justify-items: start;
    }

    .overlay-contact a {
      min-height: 44px;
      overflow-wrap: anywhere;
    }

    .overlay-contact-item-region {
      grid-column: 1 / -1;
      justify-self: start;
      width: min(100%, 29ch);
      padding-top: 0.72rem;
    }

    .overlay-contact-item-region dd {
      max-width: 29ch;
      line-height: 1.45;
    }

    .overlay-application-link {
      justify-self: start;
      justify-content: flex-start;
      width: min(100%, 29ch);
    }

    .overlay-social {
      justify-content: flex-start;
      gap: 0.58rem;
    }
  }


  .is-close-button {
    transition: transform 520ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .is-close-button:hover {
    transform: rotate(90deg) scale(0.92);
  }

  .is-close-button:hover span span:first-child,
  .is-close-button:hover span span:last-child {
    box-shadow: 0 0 14px rgba(8, 8, 8, 0.18);
  }
</style>
