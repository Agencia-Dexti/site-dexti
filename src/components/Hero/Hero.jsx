import estilos from './Hero.module.css';
 
export default function Hero() {
  return (
    <section className={estilos.hero}>
      <div className={estilos.fundo}>
        <div className={estilos.bgBase}></div>
        <div className={estilos.glowCentral}></div>
 
        {/* SVG Desktop — trilhas horizontais nas laterais */}
        <svg
          className={estilos.circuitoDesktop}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <filter id="neonFracoD" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.5" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="neonPontoD" x="-150%" y="-150%" width="400%" height="400%">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
 
          <g stroke="#1C99F7" strokeOpacity="0.08" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 0,580 H 120 L 150,550 H 320 L 348,520 H 520 L 548,548 H 680"/>
            <path d="M 320,550 V 490 L 348,462 H 480"/>
            <path d="M 0,360 H 100 L 128,332 H 260 L 288,360 H 400 L 428,332 H 560"/>
            <path d="M 100,332 V 290 L 128,262 H 240"/>
            <path d="M 0,720 H 140 L 168,692 H 300"/>
            <path d="M 140,692 V 740 L 168,768 H 280"/>
            <path d="M 1440,520 H 1300 L 1272,550 H 1100 L 1072,520 H 900 L 872,548 H 760"/>
            <path d="M 1100,550 V 490 L 1072,462 H 940"/>
            <path d="M 1440,340 H 1340 L 1312,368 H 1180 L 1152,340 H 1020 L 992,368 H 880"/>
            <path d="M 1340,368 V 310 L 1312,282 H 1200"/>
            <path d="M 1440,700 H 1300 L 1272,672 H 1140"/>
            <path d="M 1300,672 V 730 L 1272,758 H 1160"/>
            <path d="M 150,550 V 610"/>
            <path d="M 348,520 V 580"/>
            <path d="M 1272,550 V 610"/>
            <path d="M 1072,520 V 580"/>
            <path d="M 288,360 V 420"/>
            <path d="M 1152,340 V 400"/>
          </g>
 
          <g stroke="#1C99F7" strokeOpacity="0.14" strokeWidth="0.8" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#neonFracoD)">
            <path d="M 120,580 L 150,550 H 320 L 348,520 H 520"/>
            <path d="M 1300,520 L 1272,550 H 1100 L 1072,520 H 900"/>
            <path d="M 100,332 L 128,360 H 260 L 288,332 H 400"/>
            <path d="M 1340,368 L 1312,340 H 1180 L 1152,368 H 1020"/>
          </g>
 
          <g fill="none" stroke="#1C99F7" strokeOpacity="0.16" strokeWidth="1">
            <rect x="146" y="546" width="8" height="8" rx="1.5"/>
            <rect x="316" y="546" width="8" height="8" rx="1.5"/>
            <rect x="344" y="516" width="8" height="8" rx="1.5"/>
            <rect x="516" y="516" width="8" height="8" rx="1.5"/>
            <rect x="544" y="544" width="8" height="8" rx="1.5"/>
            <rect x="96"  y="328" width="8" height="8" rx="1.5"/>
            <rect x="256" y="328" width="8" height="8" rx="1.5"/>
            <rect x="284" y="356" width="8" height="8" rx="1.5"/>
            <rect x="396" y="328" width="8" height="8" rx="1.5"/>
            <rect x="1268" y="546" width="8" height="8" rx="1.5"/>
            <rect x="1096" y="546" width="8" height="8" rx="1.5"/>
            <rect x="1068" y="516" width="8" height="8" rx="1.5"/>
            <rect x="896"  y="516" width="8" height="8" rx="1.5"/>
            <rect x="1308" y="364" width="8" height="8" rx="1.5"/>
            <rect x="1148" y="336" width="8" height="8" rx="1.5"/>
            <rect x="1016" y="364" width="8" height="8" rx="1.5"/>
          </g>
 
          <g filter="url(#neonPontoD)">
            <circle cx="320"  cy="490" r="2.5" fill="#1C99F7" opacity="0.52"/>
            <circle cx="480"  cy="462" r="2.5" fill="#1C99F7" opacity="0.47"/>
            <circle cx="240"  cy="262" r="2.5" fill="#1C99F7" opacity="0.42"/>
            <circle cx="560"  cy="332" r="2"   fill="#1C99F7" opacity="0.42"/>
            <circle cx="1100" cy="490" r="2.5" fill="#1C99F7" opacity="0.52"/>
            <circle cx="940"  cy="462" r="2.5" fill="#1C99F7" opacity="0.47"/>
            <circle cx="1200" cy="282" r="2.5" fill="#1C99F7" opacity="0.42"/>
            <circle cx="880"  cy="368" r="2"   fill="#1C99F7" opacity="0.42"/>
            <circle cx="168"  cy="768" r="2"   fill="#1C99F7" opacity="0.32"/>
            <circle cx="1272" cy="758" r="2"   fill="#1C99F7" opacity="0.32"/>
            <circle cx="428"  cy="332" r="2"   fill="#7D20E6" opacity="0.47"/>
            <circle cx="992"  cy="368" r="2"   fill="#7D20E6" opacity="0.47"/>
            <circle cx="128"  cy="262" r="2"   fill="#7D20E6" opacity="0.37"/>
            <circle cx="1312" cy="282" r="2"   fill="#7D20E6" opacity="0.37"/>
            <circle cx="548"  cy="548" r="2"   fill="#7D20E6" opacity="0.37"/>
            <circle cx="872"  cy="548" r="2"   fill="#7D20E6" opacity="0.37"/>
          </g>
        </svg>
 
        {/* SVG Mobile — trilhas verticais, viewBox retrato */}
        <svg
          className={estilos.circuitoMobile}
          viewBox="0 0 390 844"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <filter id="neonFracoM" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.2" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="neonPontoM" x="-150%" y="-150%" width="400%" height="400%">
              <feGaussianBlur stdDeviation="2.5" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
 
          {/* Trilhas verticais — lado esquerdo */}
          <g stroke="#1C99F7" strokeOpacity="0.13" strokeWidth="0.9" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Coluna esquerda principal */}
            <path d="M 30,0 V 120 L 50,140 V 260 L 30,280 V 420 L 50,440 V 560 L 30,580 V 720 L 50,740 V 844"/>
            {/* Ramal esquerdo com desvios */}
            <path d="M 50,140 H 90 L 110,160 V 240 L 90,260 H 50"/>
            <path d="M 50,440 H 100 L 120,460 V 520 L 100,540 H 50"/>
            <path d="M 30,280 H 0"/>
            <path d="M 30,580 H 0"/>
            {/* Coluna esquerda secundária */}
            <path d="M 80,0 V 60 L 60,80 V 130"/>
            <path d="M 80,700 V 760 L 60,780 V 844"/>
 
            {/* Coluna direita principal */}
            <path d="M 360,0 V 100 L 340,120 V 280 L 360,300 V 460 L 340,480 V 620 L 360,640 V 844"/>
            {/* Ramal direito com desvios */}
            <path d="M 340,120 H 300 L 280,140 V 220 L 300,240 H 340"/>
            <path d="M 340,480 H 290 L 270,500 V 580 L 290,600 H 340"/>
            <path d="M 360,300 H 390"/>
            <path d="M 360,640 H 390"/>
            {/* Coluna direita secundária */}
            <path d="M 310,0 V 70 L 330,90 V 120"/>
            <path d="M 310,720 V 780 L 330,800 V 844"/>
          </g>
 
          {/* Trilhas com glow leve — principais */}
          <g stroke="#1C99F7" strokeOpacity="0.2" strokeWidth="0.7" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#neonFracoM)">
            <path d="M 30,120 L 50,140 V 260 L 30,280"/>
            <path d="M 30,420 L 50,440 V 560 L 30,580"/>
            <path d="M 360,120 L 340,140 V 260 L 360,300"/>
            <path d="M 360,460 L 340,480 V 600 L 360,640"/>
          </g>
 
          {/* Nós nos cruzamentos */}
          <g fill="none" stroke="#1C99F7" strokeOpacity="0.25" strokeWidth="0.9">
            <rect x="46"  y="136" width="8" height="8" rx="1.5"/>
            <rect x="46"  y="256" width="8" height="8" rx="1.5"/>
            <rect x="46"  y="436" width="8" height="8" rx="1.5"/>
            <rect x="46"  y="556" width="8" height="8" rx="1.5"/>
            <rect x="86"  y="156" width="8" height="8" rx="1.5"/>
            <rect x="86"  y="236" width="8" height="8" rx="1.5"/>
            <rect x="86"  y="456" width="8" height="8" rx="1.5"/>
            <rect x="86"  y="536" width="8" height="8" rx="1.5"/>
            <rect x="336" y="116" width="8" height="8" rx="1.5"/>
            <rect x="336" y="276" width="8" height="8" rx="1.5"/>
            <rect x="336" y="476" width="8" height="8" rx="1.5"/>
            <rect x="336" y="596" width="8" height="8" rx="1.5"/>
            <rect x="296" y="136" width="8" height="8" rx="1.5"/>
            <rect x="296" y="216" width="8" height="8" rx="1.5"/>
            <rect x="276" y="496" width="8" height="8" rx="1.5"/>
            <rect x="276" y="576" width="8" height="8" rx="1.5"/>
          </g>
 
          {/* Pontos luminosos */}
          <g filter="url(#neonPontoM)">
            <circle cx="110" cy="200" r="2"   fill="#1C99F7" opacity="0.55"/>
            <circle cx="120" cy="490" r="2"   fill="#1C99F7" opacity="0.5"/>
            <circle cx="80"  cy="60"  r="1.8" fill="#1C99F7" opacity="0.45"/>
            <circle cx="80"  cy="760" r="1.8" fill="#1C99F7" opacity="0.4"/>
            <circle cx="280" cy="180" r="2"   fill="#1C99F7" opacity="0.55"/>
            <circle cx="270" cy="540" r="2"   fill="#1C99F7" opacity="0.5"/>
            <circle cx="310" cy="80"  r="1.8" fill="#1C99F7" opacity="0.45"/>
            <circle cx="310" cy="790" r="1.8" fill="#1C99F7" opacity="0.4"/>
            {/* Roxos */}
            <circle cx="90"  cy="160" r="1.5" fill="#7D20E6" opacity="0.5"/>
            <circle cx="100" cy="460" r="1.5" fill="#7D20E6" opacity="0.5"/>
            <circle cx="300" cy="140" r="1.5" fill="#7D20E6" opacity="0.5"/>
            <circle cx="290" cy="500" r="1.5" fill="#7D20E6" opacity="0.5"/>
          </g>
        </svg>
      </div>
 
      <div className={`container ${estilos.conteudo}`}>
        <h1 className={estilos.titulo}>
          <span className="texto-gradiente">Sites</span> profissionais e{' '}
          <span className="texto-gradiente">automações</span>{' '}
          inteligentes para pequenas e médias empresas
        </h1>
        <p className={estilos.subtitulo}>
          A Dexti transforma a presença digital do seu negócio com sites que convertem
          e automações que economizam tempo — entregues em{' '}
          <strong>até 15 dias</strong>.
        </p>
        <div className={estilos.grupoCtAs}>
          <a
            href="https://wa.me/5511991648369?text=Olá!%20Tenho%20interesse%20em%20um%20projeto%20para%20o%20meu%20negócio.%20Pode%20me%20passar%20mais%20informações%3F"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-primario ${estilos.ctaPrincipal}`}
          >
            Quero meu projeto
          </a>
          <a href="#portfolio" className={`btn-secundario ${estilos.ctaSecundario}`}>
            Ver nossos projetos →
          </a>
        </div>
      </div>
    </section>
  );
}