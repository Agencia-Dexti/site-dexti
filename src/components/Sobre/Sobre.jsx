import estilos from './Sobre.module.css';
import { Zap, Crosshair, UserCheck } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';

const diferenciais = [
  {
    titulo: 'Entrega rápida',
    descricao: 'Seu site no ar em até 15 dias úteis — sem enrolação e com qualidade garantida.',
    Icone: Zap,
  },
  {
    titulo: 'Foco no seu negócio',
    descricao: 'Soluções sob medida para a sua realidade. Nada de templates genéricos.',
    Icone: Crosshair,
  },
  {
    titulo: 'Atendimento direto',
    descricao: 'Você fala com quem desenvolve o seu projeto. Sem intermediários, sem burocracia.',
    Icone: UserCheck,
  },
];

function CardReveal({ item, delay }) {
  const ref = useScrollReveal({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`${estilos.cardDiferencial} reveal reveal-delay-${delay}`}
    >
      <div className={estilos.iconeWrapper}>
        <item.Icone size={22} strokeWidth={1.6} color="#1C99F7"/>
      </div>
      <div>
        <h3 className={estilos.cardTitulo}>{item.titulo}</h3>
        <p className={estilos.cardDesc}>{item.descricao}</p>
      </div>
    </div>
  );
}

export default function SobreDexti() {
  const labelRef   = useScrollReveal();
  const tituloRef  = useScrollReveal();
  const textosRef  = useScrollReveal({ threshold: 0.1 });
  const btnRef     = useScrollReveal();
  const cardsRef   = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="sobre" className={estilos.sobre}>
      <div className={estilos.fundo}>
        <div className={estilos.gradiente}></div>
      </div>
      <div className={`container ${estilos.conteudo}`}>
        <div className={estilos.colTexto}>
          <span ref={labelRef} className={`label-secao reveal`}>Sobre a Dexti</span>
          <h2 ref={tituloRef} className={`${estilos.titulo} reveal reveal-delay-1`}>
            Tecnologia acessível para quem quer{" "}
            <span className="texto-gradiente">crescer</span>
          </h2>
          <div ref={textosRef} className={`${estilos.textos} reveal reveal-delay-2`}>
            <p>A Dexti nasceu com um propósito simples: levar soluções digitais de qualidade para negócios que querem crescer sem complicação.</p>
            <p>Somos uma agência focada em criação de sites profissionais e automações inteligentes — feitas para pequenas e médias empresas que buscam resultados reais no digital.</p>
            <p>Cada projeto é tratado como único. <strong>Você fala direto com quem faz.</strong> Sem intermediários, sem burocracia.</p>
          </div>
          <a ref={btnRef} href="#como-funciona" className={`btn-secundario reveal reveal-delay-3`}>
            Ver como trabalhamos →
          </a>
        </div>

        <div className={estilos.colDiferenciais}>
          {diferenciais.map((item, i) => (
            <CardReveal key={i} item={item} delay={i + 2} />
          ))}
        </div>
      </div>
    </section>
  );
}