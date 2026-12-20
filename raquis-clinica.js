(() => {
  'use strict';

  // El generador estático utiliza el mismo contenido que el componente embebible.
  class RaquisClinica extends (globalThis.HTMLElement || class {}) {
    constructor() {
      super();
    }

    connectedCallback() {
      if (!this.querySelector('[data-prerendered]')) this.render();
      this.shuffleProfessionals();
      this.bind();
      this.mountGoogleReviews();
      if (!this.hasAttribute('contained')) {
        this.fullBleed();
        this._resize = () => this.fullBleed();
        window.addEventListener('resize', this._resize, { passive: true });
      }
    }

    disconnectedCallback() {
      this.storyObserver?.disconnect();
      this.observer?.disconnect();
      this.removeEventListener('click', this.track);
      if (this._resize) window.removeEventListener('resize', this._resize);
    }

    fullBleed() {
      const w = document.documentElement.clientWidth || window.innerWidth;
      const s = this.style;
      s.setProperty('display', 'block', 'important');
      s.setProperty('position', 'relative', 'important');
      s.setProperty('left', `calc(50% - ${w / 2}px)`, 'important');
      s.setProperty('width', `${w}px`, 'important');
      s.setProperty('max-width', 'none', 'important');
      s.setProperty('margin-left', '0', 'important');
      s.setProperty('margin-right', '0', 'important');
    }

    bookingUrl() {
      return this.getAttribute('booking-url') || this.agenda(13);
    }

    agenda(id) {
      return 'https://93acf75076f8628c4a58b409561c93d08b7866c7.agenda.softwaredentalink.com/agenda/especialidad?id_especialidad=' + id + '&modalidad=1';
    }

    specialtyUrl(key) {
      return this.getAttribute(`booking-${key}`) || this.bookingUrl();
    }

    whatsappUrl() {
      return this.getAttribute('whatsapp-url') || 'https://wa.me/56941263259';
    }

    render() {
      this.innerHTML = this.markup();
    }

    schema() {
      const url = 'https://raquischile.cl/conoce-clinica-raquis/';
      const clinic = { '@id': url + '#raquis' };
      const branches = [
        ['Santiago Centro', 'Nueva York 57, Of. 603', 'Santiago'],
        ['Providencia', 'Dr. Manuel Barros Borgoño 71, Of. 806', 'Providencia']
      ].map(([name, streetAddress, addressLocality]) => ({
        '@type': 'MedicalClinic', name: 'Raquis ' + name,
        parentOrganization: clinic,
        address: { '@type': 'PostalAddress', streetAddress, addressLocality,
          addressRegion: 'Región Metropolitana', addressCountry: 'CL' }
      }));
      return {
        '@context': 'https://schema.org',
        '@graph': [
          { ...clinic, '@type': 'MedicalOrganization', name: 'Clínica Raquis', url },
          ...branches,
          { '@type': 'Service', name: 'Primera sesión de quiropráctica',
            provider: clinic, areaServed: ['Providencia', 'Santiago Centro'],
            offers: [['Particular', 35000], ['Afiliados a Fonasa', 28000]].map(([name, price]) =>
              ({ '@type': 'Offer', name, price, priceCurrency: 'CLP', url })) }
        ]
      };
    }

    markup() {
      return `
        <style>
          @scope (raquis-clinica) {
          :scope{
            --orange:#E84A05;--orange-dark:#C83D00;--ink:#241F1D;--muted:#6D655F;--line:#E9DED7;
            --soft:#fff;
            display:block;background:#fff;color:var(--ink);text-align:left;
            font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
            -webkit-font-smoothing:antialiased
          }
          *{box-sizing:border-box}
          .page{overflow:hidden;background:#fff}
          .wrap{width:min(100% - 28px,1180px);margin:0 auto}
          .section{padding:48px 0}
          .section.alt{background:var(--soft)}
          .kicker{margin:0 0 8px;color:var(--orange);font-size:.74rem;font-weight:850;letter-spacing:.07em;text-transform:uppercase}
          .section-head{max-width:760px;margin-bottom:24px}
          .section-head.center{text-align:center;margin-left:auto;margin-right:auto}
          .section-head h2{margin:0 0 10px;font-size:clamp(2rem,9vw,3.35rem);line-height:1.03;letter-spacing:-.045em}
          .section-head p{margin:0;color:var(--muted);font-size:1rem;line-height:1.6}
          .btn{min-height:44px;padding:0 16px;border-radius:8px;display:flex;align-items:center;justify-content:center;text-align:center;text-decoration:none;font-size:.82rem;font-weight:750;letter-spacing:.01em;transition:background .18s ease,border-color .18s ease,color .18s ease}
          .btn-primary{background:var(--orange);color:#fff;border:1px solid var(--orange)}.btn-primary:hover{background:var(--orange-dark);border-color:var(--orange-dark)}
          .btn-secondary{background:transparent;border:1px solid #ddcfc6;color:var(--ink)}.btn-secondary:hover{border-color:#cdb8ab;color:var(--orange)}


          .hero{background:#fff;padding-top:clamp(18px,4vw,60px)}
          .hero-card{display:grid;gap:24px;align-items:center}
          .hero-content{grid-area:1/1;padding:8px}
          .eyebrow{font-size:.8rem;font-weight:800;letter-spacing:.1em;color:var(--orange-dark)}
          .hero h1{margin:14px 0 16px;line-height:1.05;font-size:clamp(2rem,8.4vw,3.4rem);letter-spacing:-.045em;color:var(--ink)}
          .hero-lead{margin:0;line-height:1.55;color:var(--muted);font-size:1.05rem;max-width:49ch}
          .hero-note{margin:20px 0 0;font-weight:650;line-height:1.55;color:var(--ink)}
          .hero-actions{display:flex;margin-top:18px}
          .hero-actions .btn,.sticky .btn{min-height:50px;font-size:1rem;padding-inline:22px}
          .hero-media{background:url('https://raquischile.cl/assets/uploads/2024/03/clinica-raquis-santiago.jpg') center/cover;border-radius:20px;aspect-ratio:2/1}
          @media(max-width:719px){.hero-actions .btn{width:100%}}
          @media(min-width:720px){
            .hero-card{grid-template-columns:1.15fr 1fr;gap:clamp(20px,4vw,60px)}
            .hero-media{grid-area:1/2;aspect-ratio:auto;align-self:stretch;min-height:360px}
            .hero-content{padding:26px 0}
            .hero h1{font-size:clamp(2.15rem,4.55vw,3.9rem)}
          }
          .quick-panel{position:relative;z-index:3;margin:28px 0 0;background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:0 5px 20px rgba(46,35,29,.04);display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
          .quick-item{padding:17px 12px;text-align:center;min-height:88px;display:flex;flex-direction:column;justify-content:center}
          .quick-item:nth-child(odd){border-right:1px solid var(--line)}.quick-item:nth-child(-n+2){border-bottom:1px solid var(--line)}
          .quick-item strong{display:block;color:var(--orange);font-size:1.2rem;line-height:1}.quick-item span{display:block;margin-top:6px;color:var(--muted);font-size:.76rem;line-height:1.25}

          .specialty-grid{display:block}
          .specialty-card{display:block;border:1px solid var(--line);border-radius:18px;background:#fff;overflow:hidden}
          .specialty-card.is-active{display:block}
          .specialty-body{padding:20px}
          .specialty-body h3{margin:0 0 7px;font-size:1.2rem}
          .specialty-body p{margin:0 0 16px;color:var(--muted);font-size:.92rem;line-height:1.52}
          .specialty-card.primary{border-color:#efc1aa}
          .specialty-tag{display:inline-flex;margin-bottom:10px;padding:5px 9px;border-radius:999px;background:#fff0e8;color:var(--orange);font-size:.71rem;font-weight:850}


          .team-grid{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(68%,1fr);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 10px;overscroll-behavior-inline:contain}
          .team-grid::-webkit-scrollbar{height:6px}.team-grid::-webkit-scrollbar-thumb{background:#dccbc1;border-radius:999px}
          .person-card{border:1px solid var(--line);border-radius:18px;background:#fff;overflow:hidden;scroll-snap-align:start}
          .person-media{aspect-ratio:1/1;background:#fff;display:grid;place-items:center;text-align:center;color:#917c71;font-size:.8rem;overflow:hidden}.person-media img{display:block;width:100%;height:100%;aspect-ratio:1/1;object-fit:cover;object-position:center top}
          .person-body{padding:14px}.person-body h3{margin:0 0 4px;font-size:1rem}.person-body p{margin:0;color:var(--muted);line-height:1.42;font-size:.84rem}.profile-link{display:inline-flex;margin-top:6px;color:var(--orange);font-size:.8rem;font-weight:700;text-decoration:none}.profile-link:hover{text-decoration:underline}
          .person-body .btn{margin-top:12px;width:100%;min-height:40px;font-size:.76rem}


          .reviews-frame{min-height:190px;border:1px solid var(--line);border-radius:18px;background:#fff;padding:16px;box-shadow:0 10px 30px rgba(57,39,29,.05)}
          [slot="google-reviews"]{display:block;width:100%}.reviews-loading{min-height:150px;display:grid;place-items:center;text-align:center;color:var(--muted);font-size:.9rem}

          .clinic-grid{display:grid;gap:14px}
          .clinic-card{border:1px solid var(--line);border-radius:18px;background:#fff;overflow:hidden}
          .clinic-media{min-height:250px;background:#fff;display:grid;place-items:center;text-align:center;color:#917c71;font-size:.8rem}
          .clinic-body{padding:18px}.clinic-body h3{margin:0 0 6px;font-size:1.1rem}.clinic-body p{margin:0 0 8px;color:var(--muted);line-height:1.48;font-size:.9rem}
          .clinic-actions{display:grid;gap:9px;margin-top:14px}

          .faq-list{display:grid;gap:10px}
          .faq-list details{border:1px solid var(--line);border-radius:13px;background:#fff;padding:15px 16px}
          .faq-list summary{cursor:pointer;font-weight:750}.faq-list p{margin:10px 0 0;color:var(--muted);line-height:1.5;font-size:.92rem}

          .final-cta{padding:48px 0;background:#fff;color:var(--ink);border-top:1px solid var(--line)}
          .final-cta h2{margin:0 0 10px;font-size:clamp(2rem,9vw,3.1rem);line-height:1.04;letter-spacing:-.04em}
          .final-cta p{margin:0;max-width:720px;color:var(--muted);line-height:1.55}
          .final-actions{display:grid;gap:10px;margin-top:20px}

          @media(min-width:720px){
            .wrap{width:min(100% - 48px,1180px)}
            .final-actions{display:flex}.btn{width:auto;min-width:168px}
            .quick-item{border-bottom:0!important;border-right:1px solid var(--line)!important}.quick-item:last-child{border-right:0!important}
            .specialty-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
            .specialty-card{display:block}
            .team-grid{grid-auto-flow:initial;grid-auto-columns:auto;grid-template-columns:repeat(2,1fr);overflow:visible;padding:0}
            .clinic-grid{grid-template-columns:repeat(2,1fr)}
            .clinic-actions{grid-template-columns:1fr 1fr}
          }
          @media(min-width:980px){
            .section{padding:72px 0}
            .team-grid{grid-template-columns:repeat(4,1fr)}
          }
          .quick-item{border-bottom:0!important;padding-inline:3px}
          .quick-item:not(:last-child){border-right:1px solid var(--line)}
          .quick-item:last-child{border-right:0}
          .quick-item strong{font-size:clamp(.94rem,4vw,1.45rem)}
          .specialty-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,265px),1fr))}
          .options{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px}
          .clinic-media{width:100%;height:250px;object-fit:cover}
          #testimonios{isolation:isolate;position:relative}
          #testimonios .kicker{color:var(--orange-dark);font-size:.79rem;letter-spacing:.15em}
          #testimonios h2{margin:10px auto 0;text-wrap:balance}
          #testimonios h2 em{font-family:Georgia,serif;font-size:1.18em;font-weight:normal;color:var(--orange-dark);position:relative;display:inline-block}
          #testimonios h2 svg{position:absolute;width:112%;height:22%;bottom:-16%;left:-6%;overflow:visible;color:var(--orange)}
          .testimonios{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2.5vw,36px);max-width:1060px;margin:0 auto;padding:64px 22px 54px}
          .stories-glow{position:absolute;inset:12% 0 0;z-index:-1;background:radial-gradient(ellipse at center,#ffe3d1 0,transparent 70%);pointer-events:none}
          .story{display:flex;position:relative;isolation:isolate;align-items:flex-end;aspect-ratio:4/5;border-radius:24px;overflow:hidden;background:#47372e;color:white;text-decoration:none;padding:clamp(17px,2vw,28px);box-shadow:0 18px 32px -14px #53271150,0 4px 10px #53271110;transform:rotate(var(--tilt,0deg)) translateY(var(--rise,0px))}
          .story:first-child{--tilt:-3deg}
          .story:nth-child(2){--rise:-26px}
          .story:last-child{--tilt:3deg}
          .story img,.story:before{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
          .story:before{content:"";z-index:-1;background:linear-gradient(transparent 27%,#1f151030 48%,#190f09ef 100%)}
          .story:focus-visible{outline:3px solid var(--orange);outline-offset:4px}
          .story-copy{color:#fff;display:grid;gap:6px}
          .story-copy strong{font-size:clamp(1.55rem,2.6vw,2rem);letter-spacing:-.035em;line-height:1.1}
          .story-copy span{font-size:.96rem;line-height:1.35}
          .story-control{display:flex;align-items:center;gap:12px;margin-bottom:8px}
          .story-play{display:grid;place-items:center;background:var(--orange);border-radius:50%;width:48px;height:48px;box-shadow:0 0 0 5px #ffffff35}
          .story-play:before{content:"";border:solid transparent;border-width:9px 0 9px 14px;border-left-color:white;margin-left:4px}
          .story-wave{display:flex;align-items:center;gap:3px}
          .story-wave i{width:3px;border-radius:4px;background:white;height:var(--bar)}
          .story-links{display:flex;justify-content:center;flex-wrap:wrap;align-items:center;gap:20px}
          .story-links .btn{min-height:48px;padding-inline:24px;font-size:.95rem}
          @media(prefers-reduced-motion:no-preference){
            .story,.story img,.story-play{transition:transform .45s cubic-bezier(.2,.65,.3,1),box-shadow .45s}
            .story:is(:hover,:focus-visible){transform:translateY(calc(var(--rise,0px) - 8px));box-shadow:0 26px 44px -16px #53271170}
            .story:is(:hover,:focus-visible) img{transform:scale(1.055)}
            .story:is(:hover,:focus-visible) .story-play{transform:scale(1.08)}
            @keyframes rqVoice{from{transform:scaleY(.36)}to{transform:scaleY(1)}}
            .story:is(:hover,:focus-visible) i,.stories-in i{animation:rqVoice .48s ease-in-out var(--beat) 6 alternate}
            @keyframes rqArrive{from{opacity:.2;translate:0 28px}to{opacity:1;translate:0 0}}
            .stories-in .story{animation:rqArrive .55s ease-out both}
            .stories-in .story:nth-child(2){animation-delay:.09s}
            .stories-in .story:last-child{animation-delay:.18s}
          }
          @media(max-width:760px){
            .testimonios{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:8vw;gap:14px;padding:22px 8vw 36px;width:100vw;margin-inline:calc(50% - 50vw);scrollbar-width:thin;scrollbar-color:var(--orange) #f4eeeb}
            .story{flex:0 0 min(78vw,330px);scroll-snap-align:center;transform:none;padding:24px}
            .testimonios .story:is(:hover,:focus-visible){transform:none}
            .story-links{margin-top:22px}
          }
          .reel{padding:0;border:0;background:white;color:var(--ink);width:min(390px,96vw);max-width:96vw;max-height:96dvh;border-radius:16px;margin:auto}
          .reel::backdrop{background:rgba(20,14,10,.74)}
          .reel header{display:flex;align-items:center;justify-content:space-between;padding:4px 14px;font-weight:700}
          .reel button{font:inherit;border:0;background:white;color:var(--ink);cursor:pointer;min-height:44px;padding:0 8px}
          .reel iframe{display:block;width:100%;border:0;height:min(675px,calc(96vh - 104px));height:min(675px,calc(96dvh - 104px))}
          .reel a{display:block;padding:12px;text-align:center;color:var(--orange-dark)}
          body:has(dialog.reel[open]){overflow:hidden}
          .sticky{display:none}
          @media(max-width:680px){
            .quick-panel{margin-inline:6px}
            .sticky.visible{display:block;position:fixed;bottom:0;left:0;right:0;z-index:100;padding:9px 14px calc(9px + env(safe-area-inset-bottom));background:white;box-shadow:0 -5px 24px #24161018}
            .page :is(a,summary){scroll-margin-bottom:90px}
          }
          }
        </style>

        <script type="application/ld+json">${JSON.stringify(this.schema())}</script>
        <main class="page">
          <section class="hero">
            <div class="wrap">
              <div class="hero-card">
                <div class="hero-media" aria-hidden="true"></div>
                <div class="hero-content">
                  <span class="eyebrow">CLÍNICA RAQUIS</span>
                  <h1>Quiropráctica en Providencia y Santiago Centro</h1>
                  <p class="hero-lead">Te escuchamos, evaluamos cómo te mueves y te explicamos qué opciones tienes para abordar tu dolor.</p>
                  <p class="hero-note">Primera sesión · 30 min aprox.<br>$35.000 particular · $28.000 Fonasa</p>
                  <div class="hero-actions">
                    <a class="btn btn-primary" href="${this.bookingUrl()}">Agendar mi primera sesión</a>
                  </div>

                </div>
              </div>
              <div class="quick-panel">
                <div class="quick-item"><strong>+40.000</strong><span>pacientes atendidos</span></div>
                <div class="quick-item"><strong>10 años</strong><span>de trayectoria</span></div>

                <div class="quick-item"><strong>2 clínicas</strong><span>en Santiago</span></div>
              </div>
            </div>
          </section>

          <section class="section">
            <div class="wrap">
              <div class="section-head center">
                <p class="kicker">Tu primera sesión</p>
                <h2>¿Qué incluye tu primera sesión de quiropráctica?</h2>
                <p>En unos 30 minutos revisamos tus antecedentes, evaluamos tus molestias y te explicamos los resultados.</p>
              </div>

              <div class="specialty-grid">
                <article class="specialty-card is-active">

                  <div class="specialty-body"><span class="specialty-tag">PASO 1</span><h3>Conocemos tu caso</h3><p>Cuéntanos dónde sientes molestias, desde cuándo y qué actividades te cuesta realizar, por ejemplo, girar el cuello o agacharte.</p></div>
                </article>
                <article class="specialty-card">

                  <div class="specialty-body"><span class="specialty-tag">PASO 2</span><h3>Evaluamos tu movilidad</h3><p>Realizamos las pruebas clínicas y funcionales necesarias según tu caso.</p></div>
                </article>
                <article class="specialty-card primary">

                  <div class="specialty-body"><span class="specialty-tag">PASO 3</span><h3>Definimos qué necesitas</h3><p>Te explicamos si la quiropráctica es adecuada para ti. Si corresponde, iniciamos el tratamiento ese día y conversamos sobre un plan de seguimiento.</p></div>
                </article>
              </div>
              <div style="display:flex;justify-content:center;margin-top:20px">
                <a class="btn btn-primary" href="${this.bookingUrl()}">Agendar quiropráctica</a>
              </div>
              <div class="options">
                <a class="btn btn-secondary" href="${this.getAttribute('booking-kinesiologia') || this.agenda(14)}">Agendar kinesiología</a>
                <a class="btn btn-secondary" href="${this.getAttribute('booking-masoterapia') || this.agenda(20)}">Agendar masoterapia</a>
              </div>
            </div>
          </section>

          <section class="section">
            <div class="wrap">
              <div class="section-head center">
                <p class="kicker">Reseñas de Google</p>
                <h2>Lo que dicen nuestros pacientes</h2>
                <p>Reseñas reales y verificables de pacientes de Raquis.</p>
              </div>
              <div class="reviews-frame"><a href="https://raquischile.cl/conoce-clinica-raquis/">Ver reseñas en Raquis</a></div>
            </div>
          </section>

          <section class="section">
            <div class="wrap">
              <div class="section-head center">
                <p class="kicker">Profesionales</p>
                <h2>Conoce a quienes te van a atender</h2>
                <p>Nuestros quiroprácticos estudiaron Kinesiología y luego se formaron en Quiropráctica. Revisa sus perfiles y elige en la agenda con quién atenderte.</p>
              </div>
              <div class="team-grid">
                <article class="person-card"><div class="person-media"><img src="https://raquischile.cl/assets/uploads/2022/05/alfredo1.jpg" alt="Alfredo Dutilh" loading="lazy" decoding="async"></div><div class="person-body"><h3>Alfredo Dutilh D.</h3><p>Quiropráctico y Kinesiólogo.</p><a class="profile-link" href="https://raquischile.cl/perfil/alfredo-dutilh/" target="_blank" rel="noopener noreferrer">Ver perfil</a><a class="btn btn-secondary" href="${this.bookingUrl()}">Ver agenda</a></div></article>
                <article class="person-card"><div class="person-media"><img src="https://raquischile.cl/assets/uploads/2017/12/bustos_1-e1514397423901.jpg" alt="Carlos Bustos" loading="lazy" decoding="async"></div><div class="person-body"><h3>Carlos Bustos U.</h3><p>Quiropráctico y Kinesiólogo.</p><a class="profile-link" href="https://raquischile.cl/perfil/carlos-bustos/" target="_blank" rel="noopener noreferrer">Ver perfil</a><a class="btn btn-secondary" href="${this.bookingUrl()}">Ver agenda</a></div></article>
                <article class="person-card"><div class="person-media"><img src="https://raquischile.cl/assets/uploads/2022/05/cristin-rodriguez.jpeg" alt="Cristian Rodríguez" loading="lazy" decoding="async"></div><div class="person-body"><h3>Cristian Rodríguez A.</h3><p>Quiropráctico y Kinesiólogo.</p><a class="profile-link" href="https://raquischile.cl/perfil/cristian-rodriguez/" target="_blank" rel="noopener noreferrer">Ver perfil</a><a class="btn btn-secondary" href="${this.bookingUrl()}">Ver agenda</a></div></article>
                <article class="person-card"><div class="person-media"><img src="https://raquischile.cl/assets/uploads/2022/05/frank-gaete.jpg" alt="Frank Gaete" loading="lazy" decoding="async"></div><div class="person-body"><h3>Frank Gaete S.</h3><p>Quiropráctico y Kinesiólogo.</p><a class="profile-link" href="https://raquischile.cl/perfil/frank-gaete-sanz/" target="_blank" rel="noopener noreferrer">Ver perfil</a><a class="btn btn-secondary" href="${this.bookingUrl()}">Ver agenda</a></div></article>
                <article class="person-card"><div class="person-media"><img src="https://raquischile.cl/assets/uploads/2022/05/paz-griffers.jpg" alt="Paz Grifferos" loading="lazy" decoding="async"></div><div class="person-body"><h3>Paz Grifferos R.</h3><p>Quiropráctica y Kinesióloga.</p><a class="profile-link" href="https://raquischile.cl/perfil/paz-grifferos/" target="_blank" rel="noopener noreferrer">Ver perfil</a><a class="btn btn-secondary" href="${this.bookingUrl()}">Ver agenda</a></div></article>
                <article class="person-card"><div class="person-media"><img src="https://raquischile.cl/assets/uploads/2022/05/raquis-rita-caballero.jpg" alt="Rita Caballero" loading="lazy" decoding="async"></div><div class="person-body"><h3>Rita Caballero P.</h3><p>Quiropráctica y Kinesióloga.</p><a class="profile-link" href="https://raquischile.cl/perfil/rita-caballero-peric/" target="_blank" rel="noopener noreferrer">Ver perfil</a><a class="btn btn-secondary" href="${this.bookingUrl()}">Ver agenda</a></div></article>
              </div>
            </div>
          </section>

          <section class="section alt" id="testimonios">
            <div class="wrap">
              <div class="section-head center">
                <p class="kicker">Testimonios</p>
                <h2>Que te lo cuenten <em>ellos<svg aria-hidden="true" viewBox="0 0 120 14" preserveAspectRatio="none"><path d="M2 10 Q48 -2 118 5 Q66 5 41 13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></em></h2>
              </div>
              <div class="stories-glow" aria-hidden="true"></div>
              <div class="testimonios" role="group" aria-label="Videos de pacientes de Raquis">
                ${[
                  ['CvqbrV2Jupe', 'María José', 'Dolor muscular', 'maso-8'],
                  ['Cq3OM46M58M', 'Tamara', 'Dolor de hombro', 'maso-4'],
                  ['CqbEQmxAs42', 'Carla', 'Dolor de mandíbula y cuello', 'quiro-10']
                ].map(([id, nombre, tema, foto]) => `
                  <a class="story" href="https://www.instagram.com/reel/${id}/"
                     aria-haspopup="dialog" aria-label="Ver testimonio de ${nombre} · ${tema}">
                    <img loading="lazy" decoding="async" src="https://raquis-cyber.vercel.app/assets/${foto}.webp" alt="">
                    <span class="story-copy"><span class="story-control" aria-hidden="true">
                        <span class="story-play"></span>
                        <span class="story-wave">${[6,12,21,10,17,27,19,9,16,22,12,7].map((h,i) => `<i style="--bar:${h}px;--beat:-${i*137%700}ms"></i>`).join('')}</span>
                      </span>
                      <strong>${nombre}</strong><span>${tema}</span>
                    </span>
                  </a>`).join('')}
              </div>
              <div class="story-links">
                <a class="btn btn-primary" href="${this.bookingUrl()}">Agendar mi primera sesión</a>
              </div>
              <dialog class="reel" aria-label="Testimonio en video">
                <header><span></span><form method="dialog"><button autofocus>Cerrar ×</button></form></header>
                <div class="reel-body"></div>
                <a target="_blank" rel="noopener noreferrer">Ver en Instagram ↗</a>
              </dialog>
            </div>
          </section>
          <section class="section">
            <div class="wrap section-head center" style="margin-bottom:0">
              <p class="kicker">Gift cards</p>
              <h2>Regala una sesión en Raquis</h2>
              <div class="options"><a class="btn btn-secondary" href="https://raquischile.cl/regala-bienestar/">Ver gift cards de quiropráctica y masoterapia</a></div>
            </div>
          </section>

          <section class="section alt">
            <div class="wrap">
              <div class="section-head center">
                <p class="kicker">Sucursales</p>
                <h2>Elige la clínica que más te acomode</h2>
                <p>Selecciona tu sucursal al reservar en Medilink.</p>
              </div>
              <div class="clinic-grid">
                <article class="clinic-card">
                  <img class="clinic-media" loading="lazy" alt="Clínica Raquis Santiago Centro" src="https://raquischile.cl/assets/uploads/2024/03/clinica-raquis-santiago.jpg">
                  <div class="clinic-body"><h3>Santiago Centro</h3><p>Nueva York 57, Of. 603 · Metro Universidad de Chile.</p><div class="clinic-actions"><a class="btn btn-secondary" href="https://www.google.com/maps/search/?api=1&query=Nueva+York+57+Oficina+603+Santiago+Centro+Chile" target="_blank" rel="noopener noreferrer">Ver en Maps</a><a class="btn btn-primary" href="${this.specialtyUrl('santiago')}">Elegir sucursal</a></div></div>
                </article>
                <article class="clinic-card">
                  <img class="clinic-media" loading="lazy" alt="Clínica Raquis Providencia" src="https://raquischile.cl/assets/uploads/2016/06/pr-1-370x290-c-default.jpg">
                  <div class="clinic-body"><h3>Providencia</h3><p>Dr. Manuel Barros Borgoño 71, Of. 806 · Metro Manuel Montt.</p><div class="clinic-actions"><a class="btn btn-secondary" href="https://www.google.com/maps/search/?api=1&query=Dr+Manuel+Barros+Borgono+71+Oficina+806+Providencia+Chile" target="_blank" rel="noopener noreferrer">Ver en Maps</a><a class="btn btn-primary" href="${this.specialtyUrl('providencia')}">Elegir sucursal</a></div></div>
                </article>
              </div>
            </div>
          </section>

          <section class="section">
            <div class="wrap">
              <div class="section-head center">
                <p class="kicker">Preguntas frecuentes</p>
                <h2>Preguntas sobre tu primera consulta en Raquis</h2>
              </div>
              <div class="faq-list">
                <details><summary>¿Cuánto cuesta la primera sesión de quiropráctica en Raquis?</summary><p>La primera sesión cuesta $35.000 particular o $28.000 para afiliados a Fonasa. Dura aproximadamente 30 minutos.</p></details>
              <details><summary>¿Necesito comprar un plan para acceder a la tarifa Fonasa?</summary><p>Para tu primera sesión puedes acceder a los $28.000 sin comprar un plan. Para mantener esa tarifa en sesiones posteriores, Raquis solicita el pago anticipado de cuatro o más sesiones.</p></details>
              <details><summary>¿Cuántas sesiones voy a necesitar?</summary><p>Depende de la evaluación. Si te recomiendan continuar, conversa con tu profesional sobre los objetivos, la frecuencia y cómo revisarán tus avances.</p></details>
              <details><summary>¿Dónde puedo atenderme en Santiago?</summary><p>Raquis tiene dos clínicas, una junto al Metro Manuel Montt en Providencia y otra cerca del Metro Universidad de Chile en Santiago Centro.</p></details>
              <details><summary>¿Cómo reservo mi primera hora?</summary><p>Selecciona «Agendar mi primera sesión», elige sucursal, profesional y horario en Medilink y completa la reserva. Si tienes dudas, <a href="${this.whatsappUrl()}">escríbenos por WhatsApp</a>.</p></details>
              </div>
            </div>
          </section>

          <section class="final-cta" id="agenda">
            <div class="wrap">
              <h2>Agenda tu primera sesión de quiropráctica</h2>
              <p>La reserva se realiza directamente en Medilink. Si tienes dudas antes de reservar, puedes escribirnos por WhatsApp.</p>
              <div class="final-actions">
                <a class="btn btn-primary" href="${this.bookingUrl()}">Agendar mi primera sesión</a>
                <a class="btn btn-secondary" href="${this.whatsappUrl()}">Hablar por WhatsApp</a>
              </div>
            </div>
          </section>
          <div class="sticky"><a class="btn btn-primary" href="${this.bookingUrl()}">Agendar mi primera sesión</a></div>
        </main>
      `;
    }

    shuffleProfessionals() {
      const grid = this.querySelector('.team-grid');
      if (!grid) return;

      const cards = Array.from(grid.children);
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
      cards.forEach(card => grid.appendChild(card));
    }

    mountGoogleReviews() {
      if (this.querySelector('[data-raquis-google-reviews]')) return;

      const frame = this.querySelector('.reviews-frame');
      if (!frame) return;
      frame.innerHTML = '';
      const fallback = () => { frame.innerHTML = '<a href="https://raquischile.cl/conoce-clinica-raquis/">Ver reseñas en Raquis</a>'; };

      const host = document.createElement('div');
      host.setAttribute('data-raquis-google-reviews', '');
      host.style.width = '100%';

      const script = document.createElement('script');
      script.src = 'https://cdn.trustindex.io/loader.js?cc33fc47993d918046660850d56';
      script.onerror = fallback;
      script.defer = true;
      script.async = true;

      host.appendChild(script);
      frame.appendChild(host);
    }

    bindTestimonials() {
      const dialog = this.querySelector('dialog.reel');
      if (!dialog?.showModal) return;
      const gallery = this.querySelector('.testimonios');
      if (gallery && window.IntersectionObserver) {
        this.storyObserver = new IntersectionObserver(([entry], observer) => {
          if (!entry.isIntersecting) return;
          gallery.classList.add('stories-in');
          observer.disconnect();
        }, { threshold: 0.18 });
        this.storyObserver.observe(gallery);
      }
      const body = dialog.querySelector('.reel-body');
      dialog.onclose = () => body.replaceChildren();
      dialog.onclick = event => {
        if (event.target === dialog) dialog.close();
      };
      this.querySelectorAll('.story').forEach(story => {
        story.onclick = event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          const name = story.querySelector('strong').textContent;
          const player = document.createElement('iframe');
          player.title = 'Testimonio de ' + name;
          player.allow = 'fullscreen; encrypted-media; picture-in-picture';
          player.referrerPolicy = 'strict-origin-when-cross-origin';
          player.src = story.href + 'embed/';
          dialog.querySelector('header span').textContent = player.title;
          dialog.querySelector('a').href = story.href;
          body.replaceChildren(player);
          dialog.showModal();
        };
      });
    }

    bind() {
      this.bindTestimonials();
      const hero = this.querySelector('.hero-actions');
      const sticky = this.querySelector('.sticky');
      const footer = this.querySelector('.final-cta');
      if (!hero || !sticky || !footer) return;
      this.addEventListener('click', this.track);
      if (!window.IntersectionObserver) return;
      this.observer = new IntersectionObserver(() => {
        sticky.classList.toggle('visible', hero.getBoundingClientRect().bottom < 0 &&
          footer.getBoundingClientRect().top >= window.innerHeight);
      });
      this.observer.observe(hero);
      this.observer.observe(footer);
    }

    track(event) {
      const link = event.target.closest('a');
      if (!link) return;
      const action = link.hostname.endsWith('.agenda.softwaredentalink.com') ? 'booking_click'
        : link.hostname === 'wa.me' ? 'whatsapp_click' : null;
      if (action) window.dataLayer?.push({ event: action,
        placement: link.closest('section')?.querySelector('.kicker')?.textContent ||
          link.closest('section')?.className || 'sticky',
        specialty: new URL(link.href).searchParams.get('id_especialidad') || 'general' });
    }
  }

  if (typeof window === 'undefined') {
    module.exports = RaquisClinica;
    return;
  }
  if (!customElements.get('raquis-clinica')) customElements.define('raquis-clinica', RaquisClinica);
})();
