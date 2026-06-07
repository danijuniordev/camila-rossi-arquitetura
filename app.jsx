/* global React, ReactDOM, useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakToggle */
const { useState, useEffect, useRef, useMemo } = React;

// ─── contato ──────────────────────────────────────────────────────────────
const WHATSAPP = 'https://wa.me/5544999887582?text=' +
  encodeURIComponent('Olá, Camila! Vim pelo site e gostaria de conversar sobre um projeto.');

// ─── reveal-on-scroll hook ────────────────────────────────────────────────
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    el.querySelectorAll('.reveal, .reveal-stagger').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

// ─── sticky nav ───────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={'nav' + (scrolled ? ' scrolled' : '')}>
      <a href="#top" className="nav-brand">
        <span className="name">Camila <em>Rossi</em></span>
        <span className="dot" />
      </a>
      <div className="nav-links">
        <a href="#trabalho">Trabalho</a>
        <a href="#processo">Processo</a>
        <a href="#faq">FAQ</a>
        <a href="#contato">Contato</a>
      </div>
      <div className="nav-pin">
        <svg viewBox="0 0 10 10" fill="none">
          <circle cx="5" cy="5" r="3" stroke="currentColor" strokeWidth="1" />
          <circle cx="5" cy="5" r="1.2" fill="currentColor" />
        </svg>
        Maringá—PR
      </div>
    </nav>
  );
}

// ─── headline variants ────────────────────────────────────────────────────
const HEADLINES = {
  A: (
    <>
      Projetos que <br />funcionam.{' '}
      <em>Espaços que<br />fazem sentido.</em>
    </>
  ),
  B: (
    <>
      Arquitetura pensada <br />do início ao fim.{' '}
      <em>Sem<br />complicação.</em>
    </>
  ),
  C: (
    <>
      Do residencial <br />ao hospitalar.{' '}
      <em>Um projeto para<br />cada necessidade.</em>
    </>
  ),
};

// ─── hero ─────────────────────────────────────────────────────────────────
function Hero({ headlineVariant, showImagery }) {
  const ref = useReveal();
  return (
    <header className="hero" id="top" ref={ref}>
      <div className="wrap" style={{ width: '100%' }}>
        <div className="hero-grid">
          <div className="hero-left">
            <div className="hero-tag reveal">
              <span className="tick" />
              <span className="eyebrow">Arquiteta · Maringá—PR · CAU A00000-0</span>
            </div>
            <h1 className="serif-xl hero-headline reveal">
              {HEADLINES[headlineVariant] || HEADLINES.A}
            </h1>
          </div>
          {showImagery && (
            <div className="hero-img reveal hide-when-off">
              <image-slot
                id="hero-portrait"
                shape="rect"
                src="assets/hero-portrait.webp"
                placeholder="Retrato de Camila — vertical 3:4"
              />
            </div>
          )}
        </div>

        <div className="hero-bottom">
          <div className="hero-sub reveal">
            <p className="body-lg" style={{ marginTop: 0 }}>
              Camila Rossi é arquiteta com formação técnica sólida e visão prática
              — pra quem quer um projeto bem resolvido, dentro da realidade,
              <em> sem enrolação</em>.
            </p>
          </div>
          <div className="hero-cta-wrap reveal">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn">
              <span>Entrar em contato</span>
              <span className="arrow">→</span>
            </a>
            <span className="cta-meta">Sem compromisso · resposta em 24h</span>
          </div>
        </div>
      </div>

      <span className="signature-pin" aria-hidden="true">Camila</span>
    </header>
  );
}

