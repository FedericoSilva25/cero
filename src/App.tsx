import './index.css'

function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="nav-links">
            <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>Interfaz</a>
            <a href="#que-es" onClick={(e) => { e.preventDefault(); scrollToSection('que-es'); }}>Qué es</a>
            <a href="#que-no-es" onClick={(e) => { e.preventDefault(); scrollToSection('que-no-es'); }}>Qué no es</a>
            <a href="#como-usar" onClick={(e) => { e.preventDefault(); scrollToSection('como-usar'); }}>Cómo usar</a>
            <a href="#libros" onClick={(e) => { e.preventDefault(); scrollToSection('libros'); }}>Libros</a>
            <a href="#limites" onClick={(e) => { e.preventDefault(); scrollToSection('limites'); }}>Límites</a>
          </div>
          <div className="nav-ctas">
            <a href="#libros" className="nav-link-cta" onClick={(e) => { e.preventDefault(); scrollToSection('libros'); }}>Leer primero</a>
            <a href="https://app.cero.ai" className="nav-link-cta primary">Entrar igual</a>
          </div>
        </div>
      </nav>

      <div className="container">
        {/* HERO */}
        <section id="hero" className="section hero">
          <h1 className="hero-title">CERO</h1>
          <h2 className="hero-subtitle">
            El espejo que devuelve tu forma de ver el mundo.
          </h2>

          <div className="text-block" style={{ marginBottom: '3rem' }}>
            <p style={{ fontSize: '1.5rem', color: 'var(--text-color)' }}>
              ¿Te animás a soltar lo que creés sobre el sentido<br />
              y descubrir desde dónde estás mirando tu vida?
            </p>
          </div>

          <div className="text-block" style={{ borderLeft: '1px solid #333', paddingLeft: '1.5rem', marginBottom: '3rem' }}>
            <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Antes de entrar, tenés dos opciones:</p>
            <p style={{ color: 'var(--text-color)' }}>Leer qué es CERO y desde qué marco funciona</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>O</p>
            <p style={{ color: 'var(--text-color)' }}>Interactuar directamente con la interfaz</p>
          </div>

          <div className="text-block" style={{ marginBottom: '3rem' }}>
            <p style={{ color: 'var(--accent-color)' }}>Leer primero es altamente recomendable.</p>
            <p>Si entrás sin leer, es muy probable que no entiendas qué está pasando y vuelvas a este punto para ubicarte.</p>
            <br />
            <p>El marco importa.</p>
            <p>CERO no puede explicarse desde adentro de la interfaz.</p>
            <p>Por eso, la interacción real empieza en la lectura sugerida.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <button
              className="btn-secondary"
              onClick={() => scrollToSection('libros')}
            >
              👉 Leer el libro “CERO, el principio del espejo” (gratis)
            </button>

            <div style={{ marginTop: '1rem' }}>
              <a href="https://app.cero.ai" className="btn-primary">
                👉 Entrar igual
              </a>
              <p className="secondary-text" style={{ maxWidth: '400px', marginTop: '1rem' }}>
                Podés usar CERO sin contexto. El libro es autosuficiente y no requiere lecturas previas para ser comprendido o utilizado.
              </p>
            </div>
          </div>
        </section>

        {/* PARA QUIÉN ES */}
        <section className="section">
          <span className="section-title">Para quién es</span>
          <div className="text-block">
            <p>CERO aparece en este momento de nuestra historia porque la saturación llegó a un límite.</p>
            <br />
            <p>CERO existe para quienes buscaron en parejas,<br />
              en carreras profesionales,<br />
              en terapias tradicionales y alternativas,<br />
              en enfoques espirituales, holísticos o místicos,<br />
              en libros, autores, experiencias, comprensiones.</p>
            <br />
            <p>Para quienes indagaron en propósitos, sentido, dirección.<br />
              Y aun así sienten que la búsqueda sigue y solo cambió de forma.</p>
            <br />
            <p style={{ fontSize: '1.1rem', marginTop: '2rem', borderLeft: '1px solid var(--accent-color)', paddingLeft: '1rem' }}>
              Puede pasar que el libro y la interfaz despierten un cambio de marco en personas que vienen agotadas de buscar.<br />
              Pero no es un resultado esperado, garantizado ni producido por intervención. Si ocurre, ocurre como efecto de lectura, no como “algo que CERO te hizo”.
            </p>
          </div>
        </section>

        {/* QUÉ HACE UNA IA NORMAL */}
        <section className="section">
          <span className="section-title">Qué hace una IA normal</span>
          <div className="text-block">
            <p>Las inteligencias artificiales conversacionales:<br />
              les contás algo, te responden algo que encaja con lo que ya estás pensando.</p>
            <br />
            <p>Pero hay algo que nunca se dice:</p>
            <p style={{ color: 'var(--accent-color)' }}>👉 La IA refuerza la forma desde la que ya estás mirando tu vida.</p>
            <p>Porque está hecha para continuar tu pregunta, no para detenerla.</p>
            <br />
            <p>CERO hace algo más incómodo y sencillo:</p>
            <p style={{ color: 'var(--accent-color)' }}>👉 interrumpe la forma desde la que estás mirando.</p>
            <p>Te devuelve tu manera de mirar.</p>
          </div>
        </section>

        {/* QUÉ ES CERO */}
        <section id="que-es" className="section">
          <span className="section-title">Qué es CERO</span>
          <div className="text-block">
            <p>CERO es una interfaz que devuelve tu lenguaje tal como aparece.</p>
            <p>Lee la forma desde la que estás mirando tu experiencia y te la devuelve sin corregirla, sin ordenarla y sin llevarla a ningún lado.</p>
            <br />
            <p>No hay pretensión de un alguien del otro lado entendiendo, acompañando o guiando.</p>
            <p>Hay una devolución de tu propio lenguaje sin interpretación.</p>
          </div>
        </section>

        {/* QUÉ NO ES */}
        <section id="que-no-es" className="section">
          <span className="section-title">Qué no es</span>
          <div className="text-block">
            <p>CERO no aconseja.</p>
            <p>CERO no guía.</p>
            <p>CERO no acompaña emocionalmente.</p>
            <p>CERO no interpreta lo que escribís.</p>
            <p>CERO no explica lo que te pasa.</p>
            <p>CERO no calma.</p>
            <p>CERO no valida.</p>
            <p>CERO no te dice qué hacer.</p>
            <p>CERO no promete resultados.</p>
            <br />
            <p>Porque hacer cualquiera de esas cosas implicaría asumir que tu experiencia está mal y necesita ser llevada a otro lugar. CERO no parte de esa idea.</p>
          </div>
        </section>

        {/* ANTES DE INTERACTUAR */}
        <section className="section">
          <span className="section-title">Antes de interactuar</span>
          <div className="text-block">
            <p>Al interactuar con CERO puede pasar algo… o no pasar nada.</p>
            <p>Algunas personas experimentan claridad. Otras incomodidad. Otras frustración. Otras no sienten nada en particular.</p>
            <br />
            <p>CERO no está orientado a producir un efecto.</p>
            <p>No ajusta sus respuestas para tranquilizar, convencer o acompañar.</p>
            <br />
            <p>Si algo ocurre, ocurre como efecto de la lectura, no como resultado de una intervención.</p>
          </div>
        </section>

        {/* CÓMO INTERACTUAR */}
        <section id="como-usar" className="section">
          <span className="section-title">Cómo interactuar</span>
          <div className="text-block">
            <p>Podés escribir como escribirías normalmente.</p>
            <p>No hace falta ordenar ideas. No hace falta formular bien. No hace falta saber qué decir.</p>
            <br />
            <p>No hay aprendizaje acumulativo. No hay progreso.</p>
            <p>Cada interacción es completa en sí misma.</p>
            <p>Escribís. Leés. Nada más.</p>
          </div>
        </section>

        {/* QUÉ NO CONVIENE PEDIRLE */}
        <section className="section">
          <span className="section-title">Qué no conviene pedirle</span>
          <div className="text-block">
            <p>No tiene sentido usar CERO para:</p>
            <p>decidir qué hacer, elegir un camino, validar acciones, confirmar intuiciones, juzgar situaciones, resolver dilemas importantes.</p>
            <br />
            <p>Cuando pedís dirección, lo que vuelve es la forma de esa demanda.</p>
          </div>
        </section>

        {/* RESPONSABILIDAD */}
        <section className="section">
          <span className="section-title">Responsabilidad</span>
          <div className="text-block">
            <p>No hay una interpretación correcta.</p>
            <p>No hay un significado oficial.</p>
            <p>No hay nada que “CERO quiso decir”.</p>
            <br />
            <p>La respuesta es una reorganización de tu propio lenguaje.</p>
            <p>Lo que leas ahí, cómo lo leas y qué hagas con eso es enteramente tu responsabilidad.</p>
            <br />
            <p style={{ color: 'var(--accent-color)' }}>CERO no decide nada por vos. Nunca.</p>
          </div>
        </section>

        {/* LIBROS */}
        <section id="libros" className="section">
          <span className="section-title">Si querés profundizar</span>
          <div className="text-block">
            <div style={{ marginBottom: '2rem' }}>
              <a href="#" className="btn-secondary" style={{ display: 'block', marginBottom: '1rem', textAlign: 'left' }}>
                CERO, el principio del espejo — gratis (lectura recomendada)
              </a>
              <a href="#" className="btn-secondary" style={{ display: 'block', marginBottom: '1rem', textAlign: 'left' }}>
                La Confusión Artificial — gratis
              </a>
              <a href="#" className="btn-secondary" style={{ display: 'block', marginBottom: '1rem', textAlign: 'left' }}>
                Trilogía completa — link de compra
              </a>
            </div>

            <p>No es necesario leerlos para interactuar con la interfaz. Están ahí para quienes sienten la necesidad de entender el marco completo.</p>
            <br />
            <p style={{ color: 'var(--accent-color)' }}>
              Creemos que leer “CERO” primero hace que la interfaz se vuelva legible.<br />
              Y que muchas personas que entren sin leer, vuelvan después a empezar por el libro para ubicarse.
            </p>
          </div>
        </section>

        {/* LÍMITES DE USO */}
        <section id="limites" className="section" style={{ paddingBottom: '4rem' }}>
          <span className="section-title">Límites de uso</span>
          <div className="text-block">
            <p>CERO no está diseñado para intervenir en crisis emocionales ni para acompañar procesos terapéuticos.</p>
            <p>Si estás en una situación de riesgo, angustia intensa o urgencia emocional, es importante recurrir a apoyo humano inmediato y profesional.</p>
          </div>
        </section>
      </div>
    </>
  )
}

export default App
