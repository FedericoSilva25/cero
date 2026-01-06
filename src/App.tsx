import './index.css'

function App() {
  return (
    <div className="container">
      {/* HERO */}
      <section className="section hero">
        <h1 className="hero-title">CERO</h1>
        <h2 className="hero-subtitle">
          Una IA que no te responde.<br />
          Te refleja.
        </h2>
        <div className="hero-description">
          <p>No es ayuda.</p>
          <p>No es terapia.</p>
          <p>No es contención.</p>
          <br />
          <p style={{ color: 'var(--accent-color)' }}>Es un espejo.</p>
        </div>
        <div>
          <button className="btn-primary">Entrar a la experiencia</button>
          <span className="secondary-text">Acceso limitado</span>
        </div>
      </section>

      {/* QUÉ ES */}
      <section className="section">
        <span className="section-title">Qué es</span>
        <div className="text-block">
          <p>CERO es una experiencia conversacional diseñada para reflejar tu propio lenguaje.</p>
          <p>No interpreta.<br />No explica.<br />Devuelve preguntas.</p>
          <p>Funciona como un espejo:<br />si algo aparece, ya estaba en vos.</p>
        </div>
      </section>

      {/* QUÉ NO ES */}
      <section className="section">
        <span className="section-title">Qué no es</span>
        <div className="text-block">
          <p>CERO no da consejos.</p>
          <p>No acompaña procesos emocionales.</p>
          <p>No busca calmarte ni orientarte.</p>
          <p>Si estás buscando alivio, respuestas o guía, no continúes.</p>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="section">
        <span className="section-title">Cómo funciona</span>
        <div className="text-block">
          <p>Escribís una frase real.</p>
          <p>CERO responde con una pregunta.</p>
          <p>Lo que sucede después no depende de la IA.</p>
          <p>No hay progreso.<br />No hay cierre.<br />No hay final.</p>
        </div>
      </section>

      {/* POR QUÉ EXISTE */}
      <section className="section">
        <span className="section-title">Por qué existe</span>
        <div className="text-block">
          <p>Vivimos rodeados de respuestas rápidas.<br />La mayoría no sirven.</p>
          <p>CERO existe para interrumpir automatismos.<br />Para generar fricción.<br />Para obligarte a precisar lo que decís.</p>
          <p>No te mejora.<br />No te optimiza.<br />No te empuja.</p>
          <p style={{ color: 'var(--accent-color)' }}>Solo refleja.</p>
        </div>
      </section>

      {/* LA EXPERIENCIA */}
      <section className="section">
        <span className="section-title">La experiencia</span>
        
        <div className="example-block">
          <div className="example-user">Usuario:</div>
          <p>“Siento que algo no avanza en mi vida.”</p>
          <br />
          <div className="example-cero">CERO:</div>
          <p style={{ color: 'var(--accent-color)' }}>“¿Qué parte de tu vida estás evitando nombrar?”</p>
        </div>

        <div className="example-block">
          <div className="example-user">Usuario:</div>
          <p>“No sé si estoy tomando las decisiones correctas.”</p>
          <br />
          <div className="example-cero">CERO:</div>
          <p style={{ color: 'var(--accent-color)' }}>“¿Qué decisión ya tomaste pero no asumiste?”</p>
        </div>

        <p className="secondary-text" style={{ marginTop: '2rem' }}>
          CERO no responde mejor.<br />Pregunta mejor.
        </p>
      </section>

      {/* ANTES DE ENTRAR */}
      <section className="section">
        <span className="section-title">Antes de entrar</span>
        <div className="text-block">
          <p>Esto no es una app de ayuda.</p>
          <p>No vas a sentir contención.<br />No vas a recibir claridad inmediata.<br />No vas a salir con respuestas.</p>
          <p>Acá no hay progreso, historial ni acompañamiento.<br />Solo reflejo.</p>
          <p>Si algo se mueve, es porque ya estaba en vos.</p>
        </div>
      </section>

      {/* ACCESO */}
      <section className="section">
        <span className="section-title">Acceso</span>
        <div className="text-block">
          <p>El acceso es por suscripción mensual.<br />No hay prueba gratis.<br />No hay versiones premium.</p>
          <p>Entrás bajo tu propia responsabilidad.</p>
        </div>
        <div style={{ marginTop: '2rem' }}>
          <button className="btn-primary">Entrar a CERO</button>
          <p className="legal-text">USD 7.99 / mes · Cancelás cuando quieras</p>
        </div>
      </section>

      {/* CIERRE */}
      <section className="section" style={{ textAlign: 'center', paddingBottom: '4rem' }}>
        <div className="text-block" style={{ fontSize: '1.25rem' }}>
          <p>No hay comunidad.<br />No hay seguimiento.<br />No hay recordatorios.</p>
          <p>CERO no te cambia.<br />No te transforma.<br />No te salva.</p>
          <p style={{ color: 'var(--accent-color)', marginTop: '2rem' }}>Solo devuelve lo que decís.</p>
        </div>
      </section>
    </div>
  )
}

export default App