// ─── 02 · manifesto ───────────────────────────────────────────────────────
function Manifesto() {
  const ref = useReveal();
  return (
    <section id="processo" className="manifesto" ref={ref}>
      <div className="wrap">
        <div className="section-header reveal">
          <div className="label">
            <span className="num">— 02</span>
            <span className="name">Ponto de partida</span>
          </div>
        </div>
        <p className="pull reveal">
          Você tem uma ideia na cabeça. Um espaço que precisa funcionar melhor.
          Um projeto que <em>ainda não saiu do papel.</em>
        </p>
        <div className="manifesto-grid">
          <div className="reveal">
            <p className="body-lg">
              O problema não é falta de vontade. É falta de alguém que entenda o
              que você precisa — e transforme isso em planta, em execução, em
              realidade.
            </p>
            <p className="body-lg">
              É isso que faço. Projeto residencial, comercial, hospitalar,
              urbano. Com técnica, clareza e sem enrolação.
            </p>
          </div>
          <div className="reveal" style={{ paddingTop: 8 }}>
            <p className="serif-sm" style={{ lineHeight: 1.25 }}>
              <em>Cada projeto começa com escuta.</em><br />
              E termina com um espaço que faz sentido pra quem vai usar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 03 · solution ────────────────────────────────────────────────────────
function Solution({ showImagery }) {
  const ref = useReveal();
  return (
    <section className="solution" ref={ref}>
      <div className="wrap">
        <div className="section-header reveal">
          <div className="label">
            <span className="num">— 03</span>
            <span className="name">Como trabalho</span>
          </div>
        </div>
        <h2 className="serif-lg reveal" style={{ maxWidth: '14ch', marginBottom: 40 }}>
          Arquitetura não precisa <em>ser mistério.</em>
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: showImagery ? '1.4fr 1fr' : '1fr',
          gap: 80, alignItems: 'start',
        }}>
          <div className="reveal">
            <p className="body-lg solution-body">
              Meu trabalho é traduzir o que você precisa em um projeto claro,
              funcional e viável — seja uma casa, um consultório, um espaço
              comercial ou uma intervenção urbana.
            </p>
            <p className="solution-pull">
              Trabalho com escuta ativa<br />
              desde o primeiro contato.
            </p>
            <p className="body-lg solution-body">
              Cada decisão técnica é explicada. Cada etapa, acompanhada.
              Você não precisa entender de arquitetura pra trabalhar comigo —
              precisa saber o que quer. <em>O resto é comigo.</em>
            </p>
          </div>
          {showImagery && (
            <div className="reveal hide-when-off" style={{ aspectRatio: '4/5' }}>
              <image-slot
                id="solution-process"
                shape="rect"
                src="assets/solution-process.webp"
                placeholder="Bancada de trabalho · plantas, croquis, café"
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── 04 · benefits ────────────────────────────────────────────────────────
const BENEFITS = [
  { t: 'Projeto adaptado à sua realidade', d: 'Sem solução genérica copiada de outro cliente. Cada planta começa em branco.' },
  { t: 'Clareza em cada etapa', d: 'Você sabe o que está sendo feito, por quê, e o que vem depois. Sem caixa-preta.' },
  { t: 'Atendimento em todos os segmentos', d: 'Residencial, comercial, hospitalar e urbanismo — escopos diferentes, mesma exigência.' },
  { t: 'Visão técnica, linguagem simples', d: 'Termos quando necessário, tradução sempre. Sem jargão pra impressionar.' },
  { t: 'Comprometimento do início ao fim', d: 'Do briefing à entrega da documentação técnica conforme normas vigentes.' },
  { t: 'Projetado pra funcionar', d: 'Não só pra parecer bonito no render. Boa arquitetura se vive, não se exibe.' },
];

function Benefits() {
  const ref = useReveal();
  return (
    <section id="trabalho" className="benefits" ref={ref}>
      <div className="wrap">
        <div className="section-header reveal">
          <div className="label">
            <span className="num">— 04</span>
            <span className="name">Princípios</span>
          </div>
          <h2 className="serif-md reveal" style={{ maxWidth: '20ch' }}>
            Seis pontos que <em>guiam todo projeto</em> — independente do escopo ou metragem.
          </h2>
        </div>
        <div className="benefits-grid reveal-stagger">
          {BENEFITS.map((b, i) => (
            <div className="ben" key={i}>
              <span className="num">B / {String(i + 1).padStart(2, '0')}</span>
              <h3 className="t">{b.t}</h3>
              <p className="d">{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 06 · social proof ────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    q: 'Depoimento sobre a experiência de trabalhar com a Camila e o resultado entregue será inserido aqui em breve.',
    n: 'Cliente residencial',
    r: 'A confirmar',
  },
  {
    q: 'Depoimento com foco em clareza no processo e comunicação será inserido aqui em breve.',
    n: 'Cliente comercial',
    r: 'A confirmar',
  },
  {
    q: 'Depoimento com foco no resultado final do projeto será inserido aqui em breve.',
    n: 'Cliente institucional',
    r: 'A confirmar',
  },
];

function Social({ showImagery }) {
  const ref = useReveal();
  return (
    <section className="social" ref={ref}>
      <div className="wrap">
        <div className="section-header reveal">
          <div className="label">
            <span className="num">— 05</span>
            <span className="name">Quem já trabalhou junto</span>
          </div>
          <div className="reveal" style={{ maxWidth: '40ch' }}>
            <p className="testi-note">
              <span style={{ color: 'var(--clay)' }}>⚠</span>
              Portfólio e depoimentos em atualização
            </p>
            <p className="body">
              Projetos publicáveis serão adicionados em breve. Enquanto isso,
              referências diretas podem ser solicitadas no primeiro contato.
            </p>
          </div>
        </div>

        <div className="testi-grid reveal-stagger">
          {TESTIMONIALS.map((t, i) => (
            <article className="testi" key={i}>
              <span className="quote-mark">“</span>
              <blockquote>{t.q}</blockquote>
              <div className="who">
                {showImagery && (
                  <span className="hide-when-off">
                    <image-slot
                      id={`testi-${i}`}
                      shape="circle"
                      placeholder=" "
                      style={{ width: 48, height: 48 }}
                    />
                  </span>
                )}
                <div>
                  <div className="nm">— a inserir</div>
                  <div className="rl">{t.r}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 06 · objections ──────────────────────────────────────────────────────
const OBJ = [
  {
    q: 'Ainda não sei exatamente o que quero.',
    a: 'Melhor assim. O briefing existe justamente pra isso — a gente descobre junto o que faz sentido pro seu espaço e pro seu momento.',
  },
  {
    q: 'Arquiteto é só pra quem tem muito dinheiro.',
    a: 'Não necessariamente. O projeto bem feito evita retrabalho, desperdício e obra errada — que sai muito mais caro no fim. O investimento em projeto costuma se pagar na execução.',
  },
  {
    q: 'Meu projeto é pequeno demais pra contratar arquiteta.',
    a: 'Não existe projeto pequeno demais. Existe projeto mal resolvido. Se tem um espaço com problema, tem solução arquitetônica pra ele.',
  },
];

function Objections() {
  const ref = useReveal();
  return (
    <section className="objections" ref={ref}>
      <div className="wrap">
        <div className="section-header reveal">
          <div className="label">
            <span className="num">— 06</span>
            <span className="name">Coisas que escuto</span>
          </div>
          <h2 className="serif-md reveal" style={{ maxWidth: '20ch' }}>
            Três dúvidas <em>que voltam sempre</em> — e o que eu penso sobre cada uma.
          </h2>
        </div>
        <div className="reveal-stagger">
          {OBJ.map((o, i) => (
            <div className="obj" key={i}>
              <p className="q">{o.q}</p>
              <p className="a">{o.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 07 · guarantee ───────────────────────────────────────────────────────
function Guarantee() {
  const ref = useReveal();
  return (
    <section className="guarantee-wrap" ref={ref}>
      <div className="wrap">
        <div className="section-header reveal">
          <div className="label">
            <span className="num">— 07</span>
            <span className="name">Compromisso</span>
          </div>
        </div>
        <div className="guarantee reveal">
          <p className="body-lg" style={{ marginTop: 0 }}>
            Trabalho com transparência desde o primeiro contato. Se em algum
            momento o projeto não estiver alinhado com o que foi acordado no
            briefing, <em>revisamos juntos até chegar onde precisa chegar.</em>
          </p>
          <p className="body-lg" style={{ marginBottom: 0 }}>
            Meu compromisso é com o resultado — não só com a entrega do arquivo.
          </p>
          <span className="seal">— Camila</span>
        </div>
      </div>
    </section>
  );
}

// ─── 10 · FAQ ─────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'Quanto tempo leva um projeto?',
    a: 'Depende do tipo e complexidade. Projetos residenciais simples podem levar de 3 a 8 semanas. Projetos comerciais ou hospitalares têm prazos maiores. No primeiro contato, já te dou uma estimativa real.',
  },
  {
    q: 'Você atende fora de Maringá?',
    a: 'Entre em contato e conversamos. Projetos com documentação técnica podem ser desenvolvidos remotamente dependendo do escopo.',
  },
  {
    q: 'Preciso já ter o terreno ou imóvel definido?',
    a: 'Não necessariamente. Posso te ajudar a avaliar a viabilidade antes de fechar qualquer coisa.',
  },
  {
    q: 'Você faz acompanhamento de obra também?',
    a: 'Sim. Esse serviço é combinado separadamente conforme a necessidade do projeto.',
  },
  {
    q: 'Como funciona o primeiro contato?',
    a: 'Você manda mensagem, conta o que precisa e a gente agenda uma conversa sem compromisso. Simples assim.',
  },
  {
    q: 'Quais as formas de pagamento?',
    a: 'A combinar conforme o projeto. Geralmente parcelado por etapas de entrega.',
  },
];

function Faq() {
  const ref = useReveal();
  return (
    <section id="faq" className="faq" ref={ref}>
      <div className="wrap">
        <div className="section-header reveal">
          <div className="label">
            <span className="num">— 08</span>
            <span className="name">Perguntas frequentes</span>
          </div>
          <h2 className="serif-md reveal" style={{ maxWidth: '22ch' }}>
            Antes de mandar mensagem, talvez você <em>já encontre aqui.</em>
          </h2>
        </div>
        <div className="faq-list reveal-stagger">
          {FAQS.map((f, i) => (
            <details className="faq-item" key={i}>
              <summary>
                <span className="qn">{String(i + 1).padStart(2, '0')}</span>
                <span>{f.q}</span>
                <span className="qp">+</span>
              </summary>
              <div className="faq-answer">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 11 · final CTA ───────────────────────────────────────────────────────
function FinalCta() {
  const ref = useReveal();
  return (
    <section id="contato" className="final-cta-wrap" ref={ref}>
      <div className="wrap">
        <div className="section-header reveal">
          <div className="label">
            <span className="num">— 09</span>
            <span className="name">Vamos conversar</span>
          </div>
        </div>
        <div className="final-cta reveal">
          <h2 className="serif-xl">
            Você já sabe o que quer.<br />
            <em>Agora falta tirar do papel.</em>
          </h2>
          <p className="body-lg">
            Manda uma mensagem. Sem pressão, sem compromisso — só uma conversa
            pra ver se faz sentido trabalharmos juntos.
          </p>
          <div className="actions">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn">
              <span>Entrar em contato com a Camila</span>
              <span className="arrow">→</span>
            </a>
            <span className="cta-meta">Respondo em até 24h</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 12 · PS ──────────────────────────────────────────────────────────────
function Ps() {
  const ref = useReveal();
  return (
    <section className="ps-wrap" ref={ref}>
      <div className="wrap">
        <div className="ps reveal">
          <span className="ps-label">P.S.</span>
          <div className="ps-body">
            <p style={{ margin: 0 }}>
              <em>Projeto bem feito não é luxo</em> — é o que evita dor de cabeça
              depois. Se você está pensando em construir, reformar ou
              desenvolver um espaço, esse é o momento certo de conversar.
            </p>
            <p style={{ marginBottom: 0 }}>
              <em>A agenda está aberta.</em>
            </p>
            <span className="sig">Camila</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── footer ───────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div>
            <div className="mark">Camila <em>Rossi</em></div>
            <div className="tagline">Arquitetura · Maringá—PR · CAU A00000-0</div>
          </div>
          <div className="footer-col">
            <h4>Atendimento</h4>
            <a href="#">Residencial</a>
            <a href="#">Comercial</a>
            <a href="#">Hospitalar</a>
            <a href="#">Urbanismo</a>
          </div>
          <div className="footer-col">
            <h4>Contato</h4>
            <a href="mailto:ola@camilarossi.arq.br">ola@camilarossi.arq.br</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">+55 (44) 99988-7582 · WhatsApp</a>
            <a href="#">Instagram · @camilarossi.arq</a>
          </div>
          <div className="footer-col">
            <h4>Onde</h4>
            <p>Maringá — Paraná</p>
            <p>Brasil</p>
            <a href="#">Ver no mapa →</a>
          </div>
        </div>
        <div className="footer-bot">
          <span>© {new Date().getFullYear()} Camila Rossi Arquitetura</span>
          <div className="crea">
            <span>LGPD</span>
            <span>·</span>
            <span>Política de privacidade</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── tweaks panel ─────────────────────────────────────────────────────────
function Tweaks({ t, setTweak }) {
  return (
    <TweaksPanel>
      <TweakSection label="Variantes" />
      <TweakRadio
        label="Headline"
        value={t.headlineVariant}
        options={['A', 'B', 'C']}
        onChange={(v) => setTweak('headlineVariant', v)}
      />
      <TweakSection label="Visual" />
      <TweakToggle
        label="Imagens & placeholders"
        value={t.showImagery}
        onChange={(v) => setTweak('showImagery', v)}
      />
      <div style={{ padding: '12px 14px 14px', fontSize: 10.5, lineHeight: 1.5,
        color: '#6a6258', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.04em' }}>
        A · resultado<br />
        B · processo<br />
        C · posicionamento
      </div>
    </TweaksPanel>
  );
}

// ─── app root ─────────────────────────────────────────────────────────────
function App() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  return (
    <div className={t.showImagery ? '' : 'no-imagery'}>
      <Nav />
      <Hero headlineVariant={t.headlineVariant} showImagery={t.showImagery} />
      <Manifesto />
      <Solution showImagery={t.showImagery} />
      <Benefits />
      <Social showImagery={t.showImagery} />
      <Objections />
      <Guarantee />
      <Faq />
      <FinalCta />
      <Ps />
      <Footer />
      <Tweaks t={t} setTweak={setTweak} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
